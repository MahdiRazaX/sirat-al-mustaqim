"use client";
import type { Identity } from "./community";
import type {PublicKeyCredentialCreationOptionsJSON,PublicKeyCredentialRequestOptionsJSON} from "@simplewebauthn/browser";

export async function api<T>(action:string,data:unknown={}):Promise<T>{
 const res=await fetch("/api/community/"+action+"/",{
  method:"POST",cache:"no-store",credentials:"same-origin",redirect:"error",
  headers:{"Content-Type":"application/json"},body:JSON.stringify(data)
 });
 const parsed=await res.json().catch(()=>null);
 if(!res.ok||!parsed)throw new Error(parsed?.message||"Could not reach community review. Keep your draft and try again.");
 return parsed;
}

export async function signIn(register:boolean, invite=""):Promise<Identity>{
 if(!window.PublicKeyCredential||!window.isSecureContext)throw new Error("Open this site over HTTPS in a browser that supports passkeys.");
 const {startRegistration,startAuthentication}=await import("@simplewebauthn/browser");
 const options=await api<PublicKeyCredentialCreationOptionsJSON|PublicKeyCredentialRequestOptionsJSON>("begin",{register,invite:invite.trim()});
 let response;
 try {
   response=register?await startRegistration({optionsJSON:options as PublicKeyCredentialCreationOptionsJSON})
     :await startAuthentication({optionsJSON:options as PublicKeyCredentialRequestOptionsJSON});
 } catch {throw new Error("Passkey check cancelled or unavailable. Try again on a device with your passkey.")}
 return api<Identity>("finish",{response});
}
