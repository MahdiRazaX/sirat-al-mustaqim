import {Collection} from "../../../components/turath-collection";

type Props={searchParams:Promise<Record<string,string|string[]|undefined>>};
export async function generateMetadata({searchParams}:Props){
 return {title:"Ziyarat · Shia library · Turath",description:"Explore Shia ziyarat with Arabic and English source links, exact references and related Quran and Mizan studies.",...(Object.keys(await searchParams).length?{robots:{index:false,follow:true}}:{alternates:{canonical:"/turath/ziyarat/"}})};
}
export default async function Page({searchParams}:Props){
 return <Collection section="ziyarat" query={(await searchParams).q}/>;
}
