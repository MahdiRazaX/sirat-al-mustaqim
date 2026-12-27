// Supplemental comparisons are separate from the records selected for Mīzān.
// Each citation points at a single digital passage. See report-notes for the reading.
export const dossierReports = [
  ["straight-path","muslim:2725a","Book 48 · 104"],
  ["divine-justice","bukhari:6491","Book 81 · 80"],
  ["imamate","muslim:1825","Book 33 · 19"],
  ["saqifah","8/1/341/1","Vol. 8 · report 341"],
  ["succession","bukhari:3455","Book 60 · 122"],
  ["infallibility","1/4/52/1","Vol. 1 · Book 4 · chapter 52 · report 1"]
].map(([study,key,locator])=>{
  const sunni=key.includes(":");
  return {study,work:sunni?(key.startsWith("muslim")?"Ṣaḥīḥ Muslim":"Ṣaḥīḥ al-Bukhārī"):"Al-Kāfī",
    locator:sunni?key.split(":")[1]+" · "+locator:locator+" · "+key,
    edition:(sunni?"Sunnah.com":"Thaqalayn")+" · digital edition · checked 27 December 2026",
    tradition:sunni?"Sunni":"Twelver Shia",
    url:sunni?"https://sunnah.com/"+key:"https://thaqalayn.com/hadith/"+key};
});
