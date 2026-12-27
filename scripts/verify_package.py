#!/usr/bin/env python3
"""Check specification integrity. This does not test an app or database security."""
from pathlib import Path
from datetime import datetime
from urllib.parse import urlsplit, unquote
import csv
import hashlib
import json
import re
import sys
import xml.etree.ElementTree as ET
import zipfile
from package_files import package_files, BINARY_EXTENSIONS
from sync_design import render_token_css, render_preview

ROOT=Path(__file__).resolve().parent.parent
errors=[]
checks=[]

def require(condition,message):
    if not condition: errors.append(message)

def load_json(p):
    try: return json.loads(p.read_text(encoding='utf-8'))
    except Exception as e: errors.append(f'{p.relative_to(ROOT)}: {e}'); return {}

def contract_check(value, rule, schema, location='$'):
    """Limited checks for the keywords used by this kit, NOT a full JSON Schema validator."""
    issues=[]
    if '$ref' in rule:
        ref=rule['$ref']
        if not ref.startswith('#/'): return [location+': external ref not checked']
        part=schema
        try:
            for key in ref[2:].split('/'): part=part[key.replace('~1','/').replace('~0','~')]
        except KeyError: return [location+': missing ref '+ref]
        return contract_check(value,part,schema,location)
    if 'oneOf' in rule:
        results=[contract_check(value,r,schema,location) for r in rule['oneOf']]
        if sum(not r for r in results)!=1: issues.append(location+': expected exactly one variant')
    if 'anyOf' in rule and not any(not contract_check(value,r,schema,location) for r in rule['anyOf']): issues.append(location+': no accepted variant')
    for sub in rule.get('allOf',[]): issues.extend(contract_check(value,sub,schema,location))
    if 'if' in rule:
        branch='then' if not contract_check(value,rule['if'],schema,location) else 'else'
        if branch in rule: issues.extend(contract_check(value,rule[branch],schema,location))
    if 'const' in rule and value!=rule['const']: issues.append(location+': const mismatch')
    if 'enum' in rule and value not in rule['enum']: issues.append(location+': enum mismatch')
    kinds={'object':isinstance(value,dict),'array':isinstance(value,list),'string':isinstance(value,str),
           'integer':type(value) is int,'number':type(value) in (int,float),'boolean':type(value) is bool,'null':value is None}
    if 'type' in rule:
        types=rule['type'] if isinstance(rule['type'],list) else [rule['type']]
        if not any(kinds.get(t,False) for t in types): return issues+[location+': incorrect type']
    if isinstance(value,dict):
        for key in rule.get('required',[]):
            if key not in value: issues.append(location+': missing '+key)
        props=rule.get('properties',{})
        if rule.get('additionalProperties') is False:
            for key in value:
                if key not in props: issues.append(location+': extra '+key)
        for key,sub in props.items():
            if key in value: issues.extend(contract_check(value[key],sub,schema,location+'.'+key))
    if isinstance(value,list):
        if len(value)<rule.get('minItems',0) or len(value)>rule.get('maxItems',10**12): issues.append(location+': array length')
        if rule.get('uniqueItems') and len({json.dumps(v,sort_keys=True) for v in value})!=len(value): issues.append(location+': duplicate item')
        for i,v in enumerate(value):
            if 'items' in rule: issues.extend(contract_check(v,rule['items'],schema,f'{location}[{i}]'))
    if isinstance(value,str):
        if len(value)<rule.get('minLength',0) or len(value)>rule.get('maxLength',10**12): issues.append(location+': string length')
        if 'pattern' in rule and not re.search(rule['pattern'],value): issues.append(location+': pattern mismatch')
        if rule.get('format')=='date-time':
            try:
                dt=datetime.fromisoformat(value.replace('Z','+00:00'))
                if dt.tzinfo is None: raise ValueError()
            except ValueError: issues.append(location+': invalid RFC3339 timestamp')
        if rule.get('format')=='uri' and not urlsplit(value).scheme: issues.append(location+': URI scheme missing')
    if type(value) in (int,float):
        if value<rule.get('minimum',float('-inf')) or value>rule.get('maximum',float('inf')): issues.append(location+': numeric range')
    return issues

