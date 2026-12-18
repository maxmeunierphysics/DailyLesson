/* Electronics — Module 1: Foundations, from zero. Schematics use IEC symbols (rectangle resistors). */
'use strict';
(() => {
const r = String.raw;
const C = '#0e8f9a', O = '#e0672a', B = '#3f6fd8';
const t = (x, y, s, a = 'start', c = 'currentColor', fs = 12) => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${a}" fill="${c}">${s}</text>`;
const res = (x, y, vert) => vert ? `<rect x="${x - 8}" y="${y}" width="16" height="40" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>` : `<rect x="${x}" y="${y - 8}" width="40" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>`;
const bat = (x, y) => `<path d="M${x - 14} ${y}h28M${x - 7} ${y + 8}h14" stroke="currentColor" stroke-width="3"/>`;
const gnd = (x, y) => `<path d="M${x} ${y}v8M${x - 12} ${y + 8}h24M${x - 7} ${y + 13}h14M${x - 3} ${y + 18}h6" stroke="currentColor" stroke-width="2"/>`;
const arr = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const led = (x, y) => `<path d="M${x - 12} ${y}h24L${x} ${y + 18}Z" fill="${O}" fill-opacity=".35" stroke="${O}" stroke-width="2"/><path d="M${x - 12} ${y + 18}h24" stroke="${O}" stroke-width="2.5"/><path d="M${x + 16} ${y + 2}l8-8M${x + 20} ${y + 10}l8-8" stroke="${O}" stroke-width="1.6"/>`;

LEARN.addFigs({
'e-loop': { cap: 'The simplest circuit: a battery, a switch and a lamp. Conventional current (orange) goes from + to − through the circuit; electrons (blue) actually drift the other way.', svg: `
<svg viewBox="0 0 330 210" role="img" aria-label="Battery, switch and lamp circuit"><defs>${arr('ea1', O)}${arr('ea2', B)}</defs>
<path d="M60 40H270V170H60V120M60 96V40" fill="none" stroke="currentColor" stroke-width="2"/>${bat(60, 100)}
${t(84, 98, '+')}${t(84, 116, '−')}${t(14, 112, '9 V')}
<circle cx="270" cy="105" r="16" fill="#f2c94c" fill-opacity=".3" stroke="currentColor" stroke-width="2"/><path d="M259 94l22 22M281 94l-22 22" stroke="currentColor" stroke-width="1.5"/>
<path d="M150 40h10M190 40h10" stroke="currentColor" stroke-width="2"/><path d="M160 40l28-14" stroke="currentColor" stroke-width="2.5"/>
${t(175, 22, 'switch', 'middle')}${t(296, 109, 'lamp')}
<path d="M100 28H140" stroke="${O}" stroke-width="2.5" marker-end="url(#ea1)"/>${t(100, 18, 'current I', 'start', O)}
<path d="M140 182H180" stroke="${B}" stroke-width="2.5" marker-end="url(#ea2)"/>${t(160, 200, 'electrons', 'middle', B)}</svg>` },

'e-colors': { cap: 'Reading a 4-band resistor: two digits, a multiplier, a tolerance. Brown–black–red–gold = 1, 0, ×100, ±5 % = 1 kΩ ± 5 %.', svg: `
<svg viewBox="0 0 330 186" role="img" aria-label="Resistor colour bands">
<path d="M10 60H70M260 60H320" stroke="currentColor" stroke-width="3"/>
<rect x="70" y="36" width="190" height="48" rx="22" fill="#e8d6b0" stroke="#b89863" stroke-width="2"/>
<rect x="100" y="36" width="14" height="48" fill="#7b4a2a"/><rect x="128" y="36" width="14" height="48" fill="#111"/><rect x="156" y="36" width="14" height="48" fill="#d13a2a"/><rect x="220" y="36" width="14" height="48" fill="#c9a227"/>
${t(107, 110, '1', 'middle')}${t(135, 110, '0', 'middle')}${t(163, 110, '×100', 'middle')}${t(227, 110, '±5 %', 'middle')}
${t(165, 140, '= 10 × 100 Ω = 1 kΩ', 'middle', C, 14)}
${t(165, 164, 'black 0 · brown 1 · red 2 · orange 3 · yellow 4', 'middle', 'currentColor', 10)}${t(165, 178, 'green 5 · blue 6 · violet 7 · grey 8 · white 9', 'middle', 'currentColor', 10)}</svg>` },

'e-divider': { cap: 'A voltage divider: the same current flows through R₁ and R₂, so the input voltage is shared in proportion to the resistances.', svg: `
<svg viewBox="0 0 330 230" role="img" aria-label="Voltage divider">
<path d="M80 20V50M80 90V120M80 160V190M80 120H180" stroke="currentColor" stroke-width="2"/>${res(80, 50, true)}${res(80, 120, true)}${gnd(80, 190)}
<circle cx="80" cy="20" r="4" fill="currentColor"/><circle cx="180" cy="120" r="4" fill="currentColor"/><circle cx="80" cy="120" r="3" fill="currentColor"/>
${t(92, 24, 'V_in')}${t(98, 74, 'R₁')}${t(98, 144, 'R₂')}${t(190, 124, 'V_out', 'start', C)}
${t(150, 200, 'V_out = V_in · R₂ / (R₁ + R₂)', 'start', C, 13)}</svg>` },

'e-meter': { cap: 'A voltmeter goes in parallel (across the component); an ammeter goes in series (the current must flow through it).', svg: `
<svg viewBox="0 0 330 200" role="img" aria-label="Voltmeter in parallel, ammeter in series">
<path d="M40 40H130M170 40H250V150H40V110M40 86V40" fill="none" stroke="currentColor" stroke-width="2"/>${bat(40, 90)}
<circle cx="150" cy="40" r="17" fill="${B}" fill-opacity=".15" stroke="${B}" stroke-width="2"/>${t(150, 45, 'A', 'middle', B, 15)}
${res(250, 75, true)}
<path d="M250 62H296V80M296 114V132H250" fill="none" stroke="${O}" stroke-width="2"/>
<circle cx="296" cy="97" r="17" fill="${O}" fill-opacity=".15" stroke="${O}" stroke-width="2"/>${t(296, 102, 'V', 'middle', O, 15)}
${t(150, 76, 'ammeter: in series', 'middle', B)}${t(296, 160, 'voltmeter:', 'end', O)}${t(296, 174, 'in parallel', 'end', O)}${t(226, 100, 'R', 'end')}</svg>` },

'e-iv': { cap: 'Current–voltage curve of a silicon diode: almost nothing flows until about 0.6–0.7 V, then the current shoots up. In reverse, only a tiny leakage, until breakdown.', svg: `
<svg viewBox="0 0 330 210" role="img" aria-label="Diode I-V curve">
<path d="M20 150H310M200 20V200" stroke="currentColor" stroke-opacity=".5"/>
<path d="M30 200C46 200 50 160 56 152L58 151H200Q236 150 246 140Q254 120 260 20" fill="none" stroke="${C}" stroke-width="3"/>
<path d="M248 150V128" stroke="currentColor" stroke-dasharray="3 3"/>${t(248, 166, '≈0.7 V', 'middle')}
${t(304, 166, 'V', 'end')}${t(206, 28, 'I')}${t(270, 60, 'forward', 'start', C)}${t(120, 142, 'reverse: tiny leakage', 'middle')}${t(60, 196, 'breakdown', 'start', O)}</svg>` },

'e-led': { cap: 'An LED always needs something to limit its current, usually a series resistor: R = (V_supply − V_LED) / I.', svg: `
<svg viewBox="0 0 330 210" role="img" aria-label="LED with series resistor">
<path d="M60 40H140M180 40H250V86M250 104V170H60V120M60 96V40" fill="none" stroke="currentColor" stroke-width="2"/>${bat(60, 100)}${res(140, 40)}${led(250, 86)}
${t(14, 104, '5 V')}${t(160, 26, 'R', 'middle')}${t(282, 100, 'LED', 'start', O)}${t(282, 114, 'V ≈ 2 V', 'start', O)}
${t(165, 196, 'R = (5 − 2) V / 15 mA = 200 Ω', 'middle', C, 13)}</svg>` },

'e-npn': { cap: 'An NPN transistor as a switch: a small base current (through R_B) lets a much larger collector current flow through the load.', svg: `
<svg viewBox="0 0 330 240" role="img" aria-label="NPN transistor switching a load">
<path d="M200 20V52M200 92V122M200 160V196M40 140H80M120 140H172" fill="none" stroke="currentColor" stroke-width="2"/>
${res(200, 52, true)}${res(80, 140)}${gnd(200, 196)}
<circle cx="194" cy="140" r="26" fill="none" stroke="currentColor" stroke-width="1.6"/>
<path d="M180 124V156" stroke="currentColor" stroke-width="3"/><path d="M180 132L200 122M180 148L200 160" stroke="currentColor" stroke-width="2"/><path d="M193 152l7 8-10 0" fill="currentColor"/>
<circle cx="40" cy="140" r="4" fill="currentColor"/>
${t(212, 24, '+5 V')}${t(218, 76, 'load (LED, relay…)')}${t(100, 126, 'R_B', 'middle')}${t(10, 164, 'control')}${t(10, 178, '0 V = off, 5 V = on')}
${t(226, 130, 'C')}${t(150, 128, 'B', 'end')}${t(226, 166, 'E')}</svg>` },

'e-flyback': { cap: 'A diode across a relay coil (or motor) gives the coil’s current a path when the switch opens, instead of a destructive voltage spike.', svg: `
<svg viewBox="0 0 330 200" role="img" aria-label="Flyback diode across a coil">
<path d="M80 20V50M80 110V150M80 30H180V60M180 100V130H80" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M80 50q14 7.5 0 15q14 7.5 0 15q14 7.5 0 15q14 7.5 0 15" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M168 100h24L180 60Z" fill="${C}" fill-opacity=".3" stroke="${C}" stroke-width="2"/><path d="M168 60h24" stroke="${C}" stroke-width="2.5"/>
<path d="M80 150v10M70 170l10-10" stroke="currentColor" stroke-width="2"/>${gnd(80, 172)}
${t(92, 18, '+12 V')}${t(40, 84, 'coil', 'end')}${t(200, 84, 'flyback diode', 'start', C)}${t(92, 170, 'switch (transistor)')}</svg>` },

'e-sine': { cap: 'An AC voltage: amplitude (peak), period T = 1/f, and the RMS value, V_peak/√2 for a sine wave.', svg: `
<svg viewBox="0 0 330 190" role="img" aria-label="Sine wave with peak and RMS">
<path d="M20 95H315M30 15V175" stroke="currentColor" stroke-opacity=".5"/>
<path d="M30 95C50 20 80 20 100 95S150 170 170 95S220 20 240 95S290 170 310 95" fill="none" stroke="${C}" stroke-width="3"/>
<path d="M30 39H315" stroke="${O}" stroke-dasharray="5 4"/>${t(312, 34, 'V_peak', 'end', O)}
<path d="M30 55H315" stroke="${B}" stroke-dasharray="5 4"/>${t(312, 68, 'V_rms = V_peak / √2', 'end', B)}
<path d="M30 182H170" stroke="currentColor"/><path d="M30 177v10M170 177v10" stroke="currentColor"/>${t(100, 178, 'period T', 'middle')}</svg>` },

'e-gates': { cap: 'Three basic logic gates and their truth tables (1 = high voltage, 0 = low).', svg: `
<svg viewBox="0 0 340 220" role="img" aria-label="AND, OR and NOT gates">
<g fill="${C}" fill-opacity=".15" stroke="${C}" stroke-width="2">
<path d="M20 20H50A20 20 0 0 1 50 60H20Z"/><path d="M128 20Q148 40 128 60Q168 60 186 40Q168 20 128 20Z"/><path d="M256 22L290 40L256 58Z"/></g>
<circle cx="294" cy="40" r="4" fill="none" stroke="${C}" stroke-width="2"/>
<path d="M8 30H20M8 50H20M70 40H84M116 30H132M116 50H132M186 40H200M244 40H256M298 40H312" stroke="currentColor" stroke-width="2"/>
${t(45, 84, 'AND', 'middle', C, 13)}${t(158, 84, 'OR', 'middle', C, 13)}${t(280, 84, 'NOT', 'middle', C, 13)}
${['0 0 → 0', '0 1 → 0', '1 0 → 0', '1 1 → 1'].map((s, i) => t(45, 110 + i * 18, s, 'middle')).join('')}
${['0 0 → 0', '0 1 → 1', '1 0 → 1', '1 1 → 1'].map((s, i) => t(158, 110 + i * 18, s, 'middle')).join('')}
${['0 → 1', '1 → 0'].map((s, i) => t(280, 110 + i * 18, s, 'middle')).join('')}</svg>` }
});

LEARN.addPack({
  id: 'electronics-1', subject: 'electronics', module: 1, title: 'Foundations', level: 'Beginner',
  lessons: [
  { id: 'e1-01', title: 'Charge, current and voltage', body: r`
Everything in electronics is about moving **electric charge**. In metal wires, the charge carriers are electrons.

- **Current** $I$ is how much charge flows per second, in **amperes** (A): $1\ \text{A}=1$ coulomb per second.
- **Voltage** $V$ is the energy each unit of charge gains or loses, in **volts** (V): $1\ \text{V}=1$ joule per coulomb. It is always measured **between two points**.

A useful picture: voltage is the water pressure, current is the flow rate, a wire is a pipe.

[[fig:e-loop]]

A current needs a **closed loop**: open the switch anywhere and it stops everywhere at once.

By convention, current flows from **+ to −** through the circuit, outside the battery. Electrons, being negative, actually drift the other way; the convention predates their discovery and works perfectly for all calculations.

**Key idea:** voltage pushes, current flows, and only around a closed loop.`,
    qs: [
      { q: 'The ampere measures…', c: ['electric current (charge per second)', 'energy per unit charge', 'opposition to current', 'stored charge'],
        a: 0, why: 'One ampere is one coulomb per second. Energy per charge is the volt; opposition is the ohm.' },
      { q: 'A voltage of 9 V means that…', c: ['each coulomb of charge exchanges 9 J of energy between the two points', '9 A flow', '9 coulombs are stored', 'the circuit consumes 9 W'],
        a: 0, why: '1 V = 1 J/C. Current and power also depend on the rest of the circuit.' },
      { q: 'In a circuit, conventional current flows…', c: ['from + to −, opposite to the electrons', 'from − to +, with the electrons', 'only inside the battery', 'in both directions at once in DC'],
        a: 0, why: 'The convention was set before electrons were known to be negative; electrons drift from − to + in the wires.' }
    ] },

  { id: 'e1-02', title: 'Resistors and Ohm’s law', body: r`
A **resistor** opposes current. Its resistance $R$ is in **ohms** ($\Omega$). For a resistor, voltage and current are proportional: **Ohm's law**
$$V=R\,I.$$
So $12$ V across $4\ \Omega$ drives $3$ A; and $5$ V across $1\ \text{k}\Omega$ drives $5$ mA.

Resistors turn electrical energy into heat: $P=VI=RI^2=V^2/R$. Each one has a **power rating** (often ¼ W): exceed it and it burns.

Through-hole resistors show their value with **colour bands**:

[[fig:e-colors]]

Two schematic symbols exist: a zigzag (American) or a rectangle (European, used here). Standard values come in series such as E12: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, times powers of ten.

**Key idea:** $V=RI$, and check the power.`,
    qs: [
      { q: '12 V across a 4 Ω resistor gives a current of…', c: ['3 A', '48 A', '0.33 A', '16 A'],
        a: 0, why: r`$I=V/R=12/4$.` },
      { q: 'Bands brown, black, red, gold mean…', c: ['1 kΩ ± 5 %', '102 Ω ± 5 %', '10 Ω ± 2 %', '100 Ω ± 10 %'],
        a: 0, why: 'Digits 1 and 0, multiplier ×100 (red), tolerance ±5 % (gold).' },
      { q: 'A ¼ W, 100 Ω resistor has 10 V across it. Is that safe?', c: ['No: it dissipates 1 W', 'Yes: it dissipates 0.1 W', 'Yes: power ratings only matter in AC', 'No: it dissipates 10 W'],
        a: 0, why: r`$P=V^2/R=100/100=1$ W, four times its rating.` }
    ] },

  { id: 'e1-03', title: 'Series, parallel and the voltage divider', body: r`
Resistors in **series** carry the same current; their resistances add:
$$R=R_1+R_2.$$
Resistors in **parallel** share the same voltage; their conductances add:
$$\frac1R=\frac1{R_1}+\frac1{R_2},$$
so two equal resistors in parallel give half the value.
A parallel combination is always smaller than its smallest resistor.

The most useful circuit of all, the **voltage divider**:

[[fig:e-divider]]

Example: 9 V, $R_1=2\ \text{k}\Omega$, $R_2=1\ \text{k}\Omega$ give $V_{out}=9\times\tfrac13=3$ V. A potentiometer is an adjustable divider; many sensors (light, temperature) are a resistor that changes in a divider.

Caveat: connecting a load to $V_{out}$ puts it in parallel with $R_2$ and pulls the voltage down. A divider is for signals, not for powering things.

**Key idea:** series adds resistances, parallel adds conductances.`,
    qs: [
      { q: '100 Ω and 200 Ω in series give…', c: ['300 Ω', '66.7 Ω', '200 Ω', '20 kΩ'],
        a: 0, why: 'Series resistances add.' },
      { q: 'Two 100 Ω resistors in parallel give…', c: ['50 Ω', '200 Ω', '100 Ω', '10 kΩ'],
        a: 0, why: 'Two equal resistors in parallel: half the value.' },
      { q: 'Divider from 9 V with R₁ = 2 kΩ (top) and R₂ = 1 kΩ (bottom). V_out = ?', c: ['3 V', '6 V', '4.5 V', '1 V'],
        a: 0, why: r`$9\times1/(2+1)=3$ V.` }
    ] },

  { id: 'e1-04', title: 'Kirchhoff’s laws and power', body: r`
Two rules let you analyse any circuit:

- **Current law (KCL)**: at any junction, current in = current out. Charge does not pile up.
- **Voltage law (KVL)**: around any closed loop, the voltage rises equal the drops. Energy is conserved.

Example: a 9 V battery drives two resistors in series; if one drops 4 V, the other drops 5 V.

**Power** is the rate of energy use: $P=VI$, in watts. A 5 V USB supply delivering 2 A provides 10 W.

**Energy** is power times time. Batteries are rated in milliampere-hours (mAh): a 2000 mAh battery can supply about 100 mA for 20 h (in practice a bit less). Multiply by its voltage to get energy: 2 Ah × 3.7 V ≈ 7.4 Wh.

**Key idea:** at a node, currents balance; around a loop, voltages balance.`,
    qs: [
      { q: 'At a junction, 2 A and 3 A flow in through two wires. The third wire carries…', c: ['5 A out', '1 A out', '6 A out', '5 A in'],
        a: 0, why: 'Kirchhoff’s current law: what enters must leave.' },
      { q: 'A 9 V battery feeds two resistors in series. One drops 4 V. The other drops…', c: ['5 V', '4 V', '9 V', '13 V'],
        a: 0, why: 'Kirchhoff’s voltage law around the loop: 9 = 4 + 5.' },
      { q: 'A 2000 mAh battery powers a device drawing 100 mA. It lasts roughly…', c: ['20 hours', '2 hours', '200 hours', '20 minutes'],
        a: 0, why: '2000 mAh / 100 mA = 20 h (a little less in practice).' }
    ] },

  { id: 'e1-05', title: 'Measuring with a multimeter', body: r`
A multimeter measures voltage, current and resistance. How you connect it matters.

[[fig:e-meter]]

- **Voltage**: connect the probes **across** the component (in parallel). A good voltmeter has a very high resistance (often 10 MΩ) so it barely disturbs the circuit.
- **Current**: break the circuit and put the meter **in series**, so the current flows through it. An ammeter has a very low resistance.
- **Resistance and continuity**: only on an unpowered circuit; the meter injects its own small current. The continuity beep checks for broken wires or accidental shorts.

The classic mistake: leaving the probes in the current socket and then touching them across a battery. The ammeter is almost a wire, so this is a **short circuit**: a huge current flows and the meter's fuse blows (or worse).

**Key idea:** volts across, amps through.`,
    qs: [
      { q: 'To measure the voltage across a resistor, the voltmeter goes…', c: ['in parallel with the resistor', 'in series with the resistor', 'in place of the resistor', 'between the resistor and ground only'],
        a: 0, why: 'Voltage is a difference between two points: probe both ends.' },
      { q: 'An ideal ammeter has a resistance of…', c: ['zero', 'infinity', '10 MΩ', 'the same as the circuit'],
        a: 0, why: 'It sits in the current path, so it must not add resistance. An ideal voltmeter, by contrast, has infinite resistance.' },
      { q: 'What happens if you connect a meter set to measure current directly across a battery?', c: ['a short circuit: very large current, blown fuse', 'it reads the battery voltage', 'nothing, the meter blocks current', 'it reads the battery’s internal resistance'],
        a: 0, why: 'In current mode the meter is nearly a wire, so it short-circuits the battery.' }
    ] },

  { id: 'e1-06', title: 'Capacitors', body: r`
A **capacitor** is two conductors separated by an insulator. It stores charge $Q=CV$; capacitance $C$ is in **farads** (F), in practice pF, nF and µF.

Behaviour to remember:

- it lets voltage change only gradually: charging through a resistor takes about $5RC$;
- in steady **DC**, no current flows through it: it **blocks DC**;
- it lets fast-changing signals (AC) through: the higher the frequency, the easier.

[[fig:rc]]

Everyday uses: **decoupling** (a 100 nF capacitor next to each chip supplies sudden current spikes and filters noise on the supply), timing ($RC$ delays, oscillators), smoothing a rectified voltage, blocking DC between amplifier stages, filtering.

Electrolytic capacitors are **polarized**: connected backwards they can fail, sometimes violently. Respect the marking and the voltage rating.

**Key idea:** a capacitor is a small, fast charge reservoir that resists voltage changes.`,
    qs: [
      { q: 'A 100 µF capacitor charged to 5 V holds a charge of…', c: ['500 µC', '20 µC', '0.5 µC', '5 mC'],
        a: 0, why: r`$Q=CV=100\times10^{-6}\times5$ C.` },
      { q: 'Long after a DC voltage is applied, the current through a capacitor is…', c: ['zero', 'maximal', 'equal to V/R forever', 'alternating'],
        a: 0, why: 'Once charged, nothing more flows: a capacitor blocks DC.' },
      { q: 'Why put a 100 nF capacitor right next to a chip’s power pins?', c: ['to supply sudden current demands and filter supply noise', 'to limit the chip’s current', 'to raise the supply voltage', 'to protect against reverse polarity'],
        a: 0, why: 'This "decoupling" capacitor is a local reservoir that keeps the supply clean.' }
    ] },

  { id: 'e1-07', title: 'Inductors and coils', body: r`
An **inductor** is a coil of wire, often around a magnetic core. Its inductance $L$ is in **henries** (H). It opposes **changes of current**:
$$V=L\,\frac{dI}{dt}.$$

It is the mirror of the capacitor:

- current through it can only change gradually;
- in steady **DC** it is just a piece of wire;
- it opposes fast-changing currents: high frequencies find it hard to pass.

Danger: if you suddenly cut the current in a coil (a relay, a motor, a solenoid), $dI/dt$ becomes huge and so does the voltage, enough to destroy the transistor that switched it. The fix is a **flyback diode**:

[[fig:e-flyback]]

Uses: filters, switching power supplies (which store energy in a coil and release it at another voltage), transformers, relays, motors, wireless charging.

**Key idea:** a coil is inertia for current; never interrupt it without giving it a path.`,
    qs: [
      { q: 'In steady DC, an ideal inductor behaves like…', c: ['a plain wire (short circuit)', 'an open circuit', 'a large resistor', 'a battery'],
        a: 0, why: r`Constant current means $dI/dt=0$, so no voltage across it.` },
      { q: 'Why add a diode across a relay coil driven by a transistor?', c: ['to absorb the voltage spike when the coil is switched off', 'to make the relay switch faster', 'to rectify the supply', 'to light up when the relay is on'],
        a: 0, why: 'The diode gives the coil’s current a path, so the voltage cannot spike.' },
      { q: 'An inductor mainly opposes…', c: ['changes of current', 'any DC current', 'changes of voltage', 'heat'],
        a: 0, why: r`$V=L\,dI/dt$. Opposing changes of voltage is the capacitor’s job.` }
    ] },

  { id: 'e1-08', title: 'Diodes', body: r`
A **diode** is an electrical one-way valve. Current flows from **anode** to **cathode** (the side with the band) and is blocked the other way.

[[fig:e-iv]]

A silicon diode conducts once forward-biased beyond about **0.6–0.7 V**, and then keeps roughly that drop whatever the current. Schottky diodes drop less (about 0.2–0.4 V); LEDs drop more.

Uses:

- **rectifiers**: turning AC into DC. One diode lets half of each cycle through (half-wave); four in a bridge use both halves (full-wave);
- **protection**: against reverse battery connection, flyback spikes, static discharges;
- **Zener diodes**: designed to conduct in reverse at a precise voltage, used as simple voltage references.

**Key idea:** one way only, at the price of about 0.7 V.`,
    qs: [
      { q: 'A conducting silicon diode has a forward voltage of about…', c: ['0.6–0.7 V', '0 V', '5 V', '1.5 V'],
        a: 0, why: 'This drop is almost constant once the diode conducts.' },
      { q: 'A diode reverse-biased below its breakdown voltage…', c: ['lets only a tiny leakage current through', 'conducts normally', 'drops 0.7 V', 'is destroyed immediately'],
        a: 0, why: 'Reverse bias blocks, apart from a minute leakage.' },
      { q: 'A single diode in series with an AC source and a load gives…', c: ['half-wave rectification: only one half of each cycle passes', 'full-wave rectification', 'a perfectly smooth DC voltage', 'twice the frequency'],
        a: 0, why: 'A bridge of four diodes is needed for full-wave rectification, and a capacitor to smooth it.' }
    ] },

  { id: 'e1-09', title: 'LEDs', body: r`
A **light-emitting diode** emits light when current flows forward through it. Its forward voltage depends on the colour (the photon energy): about 1.8–2.2 V for red, 3–3.3 V for blue and white.

The current rises very steeply once the LED conducts, so it must be **current-limited**, usually by a series resistor:

[[fig:e-led]]

$$R=\frac{V_{\text{supply}}-V_{\text{LED}}}{I}.$$

Example: a red LED (2 V) at 15 mA from 5 V needs $R=3/0.015=200\ \Omega$; take the next standard value, 220 Ω. Typical indicator LEDs run at 2 to 20 mA.

Polarity: the **longer leg is the anode** (+); the flat side of the case marks the cathode.

**Key idea:** never connect an LED straight to a voltage source; limit its current.`,
    qs: [
      { q: 'Red LED (2 V) at 15 mA from a 5 V supply. Series resistor?', c: ['200 Ω', '333 Ω', '133 Ω', '75 Ω'],
        a: 0, why: r`$(5-2)/0.015=200\ \Omega$. ($5/0.015=333$ forgets the LED drop.)` },
      { q: 'Why does an LED need a series resistor?', c: ['its current rises very steeply with voltage, so it must be limited', 'to make it brighter', 'to change its colour', 'to make it turn on faster'],
        a: 0, why: 'A small excess voltage would drive a destructive current.' },
      { q: 'On a new LED, the longer leg is…', c: ['the anode (+)', 'the cathode (−)', 'not connected', 'either, LEDs have no polarity'],
        a: 0, why: 'LEDs are diodes: they conduct only from anode to cathode.' }
    ] },

  { id: 'e1-10', title: 'The transistor as a switch', body: r`
A **transistor** lets a small signal control a large current. The simplest use is as an electronic switch.

[[fig:e-npn]]

**Bipolar transistor (NPN)**: a small current into the **base** allows a current up to about $\beta$ times larger (often 100 or more) from **collector** to **emitter**. The base–emitter junction is a diode (≈ 0.7 V), so the base needs a **resistor** to limit its current. To switch fully on, give it comfortably more base current than load current / $\beta$.

**MOSFET**: controlled by the **voltage** between gate and source. In DC the gate draws essentially no current, which makes MOSFETs ideal for switching big loads from a microcontroller. Choose a "logic-level" MOSFET that turns fully on at 3.3 or 5 V.

The load sits between the supply and the transistor ("low-side switch"). Inductive loads still need their flyback diode.

**Key idea:** a small control, a big current.`,
    qs: [
      { q: 'In an NPN transistor used as a switch, the load current is controlled by…', c: ['the base current', 'the collector voltage alone', 'the emitter resistor only', 'the load itself'],
        a: 0, why: r`Collector current up to about $\beta\times$ base current.` },
      { q: 'In DC, the gate of a MOSFET draws…', c: ['essentially no current', 'the same current as the load', 'about 0.7 A', 'a current proportional to the drain voltage'],
        a: 0, why: 'The gate is insulated: it is controlled by voltage, not current (apart from brief charging when switching).' },
      { q: 'Why put a resistor in series with an NPN transistor’s base?', c: ['the base–emitter junction is a diode; without a resistor its current is unlimited', 'to make the transistor switch faster', 'to raise the collector voltage', 'it is not needed'],
        a: 0, why: 'Like an LED, a forward-biased junction needs its current limited.' }
    ] },

  { id: 'e1-11', title: 'AC signals: frequency and RMS', body: r`
A **DC** voltage is constant; an **AC** voltage alternates, often as a sine wave.

[[fig:e-sine]]

- **Frequency** $f$ (hertz): cycles per second. **Period** $T=1/f$: 50 Hz mains gives 20 ms.
- **Amplitude** (peak) $V_p$, and peak-to-peak $2V_p$.
- **RMS value**: the DC voltage that would heat a resistor equally. For a sine, $V_{\text{rms}}=V_p/\sqrt2\approx0.707\,V_p$.

Mains voltages are given in RMS: 230 V RMS in Europe means a peak of about 325 V; 120 V in North America means about 170 V peak. Multimeters in AC mode read RMS.

Real signals are often sums of many sine waves of different frequencies; an **oscilloscope** shows how a voltage changes over time.

**Key idea:** an AC voltage is described by its frequency and its RMS value.`,
    qs: [
      { q: 'The period of a 50 Hz signal is…', c: ['20 ms', '50 ms', '2 ms', '0.5 s'],
        a: 0, why: r`$T=1/f=1/50$ s.` },
      { q: 'Mains at 230 V RMS has a peak voltage of about…', c: ['325 V', '230 V', '163 V', '460 V'],
        a: 0, why: r`$230\times\sqrt2\approx325$ V.` },
      { q: 'The RMS value of an AC voltage is…', c: ['the DC voltage that would deliver the same power to a resistor', 'its maximum value', 'its average over a cycle (zero for a sine)', 'half its peak-to-peak value'],
        a: 0, why: r`For a sine the average is 0; RMS is $V_p/\sqrt2$.` }
    ] },

  { id: 'e1-12', title: 'Digital basics: bits and logic gates', body: r`
Digital circuits use only two levels: **0** (low voltage) and **1** (high voltage, for example 3.3 V or 5 V). This makes them robust to noise.

Numbers are written in **binary**: $1011_2=8+0+2+1=11$. Eight bits form a byte (0 to 255).

**Logic gates** combine bits:

[[fig:e-gates]]

- **AND**: 1 only if all inputs are 1;
- **OR**: 1 if at least one input is 1;
- **NOT**: inverts.

NAND (AND followed by NOT) is **universal**: any logic function can be built from NAND gates alone. Combining gates gives adders, then arithmetic units; adding memory (flip-flops) and a clock gives counters, registers and, eventually, processors. Inside, each gate is a few transistors used as switches.

**Key idea:** switches make gates, gates make computers.`,
    qs: [
      { q: 'An AND gate outputs 1 when…', c: ['all its inputs are 1', 'at least one input is 1', 'its inputs differ', 'all its inputs are 0'],
        a: 0, why: 'At least one input at 1 describes OR; inputs that differ describe XOR.' },
      { q: 'The binary number 1011 equals…', c: ['11', '13', '1011', '7'],
        a: 0, why: '8 + 0 + 2 + 1.' },
      { q: 'Why is the NAND gate called universal?', c: ['any logic function can be built using only NAND gates', 'it works at any voltage', 'it is the fastest gate', 'it can store data'],
        a: 0, why: 'For example, NOT(a) = NAND(a, a), and AND, OR follow by combining.' }
    ] }
  ]
});
})();
