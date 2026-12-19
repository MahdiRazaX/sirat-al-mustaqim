export const topics = [
  { id: "straight-path", name: "The meaning of Ṣirāṭ al-Mustaqīm", verse: "1:6", aliases: ["straight path", "sirat al mustaqim", "fatiha", "الصراط المستقيم"] },
  { id: "ayat-al-kursi", name: "Ayat al-Kursi", verse: "2:255", aliases: ["ayat ul kursi", "throne verse", "آية الكرسي"] },
  { id: "wilayah", name: "The Verse of Wilayah", verse: "5:55", aliases: ["wilaya", "walayah", "الولاية"] },
  { id: "purification", name: "The Verse of Purification", verse: "33:33", aliases: ["tathir", "tatheer", "cloak", "التطهير"] },
  { id: "thaqalayn", name: "Hadith al-Thaqalayn", verse: "4:59", aliases: ["thaqalain", "two weighty things", "الثقلين"], related: true },
  { id: "mubahilah", name: "Mubahilah", verse: "3:61", aliases: ["mubahala", "mubahalah", "المباهلة"] },
  { id: "ghadir-khumm", name: "Ghadir Khumm", verse: "5:67", aliases: ["ghadir khum", "ghadeer", "غدير خم"], related: true },
  { id: "manzilah", name: "Hadith al-Manzilah", verse: "20:29", aliases: ["manzila", "manzilah", "Tabuk", "حديث المنزلة"], related: true },
];

function searchKey(value: string) {
  return value.normalize("NFD").replace(/[\p{M}\s\p{P}]/gu, "").toLowerCase();
}
export function matchingTopics(query: string, exact = false) {
  const key = searchKey(query);
  return topics.filter(topic => [topic.name, topic.verse, ...topic.aliases].some(name => exact ? searchKey(name) === key : searchKey(name).includes(key)));
}
