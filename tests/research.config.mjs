// Optional Linux preview runner. Install the browser separately in an isolated prefix.
// The regular project playwright.config.ts remains the default for local tests.
import {createRequire} from "node:module";
import {pathToFileURL} from "node:url";
import {resolve} from "node:path";

const prefix=process.env.RESEARCH_BROWSER_PREFIX;
if(!prefix)throw Error("Specify the browser package prefix for this preview check.");
const requireFromPrefix=createRequire(resolve(prefix,"index.js"));
const {default:chromium}=await import(pathToFileURL(requireFromPrefix.resolve("@sparticuz/chromium")).href);
// This preview uses layout, rendering and accessibility assertions. The serverless
// in-process graphics driver can stall while creating later browser contexts.
const args=chromium.args.filter(s=>!/^--(single-process|use-gl|use-angle|in-process-gpu|ignore-gpu-blocklist|enable-unsafe-swiftshader)(=|$)/.test(s));
args.push("--disable-gpu");
const executablePath=await chromium.executablePath();
const baseURL="http://127.0.0.1:3000";
const env=Object.fromEntries(["PATH","LD_LIBRARY_PATH","FONTCONFIG_PATH","HOME","TMPDIR"]
  .flatMap(key=>process.env[key]?[[key,process.env[key]]]:[]));
const config={
  testDir:"./e2e",testMatch:["research.spec.ts","scholarship.spec.ts","interface.spec.ts"],workers:1,reporter:"list",retries:0,
  use:{baseURL,launchOptions:{executablePath,env,args}},
  webServer:{command:"npm run preview",cwd:process.cwd(),url:baseURL,timeout:60000}
};

export default config;
