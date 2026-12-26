/* Electronics — Module 3: Semiconductors — diodes, bipolar transistors, MOSFETs. */
'use strict';
(() => {
const r = String.raw;
const C = '#0e8f9a', O = '#e0672a', B = '#3f6fd8', R = '#d6334f';
const t = (x, y, s, a = 'start', c = 'currentColor', fs = 12) => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${a}" fill="${c}">${s}</text>`;
const arr = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const gnd = (x, y) => `<path d="M${x} ${y}v8M${x - 12} ${y + 8}h24M${x - 7} ${y + 13}h14M${x - 3} ${y + 18}h6" stroke="currentColor" stroke-width="2"/>`;

LEARN.addFigs({
'e-bands': { cap: 'Energy bands. In a metal the bands overlap; in a semiconductor a small gap (1.12 eV for silicon) can be crossed by thermal energy or light; in an insulator the gap is too wide.', svg: `
<svg viewBox="0 0 330 220" role="img" aria-label="Band diagrams of a metal, a semiconductor and an insulator">
${[[20, 'metal', 0], [125, 'semiconductor', 36], [230, 'insulator', 100]].map(([x, n, g]) => `
<rect x="${x}" y="${30}" width="80" height="${60 - (g > 60 ? 0 : 0)}" fill="${C}" fill-opacity=".15" stroke="${C}"/>
<rect x="${x}" y="${g === 0 ? 70 : 90 + g / 2.5}" width="80" height="60" fill="${B}" fill-opacity=".45" stroke="${B}"/>
${t(x + 40, 210, n, 'middle')}`).join('')}
${t(60, 22, 'conduction band', 'middle', C, 10)}${t(60, 196, 'valence band', 'middle', B, 10)}
<path d="M165 90V104" stroke="${O}" stroke-width="2"/>${t(172, 102, 'E_g', 'start', O, 11)}
<path d="M270 90V130" stroke="${O}" stroke-width="2"/>${t(277, 114, 'E_g', 'start', O, 11)}</svg>` },

'e-doping': { cap: 'Doping silicon. A phosphorus atom (5 outer electrons) gives a free electron: n-type. A boron atom (3) leaves a hole that moves like a positive charge: p-type.', svg: `
<svg viewBox="0 0 340 190" role="img" aria-label="n-type and p-type doping">
${[0, 170].map((ox, k) => [0, 1, 2].map(i => [0, 1, 2].map(j => {
  const cx = ox + 40 + j * 45, cy = 40 + i * 45, center = i === 1 && j === 1;
  return `<circle cx="${cx}" cy="${cy}" r="14" fill="${center ? (k ? O : C) : 'currentColor'}" fill-opacity="${center ? .35 : .08}" stroke="${center ? (k ? O : C) : 'currentColor'}" stroke-opacity="${center ? 1 : .4}"/>` + t(cx, cy + 4, center ? (k ? 'B' : 'P') : 'Si', 'middle', 'currentColor', 10);
}).join('')).join('')).join('')}
<path d="M54 40H71M99 40H116M54 85H71M99 85H116M54 130H71M99 130H116M40 54V71M85 54V71M130 54V71M40 99V116M85 99V116M130 99V116M224 40H241M269 40H286M224 85H241M269 85H286M224 130H241M269 130H286M210 54V71M255 54V71M300 54V71M210 99V116M255 99V116M300 99V116" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<circle cx="104" cy="68" r="5" fill="${B}"/>${t(112, 66, 'free e⁻', 'start', B, 11)}
<circle cx="274" cy="68" r="5" fill="none" stroke="${R}" stroke-width="2"/>${t(282, 66, 'hole', 'start', R, 11)}
${t(85, 180, 'n-type (phosphorus)', 'middle', C)}${t(255, 180, 'p-type (boron)', 'middle', O)}</svg>` },

'e-pn': { cap: 'A p–n junction. Electrons and holes recombine near the boundary, leaving a depletion region of fixed charges whose field opposes further diffusion: the built-in potential, about 0.7 V in silicon.', svg: `
<svg viewBox="0 0 330 190" role="img" aria-label="p-n junction with depletion region"><defs>${arr('pn1', R)}</defs>
<rect x="20" y="40" width="290" height="90" rx="4" fill="none" stroke="currentColor" stroke-opacity=".5"/>
<rect x="135" y="40" width="60" height="90" fill="currentColor" fill-opacity=".08"/>
${[...Array(12)].map((_, i) => `<circle cx="${32 + (i % 4) * 26}" cy="${58 + Math.floor(i / 4) * 26}" r="5" fill="none" stroke="${R}" stroke-width="2"/>`).join('')}
${[...Array(12)].map((_, i) => `<circle cx="${222 + (i % 4) * 26}" cy="${58 + Math.floor(i / 4) * 26}" r="5" fill="${B}"/>`).join('')}
${[0, 1, 2].map(i => t(150, 62 + i * 26, '−', 'middle', 'currentColor', 15) + t(180, 62 + i * 26, '+', 'middle', 'currentColor', 15)).join('')}
<path d="M190 150H140" stroke="${R}" stroke-width="2.5" marker-end="url(#pn1)"/>${t(165, 168, 'built-in field', 'middle', R, 11)}
${t(75, 30, 'p side: holes', 'middle', R)}${t(255, 30, 'n side: free electrons', 'middle', B)}${t(165, 30, 'depletion', 'middle')}${t(165, 184, 'fixed ions: acceptors (−) | donors (+)', 'middle', 'currentColor', 10)}</svg>` },

'e-bjt': { cap: r`Currents in an NPN transistor in its active region: $I_C=\beta I_B$ and $I_E=I_C+I_B$. The base–emitter junction is forward biased (≈ 0.7 V).`, svg: `
<svg viewBox="0 0 330 200" role="img" aria-label="NPN transistor currents"><defs>${arr('bj1', O)}</defs>
<circle cx="160" cy="100" r="40" fill="none" stroke="currentColor" stroke-width="1.6"/>
<path d="M145 76V124" stroke="currentColor" stroke-width="4"/><path d="M90 100H145" stroke="currentColor" stroke-width="2"/>
<path d="M145 88L172 66V20M145 112L172 134V180" stroke="currentColor" stroke-width="2" fill="none"/><path d="M164 132l8 2-3-8" fill="currentColor"/>
<path d="M60 100H84" stroke="${O}" stroke-width="2.5" marker-end="url(#bj1)"/><path d="M190 22V54" stroke="${O}" stroke-width="2.5" marker-end="url(#bj1)"/><path d="M190 146V178" stroke="${O}" stroke-width="2.5" marker-end="url(#bj1)"/>
${t(56, 120, 'I_B (small)', 'start', O)}${t(198, 40, 'I_C = β I_B', 'start', O)}${t(198, 166, 'I_E = I_C + I_B', 'start', O)}
${t(120, 94, 'B', 'end')}${t(178, 18, 'collector')}${t(178, 196, 'emitter')}</svg>` },

'e-mosfet': { cap: 'An n-channel MOSFET in cross-section. A positive gate voltage above the threshold attracts electrons under the oxide, forming a conducting channel between source and drain.', svg: `
<svg viewBox="0 0 330 200" role="img" aria-label="n-channel MOSFET cross-section">
<rect x="20" y="80" width="290" height="100" fill="${R}" fill-opacity=".1" stroke="currentColor" stroke-opacity=".4"/>
<path d="M40 80H110V120Q110 128 100 128H50Q40 128 40 120Z" fill="${B}" fill-opacity=".35" stroke="${B}"/><path d="M220 80H290V120Q290 128 280 128H230Q220 128 220 120Z" fill="${B}" fill-opacity=".35" stroke="${B}"/>
<rect x="105" y="66" width="120" height="14" fill="#c9a227" fill-opacity=".45" stroke="#b8942a"/>
<rect x="105" y="44" width="120" height="22" fill="currentColor" fill-opacity=".35" stroke="currentColor"/>
<rect x="110" y="80" width="110" height="7" fill="${B}" fill-opacity=".75"/>
<path d="M75 80V20M255 80V20M165 44V20" stroke="currentColor" stroke-width="2"/>
${t(75, 14, 'source', 'middle')}${t(165, 14, 'gate', 'middle')}${t(255, 14, 'drain', 'middle')}
${t(75, 108, 'n⁺', 'middle', B, 13)}${t(255, 108, 'n⁺', 'middle', B, 13)}${t(232, 76, 'oxide', 'start', '#b8942a', 10)}
${t(165, 104, 'channel (electrons)', 'middle', B, 11)}${t(165, 166, 'p-type silicon substrate', 'middle', R, 11)}</svg>` },

'e-cmos': { cap: 'The CMOS inverter: a PMOS on top, an NMOS below, gates tied together. Input high: the NMOS conducts, output low. Input low: the PMOS conducts, output high. Only one is on at a time.', svg: `
<svg viewBox="0 0 330 240" role="img" aria-label="CMOS inverter">
<path d="M160 20V60M160 100V140M160 180V200M160 120H240M60 120H110M110 80V160" stroke="currentColor" stroke-width="2" fill="none"/>
<path d="M110 80H124M110 160H124" stroke="currentColor" stroke-width="2"/>
<path d="M130 60V100M130 140V180" stroke="currentColor" stroke-width="3"/>
<path d="M130 66H160V60M130 94H160V100M130 146H160V140M130 174H160V180" stroke="currentColor" stroke-width="2" fill="none"/>
<circle cx="127" cy="80" r="4" fill="var(--paper)" stroke="currentColor" stroke-width="2"/>
${gnd(160, 200)}<circle cx="60" cy="120" r="4" fill="currentColor"/><circle cx="240" cy="120" r="4" fill="currentColor"/><circle cx="160" cy="120" r="3" fill="currentColor"/>
${t(170, 18, 'V_DD')}${t(176, 84, 'PMOS', 'start', O)}${t(176, 164, 'NMOS', 'start', B)}${t(52, 112, 'in', 'end')}${t(248, 124, 'out')}
${t(250, 160, 'in 0 → out 1', 'middle', C, 11)}${t(250, 176, 'in 1 → out 0', 'middle', C, 11)}</svg>` }
});

LEARN.addPack({
  id: 'electronics-3', subject: 'electronics', module: 3, title: 'Semiconductors: diodes, BJTs, MOSFETs', level: 'L1–L2',
  lessons: [
  { id: 'e3-01', title: 'What makes a semiconductor', body: r`
In a solid, electrons occupy **energy bands**. The last full band is the **valence band**, the next one the **conduction band**; between them lies the **band gap** $E_g$.

[[fig:e-bands]]

- **Metals**: the bands overlap, plenty of free electrons, high conductivity.
- **Insulators**: a wide gap (diamond about 5.5 eV), almost no free carriers.
- **Semiconductors**: a modest gap (silicon 1.12 eV, GaAs 1.42 eV, germanium 0.66 eV). Heat or light can lift a few electrons into the conduction band.

Each electron promoted leaves a **hole** in the valence band, which behaves like a mobile positive charge. Both carry current.

In pure (intrinsic) silicon at room temperature, only about $10^{10}$ electrons per cm³ are free, against $5\times10^{22}$ atoms per cm³: a poor conductor. Unlike metals, semiconductors conduct **better when hotter**, because more carriers are excited.

**Key idea:** a small gap gives a controllable number of carriers.`,
    qs: [
      { q: 'The band gap of silicon at room temperature is about…', c: ['1.12 eV', '0.026 eV', '5.5 eV', '0 eV'],
        a: 0, why: '0.026 eV is the thermal energy kT; 5.5 eV is diamond; 0 eV would be a metal.' },
      { q: 'A hole is…', c: ['a missing electron in the valence band, acting as a positive carrier', 'a positron', 'a defect in the crystal lattice', 'an empty atom'],
        a: 0, why: 'Neighbouring electrons fill it one after another, so the vacancy moves like a positive charge.' },
      { q: 'When temperature rises, an intrinsic semiconductor’s conductivity…', c: ['increases', 'decreases', 'stays the same', 'drops to zero'],
        a: 0, why: 'More electrons cross the gap. Metals do the opposite: more scattering, lower conductivity.' }
    ] },

  { id: 'e3-02', title: 'Doping: n-type and p-type', body: r`
Adding tiny amounts of impurities (**doping**, often 1 atom in a million or less) changes silicon's conductivity by orders of magnitude.

[[fig:e-doping]]

- **n-type**: group-V atoms (phosphorus, arsenic) have one more outer electron than silicon. It is easily freed: these atoms are **donors**. Electrons become the **majority carriers**.
- **p-type**: group-III atoms (boron) have one fewer. They grab an electron from the lattice and leave a hole: they are **acceptors**. Holes become the majority carriers.

The doped material stays electrically **neutral** overall: each free carrier is balanced by a fixed ionized dopant.

The product of electron and hole densities stays fixed at a given temperature ($np=n_i^2$): adding electrons removes holes. The scarce kind are the **minority carriers**, which matter in junctions and transistors.

**Key idea:** dopants decide who carries the current.`,
    qs: [
      { q: 'Silicon doped with phosphorus is…', c: ['n-type: extra free electrons', 'p-type: extra holes', 'an insulator', 'intrinsic'],
        a: 0, why: 'Phosphorus (group V) donates its fifth electron.' },
      { q: 'In p-type silicon, the majority carriers are…', c: ['holes', 'electrons', 'boron ions', 'phosphorus ions'],
        a: 0, why: 'Acceptors (like boron) create holes; the ions themselves are fixed in the lattice.' },
      { q: 'Overall, a piece of n-type silicon is electrically…', c: ['neutral', 'negatively charged', 'positively charged', 'charged depending on temperature'],
        a: 0, why: 'Each free electron is balanced by a positive donor ion left behind.' }
    ] },

  { id: 'e3-03', title: 'The p–n junction', body: r`
Join p-type and n-type silicon. Electrons diffuse into the p side, holes into the n side, and they recombine near the boundary. What remains is a **depletion region**, empty of free carriers, holding fixed charges: negative acceptor ions on the p side, positive donor ions on the n side.

[[fig:e-pn]]

These charges create an electric field and a **built-in potential** (about 0.6–0.8 V in silicon) that stops further diffusion: equilibrium.

- **Forward bias** (+ on p): the external voltage cancels the barrier; carriers cross and current grows exponentially.
- **Reverse bias** (+ on n): the barrier rises, the depletion region **widens**, only a tiny leakage current flows. The depletion region acts like a capacitor whose value depends on voltage (varactor diodes exploit this).

This one structure is the diode, and two of them back to back are the heart of the bipolar transistor. Junctions are also how solar cells, LEDs and photodiodes work.

**Key idea:** the depletion region is a voltage-controlled barrier.`,
    qs: [
      { q: 'Under reverse bias, the depletion region of a p–n junction…', c: ['widens', 'narrows', 'disappears', 'fills with free carriers'],
        a: 0, why: 'The applied voltage adds to the built-in barrier, pushing carriers further away from the junction.' },
      { q: 'The depletion region contains…', c: ['fixed ionized dopants and almost no free carriers', 'many free electrons and holes', 'only free electrons', 'only the metal contacts'],
        a: 0, why: 'Free carriers recombined or were swept out; the dopant ions stay.' },
      { q: 'Forward bias of a silicon p–n junction means…', c: ['p side more positive than n side', 'n side more positive than p side', 'no voltage applied', 'a voltage above breakdown'],
        a: 0, why: 'It lowers the barrier, letting majority carriers cross.' }
    ] },

  { id: 'e3-04', title: 'The diode equation', body: r`
The current through an ideal p–n junction follows the **Shockley equation**:
$$I=I_S\left(e^{V/(nV_T)}-1\right),$$
with the thermal voltage
$$V_T=\frac{kT}{q}\approx26\ \text{mV at }300\ \text{K}.$$

$I_S$ (the saturation current) is tiny, often femtoamperes to nanoamperes; $n$ (ideality factor) is between 1 and 2.

Consequences:

- in reverse, $I\approx-I_S$: almost nothing;
- in forward, the current is **exponential**: with $n=1$, every extra $\ln(10)\,V_T\approx60$ mV multiplies it by **10**. That is why the forward voltage looks almost constant (≈ 0.6–0.7 V) over a huge range of currents;
- the forward voltage **drops about 2 mV per °C** at constant current: diodes make simple thermometers.

The exponential law also makes junctions useful as log and anti-log elements, and explains the transistor's transconductance.

**Key idea:** current is exponential in voltage, ×10 per 60 mV.`,
    qs: [
      { q: 'The thermal voltage kT/q at room temperature is about…', c: ['26 mV', '0.7 V', '1.12 V', '260 mV'],
        a: 0, why: r`$1.38\times10^{-23}\times300/1.6\times10^{-19}\approx0.026$ V.` },
      { q: 'For an ideal diode (n = 1), raising the forward voltage by about 60 mV multiplies the current by…', c: ['10', '2', '60', 'e'],
        a: 0, why: r`$e^{\Delta V/V_T}=10$ when $\Delta V=V_T\ln10\approx60$ mV.` },
      { q: 'At constant current, a silicon diode’s forward voltage as temperature rises…', c: ['decreases by about 2 mV per °C', 'increases by about 2 mV per °C', 'stays exactly constant', 'doubles every 10 °C'],
        a: 0, why: 'The saturation current grows fast with temperature, so less voltage is needed.' }
    ] },

  { id: 'e3-05', title: 'Special diodes: Zener, Schottky, LED, photodiode', body: r`
The same junction, tuned for different jobs:

- **Zener diode**: heavily doped so it breaks down in reverse at a precise voltage (e.g. 5.1 V) without damage. A simple voltage reference.
- **Schottky diode**: a metal–semiconductor junction. Lower forward voltage (0.2–0.4 V) and very fast switching; used in power supplies and RF detectors.
- **LED**: in direct-gap materials (GaAs, GaN, InGaN…) recombining electrons and holes emit photons of energy close to the gap. Wavelength in nm $\approx1240/E_g$ (eV).
- **Photodiode**: run in reverse (or at zero bias), each absorbed photon creates an electron–hole pair swept out by the field: a current proportional to optical power. The **responsivity** is $\mathcal R=\eta\,q\lambda/(hc)\approx\eta\,\lambda[\mu\text{m}]/1.24$ A/W. An InGaAs photodiode at 1550 nm with $\eta=0.8$ gives about 1 A/W.
- **Solar cell**: a large photodiode working in forward voltage, delivering power.

Silicon cannot detect beyond about 1.1 µm (photons below its gap); telecom wavelengths need InGaAs or germanium.

**Key idea:** one junction, many uses: reference, rectifier, light source, light detector.`,
    qs: [
      { q: 'A semiconductor with a 1.42 eV gap (GaAs) emits light near…', c: ['870 nm', '1550 nm', '420 nm', '1240 nm'],
        a: 0, why: r`$1240/1.42\approx873$ nm, near infrared.` },
      { q: 'Responsivity of a photodiode at 1550 nm with 80 % quantum efficiency?', c: ['about 1.0 A/W', 'about 0.1 A/W', 'about 1.55 A/W', 'about 8 A/W'],
        a: 0, why: r`$0.8\times1.55/1.24\approx1.0$ A/W.` },
      { q: 'Why can a silicon photodiode not detect 1550 nm light?', c: ['the photon energy (0.8 eV) is below silicon’s gap (1.12 eV)', 'silicon reflects all infrared light', '1550 nm light is too intense', 'silicon photodiodes only work in forward bias'],
        a: 0, why: 'Photons must exceed the band gap to create electron–hole pairs.' }
    ] },

  { id: 'e3-06', title: 'The bipolar transistor (BJT)', body: r`
An NPN transistor is a thin p-type **base** between an n-type **emitter** and **collector**.

[[fig:e-bjt]]

With the base–emitter junction forward biased (≈ 0.7 V) and the base–collector junction reverse biased, the emitter injects electrons into the base. The base is so thin that almost all of them reach the collector, swept by its field; only a few recombine, forming the small base current.

Result: $I_C=\beta I_B$, with $\beta$ (or $h_{FE}$) typically 50 to 300, and $I_E=I_C+I_B$.

Three regions:

- **cut-off**: no base current, no collector current (switch off);
- **active**: $I_C=\beta I_B$ (amplifier);
- **saturation**: the collector cannot take more current; $V_{CE}$ drops to about 0.2 V (switch fully on).

PNP transistors work the same way with all polarities reversed.

**Key idea:** a small base current controls a β-times larger collector current.`,
    qs: [
      { q: 'β = 100 and I_B = 20 µA. In the active region, I_C is…', c: ['2 mA', '20 µA', '200 mA', '0.2 mA'],
        a: 0, why: r`$100\times20$ µA. The emitter carries 2.02 mA.` },
      { q: 'Why must the base of a BJT be very thin?', c: ['so that injected carriers reach the collector before recombining', 'to reduce the transistor’s size', 'to lower the base–emitter voltage', 'so the base can carry large currents'],
        a: 0, why: 'A thick base would let most carriers recombine there, killing the gain.' },
      { q: 'A BJT used as a fully-on switch operates in…', c: ['saturation', 'the active region', 'cut-off', 'breakdown'],
        a: 0, why: 'In saturation V_CE is low (≈ 0.2 V), so little power is wasted.' }
    ] },

  { id: 'e3-07', title: 'BJT as an amplifier', body: r`
Around its operating point, a BJT converts a small base–emitter voltage change into a collector current change. Its **transconductance** follows from the exponential law:
$$g_m=\frac{\partial I_C}{\partial V_{BE}}=\frac{I_C}{V_T},$$
about 40 mS for each milliampere of collector current.

In the **common-emitter** amplifier, the collector current flows through a resistor $R_C$, so the voltage gain is about
$$A_v\approx-g_mR_C.$$
With $I_C=1$ mA and $R_C=5$ kΩ: $g_m\approx39$ mS and $A_v\approx-190$. The minus sign means the output is inverted.

**Biasing** sets the quiet (DC) operating point, usually with a resistor divider on the base and an emitter resistor that stabilizes it against $\beta$ and temperature variations (at the price of some gain). Coupling capacitors keep the DC bias of each stage separate.

**Key idea:** gain ≈ $g_mR_C$, with $g_m=I_C/V_T$.`,
    qs: [
      { q: 'A BJT biased at I_C = 1 mA has a transconductance of about…', c: ['40 mS', '1 mS', '1 S', '26 mS'],
        a: 0, why: r`$g_m=I_C/V_T=10^{-3}/0.026\approx38$ mS.` },
      { q: 'Common emitter, I_C = 1 mA, R_C = 5 kΩ. Small-signal voltage gain about…', c: ['−190', '+5', '−5', '+1'],
        a: 0, why: r`$-g_mR_C\approx-0.0385\times5000$.` },
      { q: 'Why add a resistor in the emitter of a common-emitter amplifier?', c: ['to stabilize the operating point against β and temperature changes', 'to increase the gain', 'to make the output non-inverting', 'to remove the need for biasing'],
        a: 0, why: 'Negative feedback: it trades some gain for predictability.' }
    ] },

  { id: 'e3-08', title: 'The MOSFET', body: r`
The **metal–oxide–semiconductor field-effect transistor** is the most manufactured device in history (billions per chip).

[[fig:e-mosfet]]

In an n-channel MOSFET, a positive gate voltage above the **threshold** $V_{th}$ attracts electrons to the surface under the thin oxide, creating an **inversion channel** between source and drain. The gate is insulated: in DC it draws no current, it acts like a small capacitor.

Regions:

- $V_{GS}<V_{th}$: **off**;
- small $V_{DS}$: **triode (ohmic)** region, the channel behaves like a resistor $R_{DS(on)}$ controlled by $V_{GS}$;
- larger $V_{DS}$: **saturation**, the current depends mainly on $V_{GS}$: $I_D\approx\tfrac12\mu C_{ox}\frac WL(V_{GS}-V_{th})^2$ (long-channel model).

P-channel MOSFETs mirror this with holes and negative voltages. As a power switch, what matters is $R_{DS(on)}$: 10 A through 10 mΩ dissipates only 1 W.

**Key idea:** the gate voltage opens a channel; no gate current in DC.`,
    qs: [
      { q: 'In a MOSFET, the current between source and drain is controlled by…', c: ['the gate voltage', 'the gate current', 'the substrate temperature only', 'the drain current itself'],
        a: 0, why: 'The insulated gate acts through the electric field across the oxide.' },
      { q: 'A power MOSFET with R_DS(on) = 10 mΩ switches 10 A. Conduction loss?', c: ['1 W', '0.1 W', '10 W', '100 W'],
        a: 0, why: r`$P=RI^2=0.01\times100$.` },
      { q: 'In the long-channel saturation model, I_D grows with…', c: [r`$(V_{GS}-V_{th})^2$`, r`$e^{V_{GS}/V_T}$`, r`$V_{DS}$ only`, r`$1/(V_{GS}-V_{th})$`],
        a: 0, why: 'Square law for MOSFETs, exponential law for BJTs (and for MOSFETs below threshold).' }
    ] },

  { id: 'e3-09', title: 'CMOS logic', body: r`
**CMOS** pairs an n-channel and a p-channel MOSFET. The simplest gate, the inverter:

[[fig:e-cmos]]

For either input level, one transistor is on and the other off, so **no current flows from supply to ground** at rest: CMOS consumes almost nothing when idle. That is why it took over all digital electronics.

Power is spent when switching, charging and discharging the capacitances $C$ of wires and gates:
$$P_{\text{dyn}}\approx\alpha\,C\,V_{DD}^2\,f,$$
with $\alpha$ the fraction of nodes switching each cycle. Halving the supply voltage cuts this power by 4; this is why chip voltages fell from 5 V to below 1 V.

NAND and NOR gates use two transistors of each type, in series and in parallel. Shrinking transistors (Moore's law) made them faster and cheaper; today leakage currents, not only switching, limit power at the smallest nodes.

**Key idea:** complementary switches, so current flows only while switching.`,
    qs: [
      { q: 'Why does an idle CMOS gate consume almost no power?', c: ['one of its two transistors is always off, so no path from supply to ground', 'it is disconnected from the supply', 'its transistors have zero resistance', 'it stores energy in its gate'],
        a: 0, why: 'Only leakage flows between transitions.' },
      { q: 'Halving the supply voltage of a CMOS circuit (same frequency) divides its dynamic power by…', c: ['4', '2', '8', '√2'],
        a: 0, why: r`$P\propto V_{DD}^2$.` },
      { q: 'In a CMOS inverter with the input high, which transistor conducts?', c: ['the NMOS, pulling the output low', 'the PMOS, pulling the output high', 'both', 'neither'],
        a: 0, why: 'A high gate turns on the NMOS and turns off the PMOS.' }
    ] },

  { id: 'e3-10', title: 'Amplifier configurations', body: r`
A transistor has three terminals; one is common to input and output. That gives three classic stages (same for BJT and MOSFET):

- **Common emitter / common source**: input on base/gate, output on collector/drain. High voltage gain, **inverting**, moderate input and output impedance. The workhorse gain stage.
- **Common collector / common drain** ("**follower**"): output on emitter/source. Voltage gain ≈ 1 (the output follows the input minus about 0.7 V for a BJT), but high input impedance and low output impedance: a **buffer** that can drive heavy loads without loading the source.
- **Common base / common gate**: input on emitter/source. Non-inverting voltage gain, low input impedance, excellent at high frequency; used in RF and in cascode stages.

Real amplifiers chain stages: a gain stage followed by a follower, for example. Operational amplifiers (next module) package such chains into one chip with enormous gain, tamed by feedback.

**Key idea:** which terminal is common decides gain and impedances.`,
    qs: [
      { q: 'An emitter follower’s voltage gain is about…', c: ['1', '−100', '100', '0'],
        a: 0, why: 'The emitter follows the base, about 0.7 V lower.' },
      { q: 'Why use a follower (buffer) stage?', c: ['high input and low output impedance: it drives loads without loading the source', 'to get a large voltage gain', 'to invert the signal', 'to filter out DC'],
        a: 0, why: 'It provides current gain, not voltage gain.' },
      { q: 'The common-emitter stage is…', c: ['inverting, with high voltage gain', 'non-inverting with unity gain', 'a buffer with low output impedance', 'used only for DC'],
        a: 0, why: r`$A_v\approx-g_mR_C$.` }
    ] },

  { id: 'e3-11', title: 'Datasheets and absolute maximum ratings', body: r`
Every component comes with a **datasheet**. Learning to read one saves many burnt parts.

- **Absolute maximum ratings**: limits not to exceed even briefly (maximum voltages such as $V_{CE}$, $V_{DS}$, $V_{GS}$; maximum currents; junction temperature, often 150 °C). Operating near them shortens life; beyond them, damage.
- **Electrical characteristics**: typical and guaranteed values ($\beta$ range, $V_{th}$ range, $R_{DS(on)}$ at a given $V_{GS}$, leakage, capacitances, switching times), each under stated conditions. Design for the worst case, not the typical.
- **Graphs**: how parameters change with current and temperature; the **safe operating area** of power devices.

Watch the conditions: an $R_{DS(on)}$ quoted at $V_{GS}=10$ V may be much higher at the 3.3 V of a microcontroller. MOSFET gates are fragile ($V_{GS}$ max often ±20 V) and sensitive to static: handle them with care.

**Key idea:** design with guaranteed values and margin, not typical ones.`,
    qs: [
      { q: 'An "absolute maximum rating" is…', c: ['a limit that must never be exceeded, even briefly', 'the recommended operating value', 'a typical value at room temperature', 'the value guaranteed for 10 years'],
        a: 0, why: 'They are stress limits, not operating conditions.' },
      { q: 'A MOSFET has R_DS(on) = 20 mΩ at V_GS = 10 V. Driven at 3.3 V by a microcontroller, its R_DS(on) is…', c: ['possibly much higher, or it may not turn on fully', 'exactly 20 mΩ', 'lower, about 6.6 mΩ', 'zero'],
        a: 0, why: 'Check the curve or choose a "logic-level" part specified at the voltage you use.' },
      { q: 'When designing, which values should you rely on?', c: ['the guaranteed minimum/maximum values, with margin', 'the typical values', 'the absolute maximum ratings', 'whatever the first graph shows'],
        a: 0, why: 'Parts vary from unit to unit and with temperature; typical values are not promises.' }
    ] },

  { id: 'e3-12', title: 'Heat: power dissipation and thermal resistance', body: r`
Every component that drops a voltage while carrying a current turns $P=VI$ into heat. That heat must flow out, and semiconductors fail when their **junction temperature** gets too high (often 150 °C maximum, and life shortens long before).

Heat flow works like Ohm's law: temperature difference = power × **thermal resistance** (°C/W).
$$T_j=T_a+P\,R_{\theta JA}.$$

Example: a TO-220 package alone has $R_{\theta JA}\approx62$ °C/W. Dissipating 1 W at 25 °C ambient: $T_j\approx87$ °C, acceptable. At 2 W: about 150 °C, at the limit: you need a **heatsink**.

With a heatsink, resistances add in series: junction-to-case + case-to-sink (thermal paste) + sink-to-air.

Linear regulators are a common trap: dropping 12 V to 5 V at 1 A burns 7 W. A switching regulator wastes far less.

**Key idea:** $\Delta T=P\times R_\theta$; budget your heat like your volts.`,
    qs: [
      { q: 'A part dissipates 1 W with R_θJA = 62 °C/W at 25 °C ambient. Junction temperature?', c: ['about 87 °C', 'about 62 °C', 'about 37 °C', 'about 150 °C'],
        a: 0, why: r`$25+1\times62$.` },
      { q: 'A linear regulator outputs 5 V at 1 A from a 12 V input. It dissipates about…', c: ['7 W', '5 W', '12 W', '1 W'],
        a: 0, why: r`$(12-5)\times1$ W: the voltage dropped across the regulator times the current.` },
      { q: 'Adding a heatsink and thermal paste…', c: ['lowers the total thermal resistance to the air', 'reduces the power the part dissipates', 'raises the maximum junction temperature', 'increases R_θJA'],
        a: 0, why: 'Same power, but heat escapes more easily, so the junction runs cooler.' }
    ] }
  ]
});
})();
