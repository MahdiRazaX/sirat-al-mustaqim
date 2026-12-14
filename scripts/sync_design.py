#!/usr/bin/env python3
"""Generate design token CSS, compatibility mirrors and the offline HTML specimen."""
from pathlib import Path
import base64
import json
import re
ROOT=Path(__file__).resolve().parent.parent
BRAND=ROOT/'design/brand'

def kebab(name):
    return re.sub(r'([a-z0-9])([A-Z])',r'\1-\2',name).lower()

def render_token_css(t):
    colors={'emerald':'emerald','deep':'deep','pale':'pale','mist':'mist','white':'white','paper':'paper','paperInset':'paper-inset','ink':'ink',
            'secondary':'secondary','muted':'muted','hairline':'rule','inputBorder':'input'}
    v={('--'+target):t['colors'][source] for source,target in colors.items()}
    v.update({'--latin':t['typography']['latin'],'--ar':t['typography']['arabicInstitution'],
      '--ar-display':t['typography']['arabicModern'],'--measure':t['typography']['readingMeasure'],
      '--page':str(t['layout']['containerMaxPx'])+'px','--gutter':str(t['layout']['gutterMobilePx'])+'px',
      '--gap':str(t['layout']['gapPx'])+'px','--radius':str(t['layout']['radiusPx'])+'px',
      '--toc-width':str(t['layout']['tocWidthPx'])+'px','--evidence-width':str(t['layout']['evidenceWidthPx'])+'px',
      '--target-min':str(t['layout']['minTargetPx'])+'px','--focus-width':str(t['layout']['focusPx'])+'px',
      '--focus-offset':str(t['layout']['focusOffsetPx'])+'px','--motion':str(t['motion']['institutionMs'])+'ms',
      '--motion-modern':str(t['motion']['modernMs'])+'ms','--motion-timeline':str(t['motion']['timelineMaxMs'])+'ms',
      '--motion-mizan':str(t['motion']['mizanMaxMs'])+'ms','--motion-stagger':str(t['motion']['staggerMaxMs'])+'ms',
      '--translation-max':str(t['motion']['translationMaxPx'])+'px'})
    for n in t['spacingPx']:v['--space-'+str(n)]=str(n)+'px'
    for name,role in t['typography']['sizes'].items():
        name=kebab(name)
        v['--font-size-'+name]=str(role['mobilePx'])+'px'
        v['--line-height-'+name]=str(role['mobileLineHeight'])
        v['--font-weight-'+name]=str(role['weight'])
    def block(selector,values,indent=''):
        return indent+selector+' {\n'+''.join(indent+'  '+n+': '+str(value)+';\n' for n,value in values.items())+indent+'}\n'
    text='/* Generated from design/brand/DESIGN-TOKENS.json. Do not edit. No font binaries. */\n'+block(':root',v)
    desktop={'--gutter':str(t['layout']['gutterTabletPx'])+'px'}
    for name,role in t['typography']['sizes'].items():
        name=kebab(name);desktop['--font-size-'+name]=str(role['desktopPx'])+'px';desktop['--line-height-'+name]=str(role['lineHeight'])
    text+='@media (min-width: '+str(t['layout']['breakpointsPx']['tablet'])+'px) {\n'+block(':root',desktop,'  ')+'}\n'
    text+='@media (min-width: '+str(t['layout']['breakpointsPx']['threeColumn'])+'px) {\n'+block(':root',{'--gutter':str(t['layout']['gutterDesktopPx'])+'px'},'  ')+'}\n'
    return text

def inline_stylesheet(path):
    css=path.read_text(encoding='utf-8')
    pattern=r'@import\s+url\([\"\']?([^\"\')]+)[\"\']?\)\s*;'
    return re.sub(pattern,lambda m:inline_stylesheet((path.parent/m.group(1)).resolve()),css)

def render_preview():
    p=BRAND/'examples/index.html';html=p.read_text(encoding='utf-8')
    html=re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*/?>',lambda m:'<style>\n'+inline_stylesheet((p.parent/m.group(1)).resolve())+'\n</style>',html)
    def data_image(m):
        path=(p.parent/m.group(1)).resolve()
        if path.suffix!='.svg' or BRAND.resolve() not in path.parents:raise ValueError('Only local brand SVGs can be inlined')
        return 'src="data:image/svg+xml;base64,'+base64.b64encode(path.read_bytes()).decode('ascii')+'"'
    return re.sub(r'src="([^"]+\.svg)"',data_image,html)

def sync():
    t=json.loads((BRAND/'DESIGN-TOKENS.json').read_text(encoding='utf-8'))
    css = render_token_css(t)
    (BRAND/'assets/tokens.generated.css').write_text(css,encoding='utf-8')
    (ROOT/'apps/web/app/tokens.css').write_text(css,encoding='utf-8')
    (ROOT/'design/DESIGN-TOKENS.json').write_bytes((BRAND/'DESIGN-TOKENS.json').read_bytes())
    (ROOT/'design/tokens.css').write_text('/* Compatibility entry point; canonical design lives in design/brand. */\n@import url("./brand/assets/brand.css");\n',encoding='utf-8')
    for name in ['wordmark-institution.svg','wordmark-modern.svg']:
        (ROOT/'design'/name).write_bytes((BRAND/'assets'/name).read_bytes())
    (BRAND/'examples/standalone-preview.html').write_text(render_preview(),encoding='utf-8')
    print('Synced canonical tokens, CSS, compatibility mirrors and self-contained preview.')

if __name__=='__main__':sync()
