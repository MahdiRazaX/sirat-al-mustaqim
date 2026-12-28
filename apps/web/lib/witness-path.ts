import pins from "./witness-pins.json";

export const witnessIndex="/turath/witnesses/";
export const hasComparison=(id:string)=>Object.hasOwn(pins,id);
export const witnessPath=(id:string)=>witnessIndex+id+"/";
