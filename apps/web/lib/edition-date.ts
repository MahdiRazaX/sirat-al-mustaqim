// Public dates use Toronto civil time. Keep raw UTC instants in the edition records.
const toronto=new Intl.DateTimeFormat("en-US",{timeZone:"America/Toronto",month:"short",day:"numeric",year:"numeric"});
export function editionDate(instant:string){
  const time=Date.parse(instant);
  if(!Number.isFinite(time))throw Error("Invalid edition date");
  return toronto.format(time);
}
