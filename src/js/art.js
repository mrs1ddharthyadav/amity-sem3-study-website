/* Hand-drawn style illustrations and line icons (inline SVG, works offline). */
(function(){
const INK='#2b2a33';
const P={ /* 24x24 line icons, stroke = currentColor */
  bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',
  sliders:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  pencil:'<path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"/>',
  scales:'<path d="M12 4v16M8 20h8M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z"/>',
  question:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01"/>',
  flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
  right:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  down:'<path d="M6 9l6 6 6-6"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>',
  exam:'<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
  home:'<path d="M4 11l8-7 8 7v9H4zM10 20v-5h4v5"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  laptop:'<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 18h18"/>',
  monitor:'<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M9 20h6M12 15v5"/>',
  db:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  switch:'<path d="M3 7h4l10 10h4M3 17h4l10-10h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  key:'<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',
  building:'<path d="M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3"/>',
  coin:'<circle cx="12" cy="12" r="8.5"/><path d="M9 8h6M9 11h6M11 8c3 0 3 5 0 5H9l5 4"/>',
  sprout:'<path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-3.5 2.5-6 7-6 0 3.5-2.5 6-7 6z"/>',
  recycle:'<path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>'
};
function icon(n,size,cls){return `<svg class="ico ${cls||''}" width="${size||20}" height="${size||20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||P.spark}</svg>`;}
/* emoji used inside lesson data -> icon name */
const EMO={'💻':'laptop','🖥':'monitor','🗄':'db','🔀':'switch','🌐':'globe','🌍':'globe','🔑':'key','🔗':'link','🏢':'building','💰':'coin','🌱':'sprout','♻':'recycle'};
const EMO_RX=/(💻|🖥|🗄|🔀|🌐|🌍|🔑|🔗|🏢|💰|🌱|♻)️?/g;

const s=`stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
const ILL={
gc:`<svg viewBox="0 0 320 200" class="ill" aria-hidden="true">
 <path d="M28 150C18 92 78 40 160 44c90 4 140 44 132 96-8 42-72 50-132 48-70-2-124-6-132-38z" fill="#dcebd9"/>
 <g class="sun"><circle cx="252" cy="54" r="18" fill="#f2c14e" ${s}/><path d="M252 22v-7M252 93v-7M220 54h-7M291 54h-7M229 31l-5-5M275 77l5 5M275 31l5-5M229 77l-5 5" ${s} fill="none"/></g>
 <path d="M72 176l5-96h6l5 96z" fill="#fffdf8" ${s}/>
 <g class="turbine" style="transform-origin:80px 78px"><path d="M80 78c-4-16-3-34 0-44 3 10 4 28 0 44zM80 78c14-10 30-16 40-17-7 8-23 17-40 17zM80 78c-14 8-31 12-41 12 8-7 25-12 41-12z" fill="#fffdf8" ${s}/><circle cx="80" cy="78" r="5" fill="${INK}"/></g>
 <rect x="122" y="76" width="108" height="72" rx="7" fill="#fffdf8" ${s}/>
 <rect x="132" y="86" width="88" height="52" rx="4" fill="#3f8f5b"/>
 <path class="leafpulse" d="M176 130c-22-6-24-30-6-40 14-8 30-4 34-2 0 10-4 36-28 42zM176 130c2-12 10-24 22-34" fill="#bfe3b4" stroke="#fffdf8" stroke-width="3" stroke-linecap="round" fill-rule="evenodd"/>
 <path d="M108 148h136l-10 14H118z" fill="#e9e2d2" ${s}/>
 <path d="M252 176l-6-34h40l-6 34z" fill="#c8553d" ${s}/>
 <path d="M266 142c0-14 2-28 0-40M266 120c-10-4-18-12-18-24 12 2 18 10 18 24zM266 112c8-8 18-12 28-10-2 10-14 14-28 10z" fill="#7fb77e" ${s}/>
 <path d="M38 177h250" ${s}/>
</svg>`,
java:`<svg viewBox="0 0 320 200" class="ill" aria-hidden="true">
 <path d="M30 140C24 80 90 38 170 44c80 6 128 44 120 98-6 40-70 48-130 46-66-2-124-10-130-48z" fill="#f6dccf"/>
 <g transform="rotate(-6 92 100)"><rect x="40" y="50" width="112" height="98" rx="8" fill="#fffdf8" ${s}/>
 <text x="52" y="76" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="12" fill="#c8553d" font-weight="700">class Car {</text>
 <path d="M62 90h56M62 104h40M62 118h62" stroke="#b9b1a3" stroke-width="5" stroke-linecap="round"/>
 <text x="52" y="138" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="12" fill="#c8553d" font-weight="700">}</text></g>
 <g class="steam" fill="none" stroke="#8a8290" stroke-width="3" stroke-linecap="round"><path d="M196 72c-8-10 8-16 0-28"/><path d="M216 70c-8-10 8-16 0-28"/><path d="M236 72c-8-10 8-16 0-28"/></g>
 <path d="M176 86h80l-8 70c-1 8-8 12-16 12h-32c-8 0-15-4-16-12z" fill="#c8553d" ${s}/>
 <path d="M254 100c22-4 26 26 2 30" fill="none" ${s}/>
 <path d="M188 104h56" stroke="#fffdf8" stroke-width="4" stroke-linecap="round" opacity=".6"/>
 <ellipse cx="216" cy="172" rx="58" ry="9" fill="#e9e2d2" ${s}/>
 <text x="203" y="142" font-family="Georgia,serif" font-size="30" font-weight="700" fill="#fffdf8">{ }</text>
</svg>`,
net:`<svg viewBox="0 0 320 200" class="ill" aria-hidden="true">
 <path d="M26 120C26 66 88 36 164 40c82 4 134 36 130 88-4 46-66 62-134 60-72-2-134-20-134-68z" fill="#d6e4f2"/>
 <g fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"><path id="nl1" d="M78 72L160 110"/><path d="M160 110L250 66"/><path d="M160 110L94 160"/><path d="M160 110L242 156"/></g>
 <g fill="#f2c14e" stroke="${INK}" stroke-width="2">
  <circle r="6"><animateMotion dur="2.4s" repeatCount="indefinite" path="M78 72L160 110L250 66"/></circle>
  <circle r="6" fill="#fffdf8"><animateMotion dur="3s" repeatCount="indefinite" path="M94 160L160 110L242 156"/></circle></g>
 <rect x="128" y="94" width="64" height="32" rx="8" fill="#2f6fb0" ${s}/><path d="M140 110h40" stroke="#fffdf8" stroke-width="3" stroke-linecap="round"/><circle cx="145" cy="118" r="2" fill="#f2c14e"/><circle cx="153" cy="118" r="2" fill="#f2c14e"/>
 <path d="M148 94l-6-16M172 94l6-16" ${s}/>
 <rect x="48" y="50" width="60" height="40" rx="5" fill="#fffdf8" ${s}/><path d="M40 98h76" ${s}/>
 <rect x="230" y="36" width="40" height="62" rx="6" fill="#fffdf8" ${s}/><path d="M240 50h20M240 62h20M240 74h12" stroke="#2f6fb0" stroke-width="3" stroke-linecap="round"/>
 <rect x="80" y="140" width="28" height="44" rx="6" fill="#fffdf8" ${s}/><circle cx="94" cy="176" r="2" fill="${INK}"/>
 <circle cx="242" cy="156" r="22" fill="#fffdf8" ${s}/><path d="M220 156h44M242 134c8 8 8 36 0 44M242 134c-8 8-8 36 0 44" fill="none" stroke="${INK}" stroke-width="2.4"/>
</svg>`,
dbms:`<svg viewBox="0 0 320 200" class="ill" aria-hidden="true">
 <path d="M30 136C22 80 86 40 166 44c80 4 130 40 124 92-6 44-70 52-130 50-68-2-122-8-130-50z" fill="#e6dcef"/>
 <g class="float"><path d="M52 64v84c0 10 22 18 48 18s48-8 48-18V64" fill="#7a4fa0" ${s}/>
 <path d="M52 92c0 10 22 18 48 18s48-8 48-18M52 120c0 10 22 18 48 18s48-8 48-18" fill="none" stroke="#fffdf8" stroke-width="3" opacity=".7"/>
 <ellipse cx="100" cy="64" rx="48" ry="16" fill="#b79ad1" ${s}/></g>
 <rect x="170" y="56" width="124" height="104" rx="8" fill="#fffdf8" ${s}/>
 <path d="M170 82h124M170 108h124M170 134h124M214 56v104" stroke="${INK}" stroke-width="2"/>
 <rect x="171.5" y="83.5" width="121" height="23" fill="#f2c14e" class="rowhl"/>
 <path d="M180 70h24M224 70h50" stroke="#7a4fa0" stroke-width="5" stroke-linecap="round"/>
 <path d="M182 96h18M224 96h44M182 122h18M224 122h36M182 148h18M224 148h48" stroke="#b9b1a3" stroke-width="5" stroke-linecap="round"/>
 <g transform="translate(150 150) rotate(-20)"><circle cx="0" cy="0" r="11" fill="#f2c14e" ${s}/><path d="M11 0h30M32 0v9M40 0v7" ${s}/></g>
</svg>`,
stats:`<svg viewBox="0 0 320 200" class="ill" aria-hidden="true">
 <path d="M28 132C24 76 90 38 168 42c80 4 128 42 122 92-6 46-72 54-132 52-66-2-126-10-130-54z" fill="#f4e6c6"/>
 <rect x="50" y="40" width="190" height="130" rx="8" fill="#fffdf8" ${s}/>
 <path d="M70 150h152M70 60v90" ${s}/>
 <g fill="#d9a521" stroke="${INK}" stroke-width="2.5"><rect class="bar1" x="86" y="118" width="18" height="32"/><rect class="bar2" x="112" y="92" width="18" height="58"/><rect class="bar3" x="138" y="76" width="18" height="74"/><rect class="bar2" x="164" y="96" width="18" height="54"/><rect class="bar1" x="190" y="122" width="18" height="28"/></g>
 <path d="M76 146C110 140 120 70 147 70s40 70 70 76" fill="none" stroke="#c8553d" stroke-width="3.5" stroke-linecap="round"/>
 <path d="M147 64v90" stroke="#c8553d" stroke-width="2" stroke-dasharray="4 5"/>
 <g class="float2"><circle cx="252" cy="120" r="28" fill="#fffdf8" fill-opacity=".7" ${s}/><path d="M272 140l22 22" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
 <circle cx="244" cy="116" r="4" fill="#2f6fb0"/><circle cx="256" cy="110" r="4" fill="#2f6fb0"/><circle cx="260" cy="126" r="4" fill="#2f6fb0"/></g>
</svg>`,
pending:`<svg viewBox="0 0 240 160" class="ill" aria-hidden="true">
 <path d="M20 100C16 56 62 26 122 30c62 4 100 30 96 70-4 34-52 40-98 38-50-2-96-8-100-38z" fill="#efe6d4"/>
 <rect x="62" y="40" width="96" height="100" rx="6" fill="#fffdf8" ${s} transform="rotate(-4 110 90)"/>
 <path d="M80 66h56M80 82h44M80 98h50" stroke="#cfc6b4" stroke-width="5" stroke-linecap="round" transform="rotate(-4 110 90)"/>
 <g class="write"><path d="M150 128l40-52 12 9-40 52-16 6z" fill="#f2c14e" ${s}/><path d="M190 76l6-8 12 9-6 8" fill="#c8553d" ${s}/></g>
</svg>`,
done:`<svg viewBox="0 0 240 160" class="ill" aria-hidden="true">
 <path d="M20 100C16 56 62 26 122 30c62 4 100 30 96 70-4 34-52 40-98 38-50-2-96-8-100-38z" fill="#dcebd9"/>
 <circle cx="120" cy="80" r="40" fill="#3f8f5b" ${s}/><path class="tick" d="M100 80l14 14 26-28" fill="none" stroke="#fffdf8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
 <g fill="#f2c14e" ${s}><path d="M48 50l4 8 8 2-8 3-4 8-3-8-8-3 8-2z"/><path d="M190 40l3 6 6 2-6 2-3 6-2-6-6-2 6-2z"/><path d="M196 112l3 6 6 2-6 2-3 6-2-6-6-2 6-2z"/></g>
</svg>`,
logo:`<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><rect x="5" y="4" width="28" height="32" rx="4" fill="#f2c14e" stroke="${INK}" stroke-width="2.5"/><path d="M11 4v32" stroke="${INK}" stroke-width="2.5"/><path d="M16 13h11M16 19h8" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><circle cx="31" cy="30" r="6" fill="#3f8f5b" stroke="${INK}" stroke-width="2.5"/><path d="M28.5 30l2 2 3-3.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
};
window.ART={icon,ILL,EMO,EMO_RX,P};
})();
