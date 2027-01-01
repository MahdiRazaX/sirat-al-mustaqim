import {Collection} from "../../../components/turath-collection";

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
export async function generateMetadata({searchParams}:Props){
 return {title:"Books · Shia library · Turath",description:"Explore Shia books with Arabic and English source links, exact references and related Quran and Mizan studies.",...(Object.keys(await searchParams).length?{robots:{index:false,follow:true}}:{alternates:{canonical:"/turath/books/"}})};
}
export default async function Page({searchParams}:Props){
 return <Collection section="books" query={(await searchParams).q} review={(await searchParams).review}/>;
}
