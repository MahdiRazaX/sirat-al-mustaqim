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
 sajjad:["sahifa-parents","sahifa-illness","sahifa-makarim-al-akhlaq","sahifa-children","sahifa-neighbours","sahifa-repentance","sahifa-completing-quran","sahifa-farewell-ramadan","sahifa-arafah"],husayn:["ziyarat-ashura","uyun-akhbar-al-rida","mizan-al-hikmah","message-najran","fatimah-fadak","maqtal-muqarram","nafas-al-mahmum"],
 muhammad:["uyun-akhbar-al-rida","amali-al-mufid","divine-lights-nur","glimpses-musnad","message-najran","fatimah-fadak","murajaat-48"],
 ali:["uyun-akhbar-al-rida","khisal","mizan-fatiha","divine-lights-nur","glimpses-musnad","mizan-al-hikmah","message-najran","fatimah-fadak","tuhaf-al-uqul","nahj-letter-53","ghurar-justice","murajaat-48"],
 fatima:["uyun-akhbar-al-rida","amali-al-mufid","message-najran","fatimah-fadak"],hasan:["uyun-akhbar-al-rida","divine-lights-nur","message-najran","tuhaf-al-uqul"],
 rida:["uyun-akhbar-al-rida","divine-lights-nur"],baqir:["bihar-promised-mahdi","selections-usul-al-kafi","fatimah-fadak"],
 sadiq:["ghayba-numani","bihar-promised-mahdi","selections-usul-al-kafi","mizan-fatiha","fatimah-fadak","saduq-kursi"],
 askari:["raisi-deputies","shelf-occultation-twelfth-imam-historical-background"]
};
export function relatedPeople(index:Record<string,string[]>,item:string){
 return Object.keys(index).filter(id=>index[id].includes(item));
}
