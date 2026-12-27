// Named authors in the catalogue, plus compiler attributions in the linked editions.
// See ADR 0021 for the collection pages. Never infer an author from the tradition.
const compilers:Record<string,string>={
  "Ṣaḥīḥ al-Bukhārī":"Al-Bukhārī",
  "Ṣaḥīḥ Muslim":"Muslim ibn al-Ḥajjāj",
  "Sunan Abī Dāwūd":"Abū Dāwūd",
  "Jāmiʿ al-Tirmidhī":"Al-Tirmidhī",
  "Al-Kāfī":"Al-Kulaynī"
};
export function authorOf(work:string){
  const heading=work.split(" · ")[0];
  if(["Ibn Kathīr","Al-Ṭabarī","Al-Mufīd","Al-Ṣadūq","Murtaḍā al-ʿAskarī"].includes(heading))return heading;
  return compilers[heading]??"";
}
