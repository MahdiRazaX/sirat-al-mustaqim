// These associations identify people discussed or quoted in the commentary.
// They are neither claims of revelation about a person nor extra report routes.
export const readingsByPerson:Record<string,string[]>={
 mahdi:["unseen","awaited-sign","receding-water","promise-of-guidance"],
 baqir:["receding-water"],kazim:["receding-water"],
 sadiq:["unseen","awaited-sign","promise-of-guidance"],
 muhammad:["cloak","love","descendants"],ali:["cloak","descendants"],
 fatima:["cloak","descendants"],hasan:["cloak","descendants"],husayn:["cloak","love","descendants"]
};
export const guidesByPerson:Record<string,string[]>={
 mahdi:["toussi-mahdi","raisi-deputies","sadr-mahdi","golpaygani-unseen","dua-nudba","bihar-promised-mahdi","ghayba-numani","ghayba-tusi","ziyarat-al-yasin"],
 sajjad:["sahifa-parents","sahifa-illness","sahifa-makarim-al-akhlaq","sahifa-children","sahifa-neighbours","sahifa-repentance","sahifa-completing-quran","sahifa-farewell-ramadan","sahifa-arafah"],husayn:["ziyarat-ashura","uyun-akhbar-al-rida"],
 muhammad:["uyun-akhbar-al-rida","amali-al-mufid","divine-lights-nur"],
 ali:["uyun-akhbar-al-rida","khisal","mizan-fatiha","divine-lights-nur"],
 fatima:["uyun-akhbar-al-rida","amali-al-mufid"],hasan:["uyun-akhbar-al-rida","divine-lights-nur"],
 rida:["uyun-akhbar-al-rida","divine-lights-nur"],baqir:["bihar-promised-mahdi","selections-usul-al-kafi"],
 sadiq:["ghayba-numani","bihar-promised-mahdi","selections-usul-al-kafi","mizan-fatiha"],
 askari:["raisi-deputies","shelf-occultation-twelfth-imam-historical-background"]
};
export function relatedPeople(index:Record<string,string[]>,item:string){
 return Object.keys(index).filter(id=>index[id].includes(item));
}
