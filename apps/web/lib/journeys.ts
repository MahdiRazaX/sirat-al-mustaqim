// Curated links only. Each step resolves to the current public edition.
export const journeys=[
  {id:"imamate",title:"Understanding Imamate",lead:"Who grants authority, and how do believers identify a rightful guide?",steps:[
    ["appointment","Who chooses a leader?","Compare the words used for Adam, Abraham, Ṭālūt and David."],
    ["context-2-30","Humanity and the khalīfah","Does the opening passage describe one person or successive generations?"],
    ["imamate","Abraham’s covenant","Examine justice as a qualification for leadership."],
    ["context-21-73","Guidance by divine command","Ask how far a precedent about earlier leaders extends."],
    ["obedience-scope","Obedience and authority","Test who can command obedience under 4:59."],
    ["wilayah","The scope of wilāyah","Separate the identity of the giver from the authority inferred."]]},
  {id:"succession",title:"After the Prophet",lead:"Follow the evidence from the declarations during the Prophet’s life to the first pledge.",steps:[
    ["manzilah","The analogy with Aaron","Consider the purpose of the appointment at Tabuk."],
    ["ghadir-khumm","The declaration at Khumm","Read the wording and its reported setting."],
    ["mawla-meaning","The meaning of mawlā","Distinguish loyalty, authority and succession."],
    ["last-document","The proposed writing","What was intended and what was actually recorded?"],
    ["saqifah","Consultation at Saqifah","Distinguish the meeting from the later pledge."],
    ["prophetic-choice","Weigh the full case","Decide what the evidence establishes about the first succession."]]},
  {id:"karbala",title:"The Road to Karbala",lead:"Trace the choices facing Imam al-Ḥusayn (peace be upon him), his companions and their opponents.",steps:[
    ["yazid-pledge","The demand for allegiance","Start with the dispute over allegiance to Yazīd."],
    ["kufa-letters","The invitations from Kufa","Ask whose support the letters represented."],
    ["route-blocked","The interrupted journey","Look at the constraints on the route."],
    ["water-order","Access to water","Test deliberate denial against a shortage of water."],
    ["ashura-eve","The final evening","Examine what was requested before the battle."],
    ["companions-choice","The companions’ choice","Read the accounts of the decision to stay."]]}
] as const;
export function journeyURL(journey:string,step:string){
  return (step==="appointment"?"/appointment/":"/mizan/"+step+"/")+"?journey="+journey;
}
