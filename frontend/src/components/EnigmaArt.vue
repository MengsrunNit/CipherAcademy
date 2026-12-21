<template>
  <svg viewBox="0 0 320 220" aria-hidden="true">
    <circle cx="160" cy="110" r="101" fill="#ffffff12" stroke="#ffffff50"/>
    <circle cx="160" cy="110" r="92" fill="none" stroke="#ffffff70" stroke-width="4" stroke-dasharray="1 7"/>
    <g transform="rotate(-7 160 110)">
      <rect x="49" y="29" width="222" height="179" rx="12" fill="#112858" opacity=".5"/>
      <rect x="45" y="20" width="222" height="179" rx="12" fill="#eab475" stroke="#915537" stroke-width="4"/>
      <rect x="55" y="29" width="202" height="159" rx="6" fill="#182640"/>
      <g v-for="i in 3" :key="i" :transform="'translate('+(82+i*31)+' 35)'">
        <rect width="22" height="32" rx="3" fill="#8392a9"/>
        <rect y="6" width="22" height="20" fill="#fff5d9"/>
        <text x="11" y="21" fill="#182640" text-anchor="middle" font-size="14">{{ 'MKT'[i-1] }}</text>
      </g>
      <g v-for="row in 3" :key="row">
        <g v-for="i in (row===2?8:9)" :key="i" :transform="'translate('+(57+i*20+(row===2?10:0))+' '+(65+row*16)+')'">
          <circle r="6" :fill="row===2 && i===5?'#ffd56c':'#52627c'"/>
          <circle cy="57" r="7" stroke="#c7d4e5" stroke-width="2" fill="#273852"/>
        </g>
      </g>
      <rect x="139" y="187" width="34" height="11" rx="2" fill="#ffde94" stroke="#88552a"/>
    </g>
  </svg>
</template>
