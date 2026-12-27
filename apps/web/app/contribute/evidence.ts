import type {Submission} from "../../lib/community";

// Client feedback only. The service must validate all bytes again.
const formats=[
  {type:"image/png",suffix:/\.png$/i,magic:[137,80,78,71,13,10,26,10]},
  {type:"image/jpeg",suffix:/\.jpe?g$/i,magic:[255,216,255]},
  {type:"application/pdf",suffix:/\.pdf$/i,magic:[37,80,68,70,45]},
];

export function attachmentError(file:File){
  if(!file.size||file.size>2_000_000)return "Choose a nonempty file up to 2,000,000 bytes.";
  if(!formats.some(f=>f.type===file.type&&f.suffix.test(file.name)))return "Choose a PDF, PNG or JPEG file.";
  return "";
}

export async function evidenceData(file:File|null):Promise<Submission["attachment"]>{
  if(!file)return null;
  const error=attachmentError(file);
  if(error)throw Error(error);
  const bytes=new Uint8Array(await file.arrayBuffer());
  const format=formats.find(f=>f.type===file.type);
  if(!format?.magic.every((byte,i)=>bytes[i]===byte))throw Error("The file does not match its type. Choose a different file or remove it.");
  let binary="";
  for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return {type:format.type,data:btoa(binary)};
}
