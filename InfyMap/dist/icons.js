const shapes={
 search:'<circle cx="10.5" cy="10.5" r="7.25"/><path d="m16 16 5 5"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 info:'<circle cx="12" cy="12" r="9.2"/><path d="M12 16v-5m0-4h.01"/>',
 route:'<path d="M8.5 16.3v-4a1 1 0 0 1 1-1h6M14 8l3 3.3-3 3.1"/><rect x="4" y="4" width="16" height="16" rx="2.3" transform="rotate(45 12 12)"/>',
 compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.6 7.4-3 6.2-6.2 3 3-6.2Z" fill="currentColor"/>',
 save:'<path d="M6 20.5V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v15.5l-6-4z"/>',
 saved:'<path fill="currentColor" d="M6 20.5V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v15.5l-6-4z"/>',
 recent:'<path d="M3 4v5h5M3.5 8A9 9 0 1 1 3 15m9-8v5l3 2"/>',
 food:'<path d="M3 3v5a4 4 0 0 0 8 0V3M7 3v18M20 14h-5c0-7 1.8-10 5-11v18"/>',
 bed:'<path d="M2 5v15m20-2H2m20 2v-7c0-2-2-4-4-4h-6v7M2 15h20"/><circle cx="7" cy="10.5" r="2.3"/>',
 cap:'<path d="m2 9 10-5 10 5-10 5L2 9Zm4 3v5q6 5 12 0v-5m4-3v7"/>',
 ball:'<circle cx="12" cy="12" r="9.5"/><path d="m12 7 5 4-2 5H9l-2-5ZM12 7V3m5 8 4-1M7 11l-4-1m12 6 2 4m-8-4-2 4"/>',
 cricket:'<path d="m3 16 5 5 10-10-5-5-10 10Zm12-8 6-6"/><circle cx="18.5" cy="18.5" r="2.4"/>',
 film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 5v15M17 5v15M3 9h4m10 0h4M3 15h4m10 0h4M7 12h10"/>',
 building:'<path d="M3 21h18M5 21V4a1 1 0 0 1 1-1h10v18m0-13h4v13M9 7h3m-3 4h3m-3 4h3m-3 6v-2h3v2"/>',
 store:'<path d="M4 12v9h16v-9M2 9l3-6h14l3 6v1a3.3 3.3 0 0 1-6.6 0A3.4 3.4 0 0 1 8.6 10 3.3 3.3 0 0 1 2 10V9Zm7 12v-5h6v5"/>',
 gate:'<path d="M3 21V7h4v14M17 21V7h4v14M2 21h20M7 11h10M12 11v10M7 7l5-4 5 4M9.5 11v10m5-10v10"/>',
 bus:'<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 7h16M4 13h16M7 16h1m8 0h1M7 19v2m10-2v2"/>',
 waves:'<path d="M2 6q3 3 6 0t6 0t7 0M2 12q3 3 6 0t6 0t7 0M2 18q3 3 6 0t6 0t7 0"/>',
 dumbbell:'<path d="m6.5 17.5 11-11M3 13l8 8M2 17l5 5m6-19 8 8M17 2l5 5"/>',
 bank:'<path d="m2 8 10-5 10 5ZM3 21h18M5 11v7m5-7v7m4-7v7m5-7v7"/>',
 cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z"/>',
 laundry:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h.1m3 0h.1"/><circle cx="12" cy="14" r="4.5"/>',
 parking:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 17V7h3a3 3 0 0 1 0 6h-3"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 more:'<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 location:'<circle cx="12" cy="12" r="7.6"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/><circle cx="12" cy="12" r="2.75" fill="currentColor"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 fit:'<path d="M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
 up:'<path d="m5 15 7-7 7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
 check:'<path d="m4 12 5 5L20 6"/>',swap:'<path d="M7 20V4l-4 4M7 4l4 4m6-4v16l4-4m-4 4-4-4"/>',
 share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-4m-6 8 6 4"/>',
 walk:'<circle cx="13" cy="4" r="1.8"/><path d="m5 14 2-5 5-1 3 4 4 1m-7-5-2 7 5 2 1 5m-6-7-2 4-3 2"/>',
 flag:'<path d="M5 22V4q4-3 8-1t7 0v11q-3 2-7 0t-8 1"/>',
 play:'<path d="M7 4.5v15L20 12Z" fill="currentColor"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',
 tour:'<circle cx="5" cy="18" r="2.6"/><path d="M8 18h9a3.5 3.5 0 0 0 0-7H6a3.5 3.5 0 0 1 0-7h3"/><path d="M21 5.5c0 2.5-3.5 5.5-3.5 5.5S14 8 14 5.5a3.5 3.5 0 0 1 7 0Z"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.2M3 12h.2M3 18h.2"/>',
 map:'<path d="m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15"/>'
}
function icon(key,size=20){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes[key]+'</svg>'}


shapes.camera='<path d="M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/>'
shapes.ruler='<path d="m3 15 12-12 6 6-12 12-6-6ZM12 6l3 3m-6 0 2 2m-5 1 3 3"/>'

