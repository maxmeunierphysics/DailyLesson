/* Medicine — diagrams for module 1. Original schematic drawings (SVG), simplified for learning. */
'use strict';
(() => {
const BONE = '#d9c49a', BONE2 = '#b89863', MUS = '#c94f4f', MUS2 = '#e58b84', BLUE = '#3f6fd8', RED = '#d6334f', SKIN = 'currentColor';
let T = s => s;
const lab = (x, y, t, a = 'start', c = 'currentColor') => `<text x="${x}" y="${y}" font-size="11" text-anchor="${a}" fill="${c}">${T(t)}</text>`;
/* two-line label, translated as a whole (word order differs between languages) */
const lab2 = (x, y, t, a = 'start', c = 'currentColor') => T(t).split('\n').map((l, i) => `<text x="${x}" y="${y + i * 12}" font-size="11" text-anchor="${a}" fill="${c}">${l}</text>`).join('');
const lead = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="currentColor" stroke-opacity=".5" stroke-width=".8"/>`;
const arrowDef = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
/* simple human silhouette (front), centred on cx */
const body = (cx, top, s = 1, fill = 'currentColor', op = .08) => `<g transform="translate(${cx} ${top}) scale(${s})" fill="${fill}" fill-opacity="${op}" stroke="currentColor" stroke-opacity=".35">
<circle cx="0" cy="18" r="16"/><rect x="-6" y="33" width="12" height="10"/>
<path d="M-34 44Q0 38 34 44L30 120Q0 128 -30 120Z"/>
<path d="M-34 46L-48 120L-40 122L-26 62Z"/><path d="M34 46L48 120L40 122L26 62Z"/>
<path d="M-30 120L-28 230L-10 230L-4 126Z"/><path d="M30 120L28 230L10 230L4 126Z"/></g>`;

const build = () => ({
'planes': { cap: T('Anatomical position (facing forward, palms forward) and the three reference planes.'), svg: `
<svg viewBox="0 0 360 280" role="img" aria-label="Body planes">
${body(80, 10)}${body(245, 10)}
<path d="M80 4V250" stroke="${RED}" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M20 100H140" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M245 4V250" stroke="#1f9a8a" stroke-width="2" stroke-dasharray="6 4"/>
${lab(86, 250, 'sagittal: left | right', 'start', RED)}${lab(142, 96, 'transverse:', 'start', BLUE)}${lab(142, 110, 'upper | lower', 'start', BLUE)}
${lab(252, 250, 'frontal (coronal):', 'start', '#1f9a8a')}${lab(252, 236, 'front | back', 'start', '#1f9a8a')}
${lab(80, 268, 'front view', 'middle')}${lab(245, 268, 'side view', 'middle')}</svg>` },

'cell': { cap: T('A typical animal cell and its main organelles (schematic, not to scale).'), svg: `
<svg viewBox="0 0 330 230" role="img" aria-label="Animal cell">
<ellipse cx="165" cy="115" rx="148" ry="96" fill="#5b8c5a" fill-opacity=".12" stroke="#5b8c5a" stroke-width="3"/>
<circle cx="150" cy="110" r="36" fill="#7a55c0" fill-opacity=".25" stroke="#7a55c0" stroke-width="2"/>
<circle cx="160" cy="104" r="11" fill="#7a55c0" fill-opacity=".6"/>
<g fill="none" stroke="#3f6fd8" stroke-width="2"><path d="M192 82q10 8 0 16t0 16t0 16"/><path d="M202 78q10 10 0 20t0 20t0 20"/></g>
<g fill="#3f6fd8"><circle cx="196" cy="88" r="1.6"/><circle cx="206" cy="100" r="1.6"/><circle cx="197" cy="113" r="1.6"/><circle cx="206" cy="124" r="1.6"/><circle cx="90" cy="120" r="1.6"/><circle cx="120" cy="170" r="1.6"/><circle cx="230" cy="70" r="1.6"/><circle cx="255" cy="130" r="1.6"/></g>
<g fill="#d98a1e" fill-opacity=".35" stroke="#d98a1e" stroke-width="2"><rect x="234" y="88" width="46" height="22" rx="11"/><rect x="66" y="150" width="46" height="22" rx="11"/></g>
<g fill="none" stroke="#d98a1e"><path d="M240 99q4-8 8 0t8 0t8 0t8 0"/><path d="M72 161q4-8 8 0t8 0t8 0t8 0"/></g>
<g fill="none" stroke="#c94f4f" stroke-width="2.2"><path d="M220 150q16-10 32 0"/><path d="M222 158q14-9 28 0"/><path d="M225 166q11-7 22 0"/></g>
<circle cx="96" cy="70" r="11" fill="#9c6b8f" fill-opacity=".35" stroke="#9c6b8f" stroke-width="2"/>
${lab(150, 160, 'nucleus', 'middle')}${lab(160, 92, 'nucleolus', 'middle')}${lab(214, 60, 'rough ER', 'middle', '#3f6fd8')}
${lab(257, 124, 'mitochondrion', 'middle')}${lab(236, 186, 'Golgi apparatus', 'middle')}${lab(96, 52, 'lysosome', 'middle')}
${lab(89, 190, 'mitochondrion', 'middle')}${lab(24, 28, 'plasma membrane', 'start', '#5b8c5a')}${lead(60, 30, 66, 44)}
${lab(300, 210, 'dots: ribosomes', 'end', '#3f6fd8')}</svg>` },

'skeleton': { cap: T('The adult skeleton (simplified front view). Axial skeleton: skull, vertebral column, ribs, sternum. Appendicular: limbs and their girdles.'), svg: `
<svg viewBox="0 0 330 420" role="img" aria-label="Human skeleton, front view">
<g stroke="${BONE2}" stroke-linecap="round" fill="none">
<path d="M165 72V236" stroke-width="7" stroke-dasharray="5 2"/>
<g stroke-width="4"><path d="M160 104C128 100 118 124 128 142"/><path d="M160 114C126 112 116 138 128 156"/><path d="M160 124C126 124 116 150 130 168"/><path d="M160 134C128 136 120 160 134 178"/><path d="M160 144C132 148 126 168 138 184"/>
<path d="M170 104C202 100 212 124 202 142"/><path d="M170 114C204 112 214 138 202 156"/><path d="M170 124C204 124 214 150 200 168"/><path d="M170 134C202 136 210 160 196 178"/><path d="M170 144C198 148 204 168 192 184"/></g>
<g stroke-width="6"><path d="M163 96L122 92"/><path d="M167 96L208 92"/>
<path d="M120 96L106 178"/><path d="M210 96L224 178"/>
<path d="M104 182L94 250"/><path d="M110 184L102 252"/><path d="M226 182L236 250"/><path d="M220 184L228 252"/>
<path d="M146 262L140 344"/><path d="M184 262L190 344"/>
<path d="M140 356L142 410"/><path d="M150 358L152 410"/><path d="M190 356L188 410"/><path d="M180 358L178 410"/></g>
<g stroke-width="3"><path d="M96 256l-6 18M100 257l-2 20M104 257l2 19M108 256l5 16"/><path d="M234 256l6 18M230 257l2 20M226 257l-2 19M222 256l-5 16"/>
<path d="M142 412l-12 4M152 412l4 4M188 412l12 4M178 412l-4 4"/></g></g>
<rect x="159" y="100" width="12" height="50" rx="4" fill="${BONE}" stroke="${BONE2}"/>
<path d="M132 226Q122 252 146 266L165 254L184 266Q208 252 198 226Q165 240 132 226Z" fill="${BONE}" stroke="${BONE2}" stroke-width="2"/>
<ellipse cx="165" cy="40" rx="26" ry="30" fill="${BONE}" stroke="${BONE2}" stroke-width="2"/>
<path d="M146 58Q165 82 184 58" fill="none" stroke="${BONE2}" stroke-width="4" stroke-linecap="round"/>
<circle cx="140" cy="350" r="6" fill="${BONE}" stroke="${BONE2}"/><circle cx="190" cy="350" r="6" fill="${BONE}" stroke="${BONE2}"/>
${lab(196, 26, 'skull (cranium)')}${lab(196, 72, 'mandible')}${lead(192, 70, 182, 66)}
${lab(244, 90, 'clavicle')}${lead(242, 88, 210, 92)}${lab(244, 120, 'humerus')}${lead(242, 118, 218, 136)}
${lab(250, 210, 'radius & ulna')}${lead(248, 208, 232, 220)}${lab(244, 272, 'hand bones')}
${lab(18, 112, 'sternum')}${lead(60, 110, 158, 118)}${lab(18, 160, 'ribs (12 pairs)')}${lead(88, 158, 126, 160)}
${lab(18, 206, 'vertebral column')}${lead(110, 204, 160, 206)}${lab(18, 250, 'pelvis')}${lead(52, 248, 132, 244)}
${lab(18, 300, 'femur')}${lead(50, 298, 142, 300)}${lab(18, 352, 'patella')}${lead(58, 350, 132, 350)}
${lab(18, 390, 'tibia & fibula')}${lead(96, 388, 138, 384)}</svg>` },

'longbone': { cap: T('Section of a long bone (here a femur). Length growth happens at the growth plates until they close after puberty.'), svg: `
<svg viewBox="0 0 372 320" role="img" aria-label="Long bone section">
<path d="M120 24Q165 0 210 24Q226 60 196 88V232Q226 260 210 296Q165 320 120 296Q104 260 134 232V88Q104 60 120 24Z" fill="${BONE}" stroke="${BONE2}" stroke-width="3"/>
<path d="M122 22Q165 0 208 22" fill="none" stroke="#7fb6e0" stroke-width="7"/><path d="M122 298Q165 320 208 298" fill="none" stroke="#7fb6e0" stroke-width="7"/>
<rect x="146" y="94" width="38" height="132" rx="8" fill="#f0d36a" fill-opacity=".8"/>
<g fill="${BONE2}" fill-opacity=".55">${[...Array(28)].map((_, i) => `<circle cx="${128 + (i % 7) * 12}" cy="${34 + Math.floor(i / 7) * 12}" r="3"/>`).join('')}${[...Array(28)].map((_, i) => `<circle cx="${128 + (i % 7) * 12}" cy="${246 + Math.floor(i / 7) * 12}" r="3"/>`).join('')}</g>
<path d="M128 84H202M128 238H202" stroke="#7a55c0" stroke-width="2" stroke-dasharray="5 3"/>
${lab(222, 20, 'articular cartilage')}${lead(220, 18, 200, 20)}
${lab2(222, 54, 'epiphysis: spongy bone,\nred marrow')}${lead(220, 58, 196, 50)}
${lab(222, 88, 'growth plate')}${lead(220, 86, 202, 84)}
${lab(222, 130, 'diaphysis: compact bone')}${lead(220, 128, 194, 130)}
${lab2(222, 166, 'medullary cavity:\nyellow marrow (fat)')}${lead(220, 170, 182, 170)}
${lab(108, 160, 'periosteum', 'end')}${lead(110, 158, 134, 160)}</svg>` },

'sarcomere': { cap: T('A sarcomere, the contractile unit of striated muscle. Contraction slides thin (actin) filaments past thick (myosin) ones: the I band and H zone shrink, the A band keeps its length.'), svg: `
<svg viewBox="0 0 340 230" role="img" aria-label="Sarcomere relaxed and contracted">
<g stroke-linecap="round">
<path d="M20 18V84M320 18V84" stroke="currentColor" stroke-width="5"/>
<g stroke="${BLUE}" stroke-width="3"><path d="M20 30H140M20 51H140M20 72H140M320 30H200M320 51H200M320 72H200"/></g>
<g stroke="${MUS}" stroke-width="7"><path d="M100 40H240M100 62H240"/></g>
<path d="M170 22V80" stroke="currentColor" stroke-dasharray="3 3"/>
<path d="M60 136V202M280 136V202" stroke="currentColor" stroke-width="5"/>
<g stroke="${BLUE}" stroke-width="3"><path d="M60 148H166M60 169H166M60 190H166M280 148H174M280 169H174M280 190H174"/></g>
<g stroke="${MUS}" stroke-width="7"><path d="M100 158H240M100 180H240"/></g></g>
${lab(20, 12, 'Z line', 'middle')}${lab(170, 98, 'M line', 'middle')}
<path d="M100 104H240" stroke="currentColor"/><path d="M100 100V108M240 100V108" stroke="currentColor"/>${lab(170, 118, 'A band (myosin length)', 'middle')}
<path d="M20 92H100" stroke="${BLUE}"/>${lab(60, 106, 'I band', 'middle', BLUE)}<path d="M140 90H200" stroke="${MUS}"/>${lab(170, 86, 'H zone', 'middle', MUS)}
${lab(330, 54, 'relaxed', 'end')}${lab(330, 172, 'contracted', 'end')}
${lab(60, 224, 'blue: actin (thin)', 'start', BLUE)}${lab(200, 224, 'red: myosin (thick)', 'start', MUS)}</svg>` },

'muscles': { cap: T('Some major skeletal muscles (front view, simplified). Muscles only pull, so they work in antagonist pairs.'), svg: `
<svg viewBox="0 0 362 400" role="img" aria-label="Major skeletal muscles, front view">
${body(165, 10, 1.45)}
<g fill="${MUS}" fill-opacity=".75" stroke="${MUS}">
<ellipse cx="121" cy="80" rx="14" ry="11"/><ellipse cx="209" cy="80" rx="14" ry="11"/>
<path d="M163 76Q140 74 128 88Q138 112 163 108Z"/><path d="M167 76Q190 74 202 88Q192 112 167 108Z"/>
<ellipse cx="111" cy="112" rx="8" ry="22" transform="rotate(12 111 112)"/><ellipse cx="219" cy="112" rx="8" ry="22" transform="rotate(-12 219 112)"/>
<rect x="152" y="114" width="26" height="68" rx="8"/>
<ellipse cx="137" cy="234" rx="15" ry="44" transform="rotate(3 137 234)"/><ellipse cx="193" cy="234" rx="15" ry="44" transform="rotate(-3 193 234)"/>
<ellipse cx="132" cy="316" rx="7" ry="30"/><ellipse cx="198" cy="316" rx="7" ry="30"/>
<path d="M156 48L150 64M174 48L180 64" stroke-width="4"/></g>
<g stroke="#fff" stroke-opacity=".6"><path d="M152 136H178M152 158H178M165 114V182"/></g>
${lab(22, 50, 'sternocleidomastoid')}${lead(110, 52, 152, 56)}${lab(22, 80, 'deltoid')}${lead(58, 78, 106, 80)}
${lab(22, 112, 'biceps brachii')}${lead(90, 110, 104, 112)}${lab(250, 96, 'pectoralis major')}${lead(248, 94, 194, 94)}
${lab(250, 150, 'rectus abdominis')}${lead(248, 148, 178, 150)}${lab(250, 236, 'quadriceps femoris')}${lead(248, 234, 208, 234)}
${lab(250, 316, 'tibialis anterior')}${lead(248, 314, 205, 316)}</svg>` },

'heart': { cap: T('The heart in four chambers (as if facing the patient: their right side is on your left). Blue: deoxygenated blood; red: oxygenated. Black bars: the four valves (tricuspid and mitral between atria and ventricles; pulmonary and aortic at the exits).'), svg: `
<svg viewBox="0 0 360 290" role="img" aria-label="Four chambers of the heart">
<defs>${arrowDef('hb', BLUE)}${arrowDef('hr', RED)}</defs>
<rect x="85" y="80" width="84" height="66" rx="18" fill="${BLUE}" fill-opacity=".22" stroke="${BLUE}" stroke-width="3"/>
<rect x="191" y="80" width="84" height="66" rx="18" fill="${RED}" fill-opacity=".2" stroke="${RED}" stroke-width="3"/>
<path d="M85 156H169V224Q145 260 107 232Q85 210 85 180Z" fill="${BLUE}" fill-opacity=".22" stroke="${BLUE}" stroke-width="3"/>
<path d="M191 156H277V190Q277 246 229 260Q201 260 191 240Z" fill="${RED}" fill-opacity=".2" stroke="${RED}" stroke-width="9"/>
<path d="M105 151H149M211 151H255" stroke="currentColor" stroke-width="4" stroke-dasharray="10 6"/>
<path d="M127 40V74" stroke="${BLUE}" stroke-width="6" marker-end="url(#hb)"/>
<path d="M85 186H52V30" stroke="${BLUE}" stroke-width="6" fill="none" marker-end="url(#hb)"/>
<path d="M233 40V74" stroke="${RED}" stroke-width="6" marker-end="url(#hr)"/>
<path d="M277 180H308V30" stroke="${RED}" stroke-width="6" fill="none" marker-end="url(#hr)"/>
<path d="M72 186h13M277 180h13" stroke="currentColor" stroke-width="4"/>
${lab2(127, 112, 'right atrium', 'middle')}${lab2(233, 112, 'left atrium', 'middle')}
${lab2(127, 198, 'right\nventricle', 'middle')}${lab2(235, 206, 'left\nventricle', 'middle')}
${lab(127, 170, 'tricuspid', 'middle')}${lab(233, 170, 'mitral', 'middle')}
${lab2(127, 20, 'venae cavae\n(from body)', 'middle')}${lab2(233, 20, 'pulmonary veins\n(from lungs)', 'middle')}
<text x="38" y="190" font-size="11" fill="currentColor" transform="rotate(-90 38 190)">${T('pulmonary artery → lungs')}</text>
<text x="326" y="64" font-size="11" fill="currentColor" transform="rotate(90 326 64)">${T('aorta → body')}</text>
${lab(180, 284, 'thick wall of the left ventricle', 'middle')}</svg>` },

'circulation': { cap: T('Double circulation: the right heart pumps blood through the lungs, the left heart pumps it through the body.'), svg: `
<svg viewBox="0 0 330 270" role="img" aria-label="Pulmonary and systemic circulation">
<defs>${arrowDef('cb', BLUE)}${arrowDef('cr', RED)}</defs>
<rect x="115" y="10" width="100" height="42" rx="10" fill="#3a8fd6" fill-opacity=".15" stroke="#3a8fd6" stroke-width="2"/>
<rect x="115" y="218" width="100" height="42" rx="10" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".4" stroke-width="2"/>
<rect x="104" y="100" width="56" height="30" rx="7" fill="${BLUE}" fill-opacity=".22" stroke="${BLUE}" stroke-width="2"/>
<rect x="104" y="136" width="56" height="34" rx="7" fill="${BLUE}" fill-opacity=".22" stroke="${BLUE}" stroke-width="2"/>
<rect x="170" y="100" width="56" height="30" rx="7" fill="${RED}" fill-opacity=".2" stroke="${RED}" stroke-width="2"/>
<rect x="170" y="136" width="56" height="34" rx="7" fill="${RED}" fill-opacity=".2" stroke="${RED}" stroke-width="2"/>
<g fill="none" stroke-width="4">
<path d="M115 239H40V115H100" stroke="${BLUE}" marker-end="url(#cb)"/>
<path d="M104 153H70V31H111" stroke="${BLUE}" marker-end="url(#cb)"/>
<path d="M215 31H262V115H230" stroke="${RED}" marker-end="url(#cr)"/>
<path d="M226 153H292V239H219" stroke="${RED}" marker-end="url(#cr)"/></g>
${lab(165, 35, 'lungs: blood takes up O₂', 'middle')}${lab(165, 243, 'body: tissues use O₂', 'middle')}
${lab(132, 119, 'RA', 'middle')}${lab(132, 157, 'RV', 'middle')}${lab(198, 119, 'LA', 'middle')}${lab(198, 157, 'LV', 'middle')}
${lab2(74, 70, 'pulmonary\nartery')}${lab2(258, 70, 'pulmonary\nveins', 'end')}
${lab2(44, 200, 'venae\ncavae')}${lab(288, 200, 'aorta', 'end')}</svg>` },

'ecg': { cap: T('One heartbeat on an electrocardiogram (lead II): P = atrial depolarization, QRS = ventricular depolarization, T = ventricular repolarization.'), svg: `
<svg viewBox="0 0 330 150" role="img" aria-label="ECG trace">
<path d="M10 100H70Q80 82 90 100H112L118 108L130 24L142 118L148 100H182Q200 66 218 100H320" fill="none" stroke="${RED}" stroke-width="2.5"/>
${lab(80, 76, 'P', 'middle')}${lab(130, 18, 'R', 'middle')}${lab(117, 124, 'Q', 'middle')}${lab(144, 134, 'S', 'middle')}${lab(200, 60, 'T', 'middle')}
<path d="M112 140H148" stroke="currentColor"/>${lab(130, 148, 'QRS', 'middle')}</svg>` },

'lungs': { cap: T('The airways branch about 23 times, from the trachea to hundreds of millions of alveoli, where O₂ and CO₂ cross a barrier under a micrometre thick.'), svg: `
<svg viewBox="0 0 360 280" role="img" aria-label="Lungs and an alveolus">
<path d="M130 20V80" stroke="currentColor" stroke-opacity=".5" stroke-width="12" stroke-linecap="round"/>
<path d="M130 80L94 112M130 80L166 112" stroke="currentColor" stroke-opacity=".5" stroke-width="8" stroke-linecap="round"/>
<path d="M94 112L76 140M94 112L100 150M166 112L184 140M166 112L160 150" stroke="currentColor" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"/>
<path d="M112 70Q60 70 34 150Q22 220 50 236Q92 244 116 226Q124 160 112 70Z" fill="#3a8fd6" fill-opacity=".16" stroke="#3a8fd6" stroke-width="2.5"/>
<path d="M148 70Q200 70 226 150Q238 220 210 236Q176 244 154 226Q160 210 172 200Q150 190 150 160Q156 110 148 70Z" fill="#3a8fd6" fill-opacity=".16" stroke="#3a8fd6" stroke-width="2.5"/>
<path d="M40 140Q80 150 112 128M44 186Q84 176 116 190" fill="none" stroke="#3a8fd6" stroke-width="1.5"/>
<path d="M156 120Q196 150 220 190" fill="none" stroke="#3a8fd6" stroke-width="1.5"/>
<path d="M20 252Q130 214 240 252" fill="none" stroke="${MUS}" stroke-width="4"/>
<circle cx="300" cy="150" r="40" fill="#3a8fd6" fill-opacity=".12" stroke="#3a8fd6" stroke-width="2"/>
<path d="M254 196Q300 214 346 196" fill="none" stroke="${RED}" stroke-width="7" stroke-opacity=".6"/>
<defs>${arrowDef('lo', RED)}${arrowDef('lc', BLUE)}</defs>
<path d="M292 150V190" stroke="${RED}" stroke-width="2" marker-end="url(#lo)"/><path d="M312 192V152" stroke="${BLUE}" stroke-width="2" marker-end="url(#lc)"/>
${lab(130, 14, 'trachea', 'middle')}${lab(176, 92, 'bronchi')}${lab(30, 64, 'right lung:', 'start')}${lab(30, 76, '3 lobes')}
${lab(232, 64, 'left lung:', 'end')}${lab(232, 76, '2 lobes', 'end')}${lab(130, 268, 'diaphragm', 'middle', MUS)}
${lab(300, 104, 'one alveolus', 'middle')}${lab(282, 170, 'O₂', 'end', RED)}${lab(318, 170, 'CO₂', 'start', BLUE)}${lab(300, 226, 'capillary', 'middle', RED)}</svg>` },

'digestive': { cap: T('The digestive tract (mouth to anus) and its accessory organs: liver, gallbladder and pancreas.'), svg: `
<svg viewBox="0 0 330 360" role="img" aria-label="Digestive system">
${body(165, 4, 1.3, 'currentColor', .05)}
<path d="M165 30V112Q170 120 178 122" fill="none" stroke="${MUS2}" stroke-width="6" stroke-linecap="round"/>
<path d="M90 104Q130 92 176 104Q178 132 150 140Q112 146 90 130Z" fill="#8a4b3c" fill-opacity=".55" stroke="#8a4b3c" stroke-width="2"/>
<ellipse cx="136" cy="146" rx="8" ry="6" fill="#5b8c5a" stroke="#3f6b3e"/>
<path d="M178 118Q212 106 226 128Q232 160 206 168Q186 172 176 158Q190 150 186 134Z" fill="#d98a1e" fill-opacity=".5" stroke="#d98a1e" stroke-width="2"/>
<path d="M152 172Q186 166 214 176" stroke="#c9a227" stroke-width="9" stroke-linecap="round" fill="none"/>
<path d="M118 270V196H214V272" fill="none" stroke="#a5703a" stroke-width="12" stroke-linejoin="round"/>
<path d="M214 272Q210 292 180 296Q168 300 166 318" fill="none" stroke="#a5703a" stroke-width="10" stroke-linecap="round"/>
<path d="M136 214q14 8 28 0t28 0M136 230q14 8 28 0t28 0M136 246q14 8 28 0t28 0M136 262q14 8 28 0t28 0" fill="none" stroke="${MUS2}" stroke-width="6" stroke-linecap="round"/>
${lab(200, 60, 'oesophagus')}${lead(198, 58, 168, 64)}
${lab(20, 96, 'liver')}${lead(46, 94, 96, 110)}${lab(20, 150, 'gallbladder')}${lead(80, 148, 128, 146)}
${lab(246, 130, 'stomach')}${lead(244, 128, 228, 134)}${lab(246, 176, 'pancreas')}${lead(244, 174, 216, 176)}
${lab(246, 232, 'small intestine')}${lead(244, 230, 194, 232)}${lab(20, 230, 'large intestine')}${lead(96, 228, 114, 232)}
${lab(198, 330, 'rectum')}${lead(196, 328, 168, 316)}</svg>` },

'nephron': { cap: T('A nephron, the filtering unit of the kidney (about a million per kidney). It filters plasma, then takes back what the body needs.'), svg: `
<svg viewBox="0 0 330 320" role="img" aria-label="Nephron">
<path d="M28 54A30 30 0 1 0 88 54" fill="#d98a1e" fill-opacity=".12" stroke="#b89b16" stroke-width="3"/>
<g fill="${RED}" fill-opacity=".6"><circle cx="52" cy="62" r="8"/><circle cx="64" cy="58" r="8"/><circle cx="58" cy="70" r="8"/><circle cx="68" cy="70" r="7"/></g>
<path d="M40 20Q48 40 52 56M76 20Q70 40 64 56" stroke="${RED}" stroke-width="3" fill="none"/>
<path d="M88 54q10-14 20 0t20 0t20 0t12 30" fill="none" stroke="#b89b16" stroke-width="5" stroke-linecap="round"/>
<path d="M160 84V262Q172 280 184 262V110" fill="none" stroke="#b89b16" stroke-width="5" stroke-linecap="round"/>
<path d="M184 110q8-24 18-10t18-10t14 4" fill="none" stroke="#b89b16" stroke-width="5" stroke-linecap="round"/>
<path d="M234 94H250V300" fill="none" stroke="#7a55c0" stroke-width="6" stroke-linecap="round"/>
${lab(10, 14, 'afferent / efferent arterioles')}${lab2(10, 108, 'glomerulus in\nBowman’s capsule:\nfiltration (~180 L/day)')}
${lab2(104, 30, 'proximal tubule: reabsorbs glucose,\namino acids, ~2/3 of water and Na⁺')}
${lab2(150, 200, 'loop of\nHenle:\nbuilds the salt\ngradient', 'end')}
${lab(190, 70, 'distal tubule')}${lab2(258, 160, 'collecting\nduct: ADH\nadds water\nchannels')}
${lab(250, 314, '→ urine', 'middle')}</svg>` },

'neuron': { cap: T('A motor neuron. Signals enter through the dendrites and leave along the axon; myelin lets the signal jump from node to node.'), svg: `
<svg viewBox="0 0 340 150" role="img" aria-label="Neuron">
<g stroke="#7a55c0" stroke-width="3" fill="none" stroke-linecap="round">
<path d="M50 70L18 44M22 50L8 52M50 70L14 82M20 80L10 96M52 64L36 22M40 32L50 14M54 80L38 120M42 110L28 120"/>
<path d="M78 72H312"/><path d="M312 72L330 56M312 72L332 74M312 72L326 92"/></g>
<circle cx="56" cy="72" r="20" fill="#7a55c0" fill-opacity=".25" stroke="#7a55c0" stroke-width="3"/><circle cx="56" cy="72" r="7" fill="#7a55c0"/>
<g fill="#e8e0c8" stroke="#b8a46a" stroke-width="1.5">${[100, 152, 204, 256].map(x => `<rect x="${x}" y="62" width="44" height="20" rx="10"/>`).join('')}</g>
<g fill="#7a55c0"><circle cx="330" cy="56" r="4"/><circle cx="332" cy="74" r="4"/><circle cx="326" cy="92" r="4"/></g>
${lab(16, 140, 'dendrites')}${lab(56, 108, 'cell body', 'middle')}${lab(122, 52, 'myelin sheath', 'middle')}
${lab(148, 104, 'node of Ranvier', 'middle')}${lead(148, 94, 148, 76)}${lab(300, 120, 'axon terminals', 'middle')}${lab(220, 52, 'axon', 'middle')}</svg>` },

'ap': { cap: T('An action potential: voltage-gated Na⁺ channels open (depolarization), then K⁺ channels (repolarization). About 1–2 ms in total.'), svg: `
<svg viewBox="0 0 330 210" role="img" aria-label="Action potential">
<path d="M50 20V190H320" stroke="currentColor" stroke-opacity=".5"/>
<path d="M50 150H320" stroke="currentColor" stroke-dasharray="2 4" stroke-opacity=".5"/>
<path d="M50 130H320" stroke="${MUS}" stroke-dasharray="5 4" stroke-opacity=".7"/>
<path d="M50 150H96Q104 150 110 130L122 26Q126 18 130 30L150 160Q156 170 170 160Q186 150 320 150" fill="none" stroke="#7a55c0" stroke-width="3"/>
${lab(46, 154, '−70', 'end')}${lab(46, 134, '−55', 'end', MUS)}${lab(46, 30, '+30', 'end')}${lab(14, 100, 'mV', 'middle')}
${lab(222, 144, 'resting potential')}${lab(250, 124, 'threshold', 'start', MUS)}
${lab(126, 18, 'peak', 'middle')}${lab(100, 80, 'Na⁺ in', 'end', '#7a55c0')}${lab(146, 80, 'K⁺ out', 'start', '#7a55c0')}
${lab(178, 180, 'hyperpolarization', 'middle')}${lab(320, 204, 'time (ms)', 'end')}</svg>` }
});
LEARN.addFigs(build());
/* French versions of the same drawings, registered as name@fr */
T = t => (LEARN.figFR && LEARN.figFR[t]) || t;
const fr = build(); for (const k in fr) LEARN.addFigs({ [k + '@fr']: fr[k] });
})();