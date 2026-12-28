export interface VerseReference { surah: number; ayah: number }

export function westernDigits(text: string): string {
  return text.replace(/[٠-٩۰-۹]/gu, digit => String(digit.charCodeAt(0) - (digit <= "٩" ? 0x660 : 0x6f0)));
}

export function verseReference(text: string): VerseReference | null {
  // Reader aliases identify a reference. They never transform the stored or copied verse.
  const name = text.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[\s-]+/gu, "");
  if (["ayatalkursi", "ayatulkursi", "ايةالكرسي"].includes(name)) return { surah: 2, ayah: 255 };
  const match = /^\s*(\d{1,3})\s*[:：/]\s*(\d{1,3})\s*$/u.exec(westernDigits(text));
  if (!match) return null;
  const surah = Number(match[1]);
  const ayah = Number(match[2]);
  return surah >= 1 && surah <= 114 && ayah >= 1 ? { surah, ayah } : null;
}

export function readerURL(surah: number, ayah: number | null = null): string {
  return `/quran/?surah=${surah}${ayah === null ? "" : `&ayah=${ayah}`}`;
}

/** Stable verse address. The query reader remains available for shared links. */
export function versePath(surah:number,ayah:number){
 return "/quran/"+surah+"/"+ayah+"/";
}
