// Supplemental comparisons are separate from the records selected for Mīzān.
// Each citation points at a single digital passage. See report-notes for the reading.
export const dossierReports = [
  ["straight-path","muslim:2725a","Book 48 · 104"],
  ["divine-justice","bukhari:6491","Book 81 · 80"],
  ["imamate","muslim:1825","Book 33 · 19"],
  ["saqifah","8/1/341/1","Vol. 8 · report 341"],
  ["succession","bukhari:3455","Book 60 · 122"],
  ["infallibility","1/4/52/1","Vol. 1 · Book 4 · chapter 52 · report 1"],
  ["context-16-44","bukhari:631","Book 10 · 28"],
  ["context-16-44","1/4/64/1","Vol. 1 · Book 4 · chapter 64 · report 1"],
  ["obedience-scope","bukhari:4584","Book 65 · 106"],
  ["khums-gains","bukhari:53","Book 2 · 46"],
  ["fasting-dawn","4/2/18/5","Vol. 4 · Book 2 · chapter 18 · report 5"],
  ["divorce-home","6/2/28/5","Vol. 6 · Book 2 · chapter 28 · report 5"],
  ["oath-expiation","7/7/16/8","Vol. 7 · Book 7 · chapter 16 · report 8"],
  ["siffin-responsibility","12/1/1/270","Vol. 2 · Book 1 · chapter 1 · report 270 (31–270)"]
].map(([study,key,locator])=>{
  const sunni=key.includes(":");
  return {study,work:sunni?(key.startsWith("muslim")?"Ṣaḥīḥ Muslim":"Ṣaḥīḥ al-Bukhārī"):key.startsWith("12/")?"Al-Ṣadūq · ʿUyūn akhbār al-Riḍā":"Al-Kāfī",
    locator:sunni?key.split(":")[1]+" · "+locator:locator+" · "+key,
    edition:(sunni?"Sunnah.com":"Thaqalayn")+" · digital edition · checked 27 December 2026",
    tradition:sunni?"Sunni":"Twelver Shia",
    url:sunni?"https://sunnah.com/"+key:"https://thaqalayn.com/hadith/"+key};
});
