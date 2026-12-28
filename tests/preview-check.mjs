// Opt-in, disposable Linux browser check. This is never called by the app or production build.
import {execFileSync} from "node:child_process";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";

if(process.env.VERCEL_ENV!=="preview")throw Error("This runner needs a Vercel preview");
const prefix=mkdtempSync(join(tmpdir(),"reader-check-"));
try{
  execFileSync("npm",["install","--prefix",prefix,"--ignore-scripts","--no-fund","--no-audit","@sparticuz/chromium@141.0.0"],{stdio:"inherit"});
  // A fresh browser and local server for each suite bounds memory across device tests.
  for(const suite of ["interface.spec.ts","research.spec.ts","scholarship.spec.ts"]){
    execFileSync("./node_modules/.bin/playwright",["test","-c","tests/research.config.mjs",suite],{
      env:{...process.env,RESEARCH_BROWSER_PREFIX:prefix,SIRAT_RELEASE_CHECK:"1",SIRAT_VISUAL_SAMPLE:"1"},stdio:"inherit"
    });
  }
}finally{rmSync(prefix,{recursive:true,force:true})}
