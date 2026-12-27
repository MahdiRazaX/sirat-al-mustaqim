import {JourneyList} from "../../components/journey-reader";
export const metadata={title:"Reading journeys",alternates:{canonical:"/journeys/"}};
export default function Journeys(){
  return <div className="page-container library-page route-library">
    <p className="section-kicker">Guided reading</p>
    <h1>Reading journeys</h1>
    <p>Follow a question through the Quran, reports and early history. Open any step and mark it read when you finish. Your checkmarks stay in this browser.</p>
    <JourneyList/>
  </div>;
}
