export function BacaIllustration({ className = 'w-56 h-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle circular backdrop aura */}
      <circle cx="130" cy="96" r="64" fill="#EBF5EE" />

      {/* Leafy branch behind on the left */}
      <path
        d="M72 146C65 118 65 88 73 56"
        stroke="#4AA570"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse cx="62" cy="70" rx="10" ry="5" transform="rotate(-28 62 70)" fill="#5DBE84" />
      <ellipse cx="81" cy="64" rx="9" ry="4.5" transform="rotate(24 81 64)" fill="#4AA570" />
      <ellipse cx="59" cy="90" rx="11" ry="5" transform="rotate(-22 59 90)" fill="#4AA570" />
      <ellipse cx="80" cy="84" rx="10" ry="4.5" transform="rotate(20 80 84)" fill="#5DBE84" />
      <ellipse cx="58" cy="112" rx="11" ry="5" transform="rotate(-18 58 112)" fill="#5DBE84" />
      <ellipse cx="79" cy="108" rx="9" ry="4.5" transform="rotate(22 79 108)" fill="#4AA570" />
      <ellipse cx="62" cy="132" rx="10" ry="4.5" transform="rotate(-14 62 132)" fill="#4AA570" />

      {/* Ground shadow */}
      <ellipse cx="132" cy="158" rx="76" ry="5" fill="#DCE3E8" />

      {/* Bottom dark green book */}
      <rect x="74" y="138" width="112" height="17" rx="3" fill="#2A7B4F" />
      <rect x="82" y="141" width="96" height="11" rx="2" fill="#F1F5F9" />
      <rect x="74" y="138" width="112" height="5" rx="2" fill="#359460" />

      {/* Middle navy-blue book */}
      <rect x="82" y="121" width="102" height="17" rx="3" fill="#46558A" />
      <rect x="90" y="124" width="86" height="11" rx="2" fill="#F8FAFC" />
      <rect x="82" y="121" width="102" height="5" rx="2" fill="#596AA6" />

      {/* Top bright green book */}
      <rect x="78" y="104" width="104" height="17" rx="3" fill="#4AA570" />
      <rect x="86" y="107" width="88" height="11" rx="2" fill="#FFFFFF" />
      <rect x="78" y="104" width="104" height="5" rx="2" fill="#63BE88" />

      {/* Person sitting cross-legged on the stack of books */}
      {/* Hair back */}
      <path d="M113 48C113 38 121 31 131 31C141 31 149 38 149 48V62H113V48Z" fill="#27303F" />
      {/* Legs / crossed pants */}
      <path
        d="M106 96C106 89 116 86 130 86C144 86 154 89 154 96C154 103 142 105 130 105C118 105 106 103 106 96Z"
        fill="#27303F"
      />
      {/* Torso / green sweater */}
      <path
        d="M115 62C115 57 120 54 130 54C140 54 145 57 145 62L148 88H112L115 62Z"
        fill="#4AA570"
      />
      {/* Head / Face */}
      <circle cx="130" cy="45" r="9.5" fill="#E8B999" />
      <path d="M121 43C122 37 127 34 132 34C137 34 140 37 140 42C136 40 125 40 121 43Z" fill="#27303F" />

      {/* Arms holding open book */}
      <path d="M115 64L109 76L121 79" stroke="#E8B999" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M145 64L151 76L139 79" stroke="#E8B999" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Open green book in hands */}
      <path d="M115 71L130 75L145 71V86L130 90L115 86V71Z" fill="#5DBE84" stroke="#2D6E49" strokeWidth="1.2" />
      <path d="M118 73L129 76.5V87L118 84V73Z" fill="#FFFFFF" />
      <path d="M142 73L131 76.5V87L142 84V73Z" fill="#FFFFFF" />

      {/* Small potted plant on the right */}
      <rect x="200" y="146" width="12" height="11" rx="2" fill="#46558A" />
      <path d="M206 146C205 141 202 138 200 137" stroke="#4AA570" strokeWidth="2" strokeLinecap="round" />
      <path d="M206 146C207 140 210 138 212 136" stroke="#4AA570" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PinjamIllustration({ className = 'w-56 h-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Spiral notebook */}
      <rect x="44" y="34" width="84" height="114" rx="4" fill="#323846" />
      <rect x="52" y="34" width="76" height="114" rx="4" fill="#3B4252" />

      {/* White spiral rings on left spine */}
      {[42, 52, 62, 72, 82, 92, 102, 112, 122, 132, 140].map((y) => (
        <g key={y}>
          <rect x="38" y={y - 2} width="12" height="4" rx="2" fill="#E2E8F0" />
          <circle cx="50" cy={y} r="2.2" fill="#1E293B" />
        </g>
      ))}

      {/* Notebook label */}
      <rect x="68" y="62" width="44" height="24" rx="2" fill="#FFFFFF" />
      <rect x="75" y="69" width="30" height="3.5" rx="1.5" fill="#4AA570" />
      <rect x="80" y="76" width="20" height="3.5" rx="1.5" fill="#4AA570" />

      {/* Subtle floating document card between notebook and person */}
      <rect
        x="146"
        y="86"
        width="18"
        height="24"
        rx="2"
        transform="rotate(-14 146 86)"
        fill="#E9EEF2"
      />
      <line x1="152" y1="92" x2="161" y2="90" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="153" y1="97" x2="162" y2="95" stroke="#CBD5E1" strokeWidth="1.5" />

      {/* Ground line under person */}
      <line x1="152" y1="156" x2="226" y2="156" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

      {/* Woman in emerald green dress */}
      {/* Hair ponytail */}
      <path d="M192 52C200 50 207 57 205 68C201 66 196 63 193 58Z" fill="#27303F" />
      <circle cx="187" cy="54" r="9" fill="#27303F" />
      {/* Head */}
      <circle cx="186" cy="57" r="7.5" fill="#E8B999" />
      <path d="M179 55C180 49 187 47 192 51C189 53 183 54 179 55Z" fill="#27303F" />

      {/* Legs */}
      <path d="M181 118L175 151" stroke="#E8B999" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M191 118L198 151" stroke="#E8B999" strokeWidth="4.5" strokeLinecap="round" />
      {/* Shoes */}
      <path d="M170 151H178V155H168C168 152.5 169 151 170 151Z" fill="#27303F" />
      <path d="M195 151H204C205 151 206 152.5 206 155H195V151Z" fill="#27303F" />

      {/* Green Dress */}
      <path
        d="M178 68C178 65 194 65 194 68L204 120C194 123 177 123 169 120L178 68Z"
        fill="#48CA7E"
      />
      {/* Left Arm reaching toward notebook */}
      <path
        d="M178 72L166 86L173 95"
        stroke="#48CA7E"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="174" cy="96" r="3" fill="#E8B999" />
      {/* Right Arm */}
      <path
        d="M194 72L204 88L199 101"
        stroke="#48CA7E"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="199" cy="102" r="2.8" fill="#E8B999" />
    </svg>
  );
}

export function PengembalianIllustration({ className = 'w-56 h-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Clean white bookshelf frame */}
      <rect x="44" y="24" width="112" height="132" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
      {/* Shelf dividers */}
      <line x1="44" y1="56" x2="156" y2="56" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="44" y1="90" x2="156" y2="90" stroke="#CBD5E1" strokeWidth="1.5" />
      <line x1="44" y1="124" x2="156" y2="124" stroke="#CBD5E1" strokeWidth="1.5" />

      {/* Top shelf potted plant */}
      <rect x="94" y="42" width="11" height="13" rx="1.5" fill="#94A3B8" />
      <ellipse cx="97" cy="37" rx="3.5" ry="6" transform="rotate(-18 97 37)" fill="#4AA570" />
      <ellipse cx="103" cy="37" rx="3.5" ry="6" transform="rotate(18 103 37)" fill="#5DBE84" />

      {/* Shelf 2: Leaning and upright green books */}
      <rect x="52" y="64" width="8" height="25" rx="1" fill="#4AA570" />
      <rect x="53.5" y="68" width="5" height="2.5" fill="#FFFFFF" />
      <rect x="61" y="64" width="8" height="25" rx="1" fill="#5DBE84" />
      <rect x="62.5" y="68" width="5" height="2.5" fill="#FFFFFF" />
      <rect x="70" y="65" width="8" height="24" rx="1" transform="rotate(-14 70 65)" fill="#4AA570" />

      <rect x="115" y="64" width="8" height="25" rx="1" fill="#5DBE84" />
      <rect x="116.5" y="68" width="5" height="2.5" fill="#FFFFFF" />
      <rect x="124" y="64" width="8" height="25" rx="1" fill="#4AA570" />
      <rect x="125.5" y="68" width="5" height="2.5" fill="#FFFFFF" />
      <rect x="133" y="64" width="8" height="25" rx="1" fill="#3A8A5B" />
      <rect x="134.5" y="68" width="5" height="2.5" fill="#FFFFFF" />

      {/* Shelf 3: Books on left */}
      <rect x="52" y="98" width="8" height="25" rx="1" fill="#5DBE84" />
      <rect x="53.5" y="102" width="5" height="2.5" fill="#FFFFFF" />
      <rect x="61" y="98" width="8" height="25" rx="1" fill="#4AA570" />
      <rect x="62.5" y="102" width="5" height="2.5" fill="#FFFFFF" />
      <rect x="70" y="99" width="8" height="24" rx="1" transform="rotate(-12 70 99)" fill="#5DBE84" />

      {/* Bottom shelf plant */}
      <rect x="108" y="142" width="11" height="13" rx="1.5" fill="#94A3B8" />
      <ellipse cx="111" cy="137" rx="3.5" ry="6" transform="rotate(-20 111 137)" fill="#4AA570" />
      <ellipse cx="117" cy="137" rx="3.5" ry="6" transform="rotate(18 117 137)" fill="#5DBE84" />

      {/* Ground shadow */}
      <ellipse cx="204" cy="157" rx="22" ry="3.5" fill="#DCE3E8" />

      {/* Woman in dark suit carrying green book */}
      {/* Ponytail */}
      <path d="M210 53C218 52 223 59 221 69C217 67 213 62 210 58Z" fill="#27303F" />
      <circle cx="204" cy="54" r="8.5" fill="#27303F" />
      {/* Face */}
      <circle cx="202" cy="57" r="7" fill="#E8B999" />
      <path d="M196 54C198 49 205 48 209 52C206 54 200 54 196 54Z" fill="#27303F" />

      {/* Legs */}
      <path d="M199 108L191 151" stroke="#27303F" strokeWidth="7" strokeLinecap="round" />
      <path d="M207 108L212 151" stroke="#27303F" strokeWidth="7" strokeLinecap="round" />
      {/* Shoes */}
      <path d="M184 152H194V156H182C182 153.5 183 152 184 152Z" fill="#1E293B" />
      <path d="M207 152H216V156H205C205 153.5 206 152 207 152Z" fill="#1E293B" />

      {/* Dark Jacket & Shirt */}
      <path d="M195 68C195 65 211 65 211 68L214 112H192L195 68Z" fill="#27303F" />
      <path d="M201 66L203 77L205 66Z" fill="#4AA570" />

      {/* Left Arm */}
      <path d="M195 72L184 86L179 94" stroke="#27303F" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="178" cy="95" r="2.8" fill="#E8B999" />

      {/* Right Arm holding green book */}
      <path d="M211 72L218 89L212 103" stroke="#27303F" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect
        x="202"
        y="99"
        width="16"
        height="22"
        rx="2"
        transform="rotate(14 202 99)"
        fill="#4AA570"
      />
      <rect
        x="205"
        y="103"
        width="8"
        height="4"
        rx="1"
        transform="rotate(14 205 103)"
        fill="#FFFFFF"
      />
    </svg>
  );
}