def main():
    required=['README.md','KICKOFF.md','MASTER-CODEX-PROMPT.md','MASTER-SPECIFICATION.md','AGENTS.md','CONSTITUTION.md','LICENSE',
      'docs/DECISION-REGISTER.md','docs/SYSTEM-ARCHITECTURE.md','docs/DATABASE-SCHEMA.md','docs/QURAN-ENGINE.md','docs/MIZAN-METHODOLOGY.md',
      'docs/TURATH-ARCHIVE.md','docs/TIMELINE-ENGINE.md','docs/CALENDAR-ENGINE.md','docs/EDITORIAL-GOVERNANCE.md','docs/SECURITY.md',
      'docs/TEST-PLAN.md','docs/RESEARCH-PLAN.md','docs/DEVELOPMENT-ROADMAP.md','design/DESIGN-TOKENS.json',
      'research/SOURCE-REGISTER.csv','research/LICENSE-REGISTER.csv','schema/knowledge.schema.json','schema/relational-model.sql']
    for name in required: require((ROOT/name).is_file(),'Missing required file: '+name)
    paths=package_files(include_generated=True)
    for p in paths:
        rel=p.relative_to(ROOT).as_posix()
        if p.suffix.lower() in BINARY_EXTENSIONS:
            if p.suffix.lower() in {'.zip','.pptx'}:
                with zipfile.ZipFile(p) as archive: require(archive.testzip() is None, 'ZIP CRC failure: '+rel)
            elif p.suffix.lower()=='.pdf': require(p.read_bytes().startswith(b'%PDF-'), 'Invalid PDF header: '+rel)
            elif p.suffix.lower()=='.ttf': require(p.read_bytes()[:4] in {b'\x00\x01\x00\x00',b'OTTO'}, 'Invalid font header: '+rel)
            else: require(p.stat().st_size>0, 'Empty binary asset: '+rel)
            continue
        try:
            s=p.read_text(encoding='utf-8'); require('\0' not in s,'NUL byte: '+rel)
        except UnicodeError: errors.append('Non-UTF8 file: '+rel); continue
        require(p.name!='.DS_Store','Unwanted OS file: '+rel)
        if p.suffix=='.json': load_json(p)
        if p.suffix=='.svg':
            try: ET.fromstring(s)
            except ET.ParseError as e: errors.append(rel+': '+str(e))
        if p.suffix=='.md':
            # build_master.py embeds non-Markdown files in six-backtick blocks.
            # A regexp or array expression in one of these is not a Markdown link.
            if p.name=='MASTER-SPECIFICATION.md':
                s=re.sub(r'(?ms)^`{6}[a-z]+\n.*?^`{6}$', '', s)
            for m in re.finditer(r'(?<!!)\[[^\]]+\]\(([^)]+)\)',s):
                target=m.group(1)
                if re.match(r'^[A-Za-z][A-Za-z0-9+.-]*:',target) or target.startswith('#'): continue
                target=unquote(target.split('#',1)[0])
                if '<' in target or '>' in target: target=target.strip('<>')
                require((p.parent/target).exists(),f'Broken file link in {rel}: {target}')
    checks.append(f'{len(paths)} package files; text JSON/SVG/Markdown links and binary headers/ZIP CRC checked')
    registers={}
    for name in ['SOURCE-REGISTER.csv','LICENSE-REGISTER.csv','TAFSIR-REGISTER.csv','HADITH-REGISTER.csv']:
        with (ROOT/'research'/name).open(newline='',encoding='utf-8') as f:
            reader=csv.DictReader(f); rows=list(reader)
            require(reader.fieldnames is not None,'Missing CSV headers: '+name)
            for row in rows:
                require(None not in row and all(v is not None for v in row.values()),'Malformed CSV row: '+name)
            registers[name]=rows
    sources={r['source_id'] for r in registers['SOURCE-REGISTER.csv']}
    licenses={r['source_id'] for r in registers['LICENSE-REGISTER.csv']}
    require(len(sources)==len(registers['SOURCE-REGISTER.csv']),'Duplicate source IDs')
    require(len(licenses)==len(registers['LICENSE-REGISTER.csv']),'Duplicate license source IDs')
    require(sources==licenses,'Source/license register mismatch')
    for name in ['TAFSIR-REGISTER.csv','HADITH-REGISTER.csv']:
        for row in registers[name]:
            for key,value in row.items():
                if key=='source_id': require(value in sources,'Unknown queue source ID: '+value)
    checks.append(f'{len(sources)} source IDs match license register; work-queue references checked')
    schema=load_json(ROOT/'schema/knowledge.schema.json')
    def walk(node):
        if isinstance(node,dict):
            if '$ref' in node:
                ref=node['$ref']; part=schema
                require(ref.startswith('#/'),'Unexpected remote JSON ref: '+ref)
                if ref.startswith('#/'):
                    try:
                        for key in ref[2:].split('/'): part=part[key.replace('~1','/').replace('~0','~')]
                    except KeyError: errors.append('Unresolved JSON ref: '+ref)
            for v in node.values(): walk(v)
        elif isinstance(node,list):
            for v in node: walk(v)
    walk(schema)
    examples=list((ROOT/'examples/contracts').glob('*.json'))
    for p in examples:
        for issue in contract_check(load_json(p),schema,schema): errors.append(p.name+': '+issue)
    checks.append(f'{len(examples)} synthetic DTO examples pass the documented schema-subset checks')
    try:
        from jsonschema import Draft202012Validator, FormatChecker
        Draft202012Validator.check_schema(schema)
        val=Draft202012Validator(schema,format_checker=FormatChecker())
        for p in examples:
            for issue in val.iter_errors(load_json(p)): errors.append(p.name+': '+issue.message)
        checks.append('Optional full Draft 2020-12 schema/example validation passed')
    except ImportError:
        checks.append('Full Draft 2020-12 validation not run: optional jsonschema package unavailable')
    sql=(ROOT/'schema/relational-model.sql').read_text()
    tables=set(re.findall(r'CREATE TABLE\s+(\w+)',sql,re.I))
    refs=set(re.findall(r'REFERENCES\s+(\w+)',sql,re.I))
    require(refs<=tables,'SQL references missing tables: '+', '.join(sorted(refs-tables)))
    checks.append(f'{len(tables)} SQL tables: referenced table names resolve; SQL execution not performed')
    brand=ROOT/'design/brand'
    if brand.exists():
        tokens=load_json(brand/'DESIGN-TOKENS.json')
        require((ROOT/'design/DESIGN-TOKENS.json').read_bytes()==(brand/'DESIGN-TOKENS.json').read_bytes(),'Design token mirror drift')
        require((brand/'assets/tokens.generated.css').read_text()==render_token_css(tokens),'Generated CSS token drift')
        require((brand/'examples/standalone-preview.html').read_text()==render_preview(),'Standalone preview drift')
        for name in ['wordmark-institution.svg','wordmark-modern.svg']:
            require((ROOT/'design'/name).read_bytes()==(brand/'assets'/name).read_bytes(),'Wordmark mirror drift: '+name)
        require(tokens['layout']['radiusPx']==0,'Brand square geometry drift')
        require(tokens['mizan']['numericScoringEnabled'] is False and tokens['mizan']['strongLabelsEnabled'] is False,'Unratified Mizan scoring/strength enabled')
        provenance=load_json(brand/'SOURCE-PROVENANCE.json')
        original=brand/'references/original-library-v1.zip'
        require(hashlib.sha256(original.read_bytes()).hexdigest()==provenance['originalZipSha256'],'Original brand ZIP hash mismatch')
        with zipfile.ZipFile(original) as archive:
            for row in provenance['originalFiles']:
                content=archive.read('sirat-brand/'+row['path'])
                require(hashlib.sha256(content).hexdigest()==row['sha256'],'Original brand source hash mismatch: '+row['path'])
                if row['path'].endswith(('.pdf','.pptx')):
                    require((brand/row['path']).read_bytes()==content,'Reference binary changed: '+row['path'])
        checks.append('Brand token/CSS/HTML/wordmark mirrors and all original source hashes checked; original PDF/PPTX unchanged')
    manifest=load_json(ROOT/'FILE-MANIFEST.json')
    expected={x['path']:x for x in manifest.get('files',[])}
    actual={p.relative_to(ROOT).as_posix() for p in paths if p.name!='FILE-MANIFEST.json'}
    require(set(expected)==actual,'Manifest inventory mismatch; rebuild master/manifest')
    for rel,row in expected.items():
        p=ROOT/rel
        if not p.is_file(): continue
        require(hashlib.sha256(p.read_bytes()).hexdigest()==row['sha256'],'SHA-256 mismatch: '+rel)
        require(p.stat().st_size==row['bytes'],'Byte count mismatch: '+rel)
    checks.append(f'{len(expected)} manifest file hashes checked')
    for item in checks: print('CHECK: '+item)
    if errors:
        for message in errors: print('FAIL: '+message)
        sys.exit(1)
    print('PASS: specification package checks. App, SQL execution, RLS, source rights and scholarly approval remain implementation/review tasks.')

if __name__=='__main__': main()
