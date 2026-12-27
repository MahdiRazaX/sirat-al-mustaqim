// Original engraving from the approved evidence desk. The direction is qualitative.
export function EvidenceBalance({direction}:{direction:"left"|"right"|"balanced"}){
  const tilt=direction==="left"?-6:direction==="right"?6:0;
  return <svg className="evidence-balance" aria-hidden="true" viewBox="0 0 192 154"
    fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M96 3v128M96 5l-4 8 4 7 4-7-4-8M92 27h8M93 23h6"/>
    <path d="M94 44v40l-3 20q9 6-3 15h16q-12-9-3-15l-3-20V44Z" fill="#e7d6ad"/>
    <path d="M89 103h14M91 107h10M92 112h8M89 122h14M86 124h20M92 79h8M94 49l2 14 2-14"/>
    <g transform={`rotate(${tilt} 96 36)`}>
      {[34,158].map(x=><g key={x}>
        <path transform={x===158?"translate(192 0) scale(-1 1)":undefined}
          d="M90 34C67 28 52 23 34 33C31 35 27 29 31 27C34 26 36 28 34 30M91 40C62 34 53 30 34 36M46 31C58 24 75 36 83 35M39 32C50 29 58 30 66 32"/>
        <g transform={`translate(${x} 40) rotate(${-tilt})`}>
          <path d="M0 0l-28 52M0 0l28 52M0 0l-6 56M0 0l11 54" strokeWidth=".8"/>
          <path d="M-29 52Q0 60 29 52Q21 67 0 67T-29 52Z" fill="#eee3c7"/>
          <path d="M-29 52Q0 49 29 52M-25 56Q0 65 25 56M-21 59Q0 66 21 59M-13 64Q0 68 13 64" strokeWidth=".85"/>
          <circle cy="-2" r="2.5" fill="#f2e5c7"/>
        </g>
      </g>)}
    </g>
    <circle cx="96" cy="36" r="8" fill="#efe2bf"/><circle cx="96" cy="36" r="5"/>
    <circle cx="96" cy="36" r="1.8" fill="currentColor"/>
    <path d="M88 125q-6 5-20 7v4h56v-4q-14-2-20-7ZM66 137v3h60v-3ZM72 133h48M52 141h88M36 144h65m7 0h44m-89 3h56" strokeWidth="1"/>
  </svg>;
}
