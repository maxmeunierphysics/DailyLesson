/* Electronics — Module 2: AC circuits and impedance. Engineers write j for √−1 (i is a current). */
'use strict';
(() => {
const r = String.raw;
const C = '#0e8f9a', O = '#e0672a', B = '#3f6fd8';
const t = (x, y, s, a = 'start', c = 'currentColor', fs = 12) => `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${a}" fill="${c}">${s}</text>`;
const arr = (id, c) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const res = (x, y, vert) => vert ? `<rect x="${x - 8}" y="${y}" width="16" height="40" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>` : `<rect x="${x}" y="${y - 8}" width="40" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>`;
const cap = (x, y) => `<path d="M${x - 14} ${y}h28M${x - 14} ${y + 8}h28" stroke="currentColor" stroke-width="3"/>`;
const gnd = (x, y) => `<path d="M${x} ${y}v8M${x - 12} ${y + 8}h24M${x - 7} ${y + 13}h14M${x - 3} ${y + 18}h6" stroke="currentColor" stroke-width="2"/>`;
/* Bode magnitude curve (dB) of a first-order filter, frequencies 0.01·fc … 100·fc on a log axis */
const bode = (hp) => { const pts = []; for (let i = 0; i <= 80; i++) { const lx = -2 + i * 4 / 80, w = 10 ** lx, g = hp ? w / Math.sqrt(1 + w * w) : 1 / Math.sqrt(1 + w * w), db = 20 * Math.log10(g); pts.push(`${(40 + (lx + 2) * 67.5).toFixed(1)} ${(30 - db * 3.2).toFixed(1)}`); } return 'M' + pts.join('L'); };

LEARN.addFigs({
'e-phasor': { cap: r`A sinusoid is the shadow of a rotating arrow (a phasor). In a capacitor the current leads the voltage by 90°; in an inductor it lags by 90°.`, svg: `
<svg viewBox="0 0 330 200" role="img" aria-label="Phasor diagram"><defs>${arr('pa', C)}${arr('pb', O)}${arr('pc', B)}</defs>
<circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" stroke-opacity=".25"/><path d="M20 100H180M100 20V180" stroke="currentColor" stroke-opacity=".4"/>
<path d="M100 100L168 100" stroke="${C}" stroke-width="3" marker-end="url(#pa)"/><path d="M100 100L100 34" stroke="${O}" stroke-width="3" marker-end="url(#pb)"/><path d="M100 100L100 166" stroke="${B}" stroke-width="3" marker-end="url(#pc)"/>
${t(172, 96, 'V', 'start', C, 13)}${t(106, 34, 'I in a capacitor', 'start', O)}${t(106, 172, 'I in an inductor', 'start', B)}
${t(200, 60, 'Re: real axis', 'start', 'currentColor', 11)}${t(200, 78, 'Im: imaginary axis', 'start', 'currentColor', 11)}${t(200, 112, 'multiplying by j', 'start', 'currentColor', 11)}${t(200, 126, '= rotating by +90°', 'start', 'currentColor', 11)}</svg>` },

'e-lowpass': { cap: r`An RC low-pass filter and its Bode plot: flat below $f_c=1/(2\pi RC)$, −3 dB at $f_c$, then −20 dB per decade.`, svg: `
<svg viewBox="0 0 330 250" role="img" aria-label="RC low-pass filter and its Bode plot">
<path d="M14 30H40M80 30H120V40M120 48V60" stroke="currentColor" stroke-width="2" fill="none"/>${res(40, 30)}${cap(120, 40)}${gnd(120, 60)}
<circle cx="14" cy="30" r="3" fill="currentColor"/><path d="M120 30H150" stroke="currentColor" stroke-width="2"/><circle cx="150" cy="30" r="3" fill="currentColor"/>
${t(10, 18, 'in')}${t(60, 18, 'R', 'middle')}${t(140, 50, 'C')}${t(156, 34, 'out')}
<path d="M40 100H310M40 100V236" stroke="currentColor" stroke-opacity=".5"/>
${[0, -10, -20, -30, -40].map(d => `<path d="M40 ${100 - d * 3.2}H310" stroke="currentColor" stroke-opacity=".12"/>` + t(34, 104 - d * 3.2, d + ' dB', 'end', 'currentColor', 9)).join('')}
<path d="${bode(false)}" transform="translate(0 70)" fill="none" stroke="${C}" stroke-width="3"/>
<path d="M175 100V236" stroke="${O}" stroke-dasharray="4 4"/>${t(175, 248, 'f_c', 'middle', O)}
${t(42, 248, '0.01 f_c')}${t(308, 248, '100 f_c', 'end')}${t(250, 150, '−20 dB/decade', 'middle', C, 11)}</svg>` },

'e-highpass': { cap: r`Swapping R and C gives a high-pass filter: it blocks DC and low frequencies, and passes everything well above $f_c$.`, svg: `
<svg viewBox="0 0 330 230" role="img" aria-label="RC high-pass filter and its Bode plot">
<path d="M14 30H40M48 30H120V40M120 80V92" stroke="currentColor" stroke-width="2" fill="none"/><path d="M40 16v28M48 16v28" stroke="currentColor" stroke-width="3"/>${res(120, 40, true)}${gnd(120, 92)}
<path d="M120 30H150" stroke="currentColor" stroke-width="2"/><circle cx="14" cy="30" r="3" fill="currentColor"/><circle cx="150" cy="30" r="3" fill="currentColor"/>
${t(10, 54, 'in')}${t(44, 58, 'C', 'middle')}${t(136, 66, 'R')}${t(156, 34, 'out')}
<path d="M40 90H310M40 90V218" stroke="currentColor" stroke-opacity=".5"/>
<path d="${bode(true)}" transform="translate(0 60)" fill="none" stroke="${C}" stroke-width="3"/>
<path d="M175 90V218" stroke="${O}" stroke-dasharray="4 4"/>${t(175, 228, 'f_c', 'middle', O)}${t(34, 94, '0 dB', 'end', 'currentColor', 9)}${t(80, 200, '+20 dB/decade', 'start', C, 11)}</svg>` },

'e-rlc': { cap: r`Series RLC resonance: at $f_0=1/(2\pi\sqrt{LC})$ the reactances of L and C cancel and the current peaks. The higher the Q, the sharper the peak.`, svg: `
<svg viewBox="0 0 330 200" role="img" aria-label="Resonance curves for two quality factors">
<path d="M30 170H310M30 170V20" stroke="currentColor" stroke-opacity=".5"/>
${[[10, C, 3], [3, O, 2.2]].map(([Q, col, w]) => { const p = []; for (let i = 0; i <= 120; i++) { const x = 0.3 + i * 1.4 / 120, a = 1 / Math.sqrt(1 + Q * Q * (x - 1 / x) ** 2); p.push(`${(30 + (x - 0.3) / 1.4 * 280).toFixed(1)} ${(170 - a * 140).toFixed(1)}`); } return `<path d="M${p.join('L')}" fill="none" stroke="${col}" stroke-width="${w}"/>`; }).join('')}
<path d="M170 20V170" stroke="currentColor" stroke-dasharray="3 4" stroke-opacity=".6"/>${t(170, 186, 'f₀', 'middle')}${t(306, 186, 'f', 'end')}
${t(196, 44, 'Q = 10', 'start', C)}${t(232, 120, 'Q = 3', 'start', O)}${t(36, 32, 'current')}</svg>` },

'e-psu': { cap: 'A linear power supply: transformer (lower AC voltage), bridge rectifier (fold the negative halves up), capacitor (smooth), regulator (clean, stable DC).', svg: `
<svg viewBox="0 0 340 210" role="img" aria-label="Linear power supply chain">
<g fill="${C}" fill-opacity=".1" stroke="${C}" stroke-width="2"><rect x="8" y="20" width="70" height="40" rx="8"/><rect x="92" y="20" width="70" height="40" rx="8"/><rect x="176" y="20" width="70" height="40" rx="8"/><rect x="260" y="20" width="72" height="40" rx="8"/></g>
${t(43, 44, 'transformer', 'middle', 'currentColor', 10)}${t(127, 44, 'bridge', 'middle', 'currentColor', 11)}${t(211, 44, 'capacitor', 'middle', 'currentColor', 11)}${t(296, 44, 'regulator', 'middle', 'currentColor', 11)}
<g fill="none" stroke-width="2.4">
<path d="M8 130C18 95 28 95 38 130S58 165 68 130" stroke="currentColor"/>
<path d="M92 160C102 120 112 120 122 160C132 120 142 120 152 160" stroke="${O}"/>
<path d="M176 160C181 132 186 122 191 122L206 130L206 130C209 122 214 122 221 122L236 130" stroke="${B}"/>
<path d="M260 132H332" stroke="${C}"/></g>
<path d="M176 160V170M260 160V170" stroke="currentColor" stroke-opacity=".3"/>
${t(38, 190, '230 V AC', 'middle', 'currentColor', 11)}${t(122, 190, 'pulsing DC', 'middle', O, 11)}${t(206, 190, 'DC + ripple', 'middle', B, 11)}${t(296, 190, 'clean 5 V', 'middle', C, 11)}</svg>` },

'e-thevenin': { cap: 'Thévenin: seen from two terminals, any linear circuit of sources and resistors behaves like one voltage source in series with one resistor.', svg: `
<svg viewBox="0 0 330 170" role="img" aria-label="Thevenin equivalent">
<rect x="10" y="30" width="110" height="100" rx="10" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-dasharray="5 4"/>
${t(65, 76, 'any linear', 'middle')}${t(65, 92, 'circuit', 'middle')}
<path d="M120 50H140M120 110H140" stroke="currentColor" stroke-width="2"/><circle cx="140" cy="50" r="3" fill="currentColor"/><circle cx="140" cy="110" r="3" fill="currentColor"/>
${t(160, 86, '≡', 'middle', 'currentColor', 22)}
<circle cx="200" cy="80" r="18" fill="none" stroke="currentColor" stroke-width="2"/>${t(200, 76, '+', 'middle')}${t(200, 92, '−', 'middle')}
<path d="M200 62V50H230M270 50H300M200 98V110H300" stroke="currentColor" stroke-width="2" fill="none"/>${res(230, 50)}
<circle cx="300" cy="50" r="3" fill="currentColor"/><circle cx="300" cy="110" r="3" fill="currentColor"/>
${t(200, 138, 'V_th', 'middle', C)}${t(250, 34, 'R_th', 'middle', C)}</svg>` }
});

LEARN.addPack({
  id: 'electronics-2', subject: 'electronics', module: 2, title: 'AC circuits and impedance', level: 'L1',
  lessons: [
  { id: 'e2-01', title: 'Phasors: sine waves as complex numbers', body: r`
Linear circuits driven by a sine wave respond with sine waves **of the same frequency**; only the amplitude and the phase change. So we only need to track two numbers, which a complex number does perfectly.

Write $v(t)=V_0\cos(\omega t+\varphi)=\operatorname{Re}\big(\underline V\,e^{j\omega t}\big)$ with the **phasor** $\underline V=V_0e^{j\varphi}$, and $\omega=2\pi f$. Electronics uses $j$ for $\sqrt{-1}$, because $i$ already means current.

[[fig:e-phasor]]

Calculus becomes algebra: differentiating multiplies by $j\omega$, integrating divides by $j\omega$. Multiplying by $j$ rotates a phasor by $+90°$.

The **phase** says how much one signal is ahead of another: in a capacitor the current **leads** the voltage by 90°; in an inductor it **lags** by 90°; in a resistor they are in phase.

**Key idea:** at one frequency, a sine wave is just a complex number: magnitude and angle.`,
    qs: [
      { q: r`In phasor notation, taking the time derivative of a sinusoidal signal amounts to…`, c: [r`multiplying by $j\omega$`, r`dividing by $j\omega$`, r`multiplying by $\omega^2$`, 'taking the complex conjugate'],
        a: 0, why: r`$\frac{d}{dt}e^{j\omega t}=j\omega\,e^{j\omega t}$.` },
      { q: 'In a capacitor driven by a sine wave, the current…', c: ['leads the voltage by 90°', 'lags the voltage by 90°', 'is in phase with the voltage', 'is in antiphase (180°)'],
        a: 0, why: r`$i=C\,dv/dt$: the current peaks when the voltage changes fastest, a quarter period earlier.` },
      { q: 'Why do engineers write j instead of i for √−1?', c: ['because i already denotes current', 'because j is a different number', 'because i is reserved for inductance', 'it is a European convention only'],
        a: 0, why: 'Pure notation: j² = −1 exactly like i² = −1.' }
    ] },

  { id: 'e2-02', title: 'Impedance', body: r`
**Impedance** $Z$ generalizes resistance to AC: $\underline V=Z\,\underline I$, with $Z$ a complex number in ohms.

$$Z_R=R$$
$$Z_C=\frac{1}{jC\omega}$$
$$Z_L=jL\omega$$

Its real part is the **resistance**; its imaginary part is the **reactance** $X$. The magnitude $|Z|$ gives the ratio of amplitudes, its argument the phase shift.

The frequency dependence is the heart of AC electronics:

- a capacitor is an **open circuit at DC** ($|Z_C|\to\infty$) and a **short at high frequency**;
- an inductor is a **short at DC** and an **open circuit at high frequency**.

Numbers: $1$ µF at 1 kHz has $|Z_C|=1/(2\pi\cdot10^3\cdot10^{-6})\approx159\ \Omega$; 10 mH at 1 kHz has $|Z_L|\approx63\ \Omega$.

All DC tools (series, parallel, dividers, Kirchhoff) still work with impedances, in complex arithmetic.

**Key idea:** capacitors pass high frequencies, inductors pass low ones.`,
    qs: [
      { q: 'The impedance magnitude of a 1 µF capacitor at 1 kHz is about…', c: ['159 Ω', '1 kΩ', '6.3 kΩ', '1.6 Ω'],
        a: 0, why: r`$1/(2\pi fC)=1/(6.28\times10^{-3})\approx159\ \Omega$.` },
      { q: 'If the frequency doubles, the impedance of an inductor…', c: ['doubles', 'halves', 'stays the same', 'is multiplied by 4'],
        a: 0, why: r`$|Z_L|=L\omega$ grows linearly with frequency.` },
      { q: 'At very high frequency, a capacitor behaves like…', c: ['a short circuit', 'an open circuit', 'a resistor of value C', 'an inductor'],
        a: 0, why: r`$|Z_C|=1/(C\omega)\to0$.` }
    ] },

  { id: 'e2-03', title: 'Combining impedances: the RC circuit', body: r`
Series impedances add, parallel admittances ($1/Z$) add, exactly as for resistors, but in complex numbers.

A resistor and a capacitor in series: $Z=R+\dfrac{1}{jC\omega}=R-jX_C$, with $X_C=1/(C\omega)$. Then
$$|Z|=\sqrt{R^2+X_C^2},$$
$$\varphi=-\arctan\frac{X_C}{R}.$$

The voltages across R and C are **not** in phase, so they do not add as plain numbers: with 3 V across R and 4 V across C, the source provides $\sqrt{3^2+4^2}=5$ V, not 7 V. A multimeter on each part would surprise you.

When $X_C=R$, the two contributions are equal, the phase is $-45°$ and $|Z|=R\sqrt2$. The frequency where this happens, $f=1/(2\pi RC)$, will be the **cut-off frequency** of RC filters.

**Key idea:** in AC, voltages add as vectors.`,
    qs: [
      { q: 'An R and a C in series: 3 V (RMS) across R, 4 V across C. The source voltage is…', c: ['5 V', '7 V', '1 V', '12 V'],
        a: 0, why: 'The two voltages are 90° apart, so they add like perpendicular vectors.' },
      { q: r`For a series RC with $X_C=R$, the magnitude of the impedance is…`, c: [r`$R\sqrt2$`, r`$2R$`, r`$R$`, r`$R/\sqrt2$`],
        a: 0, why: r`$\sqrt{R^2+R^2}$.` },
      { q: 'Two impedances Z₁ and Z₂ in parallel are equivalent to…', c: [r`$Z_1Z_2/(Z_1+Z_2)$`, r`$Z_1+Z_2$`, r`$\sqrt{Z_1Z_2}$`, r`$|Z_1|+|Z_2|$`],
        a: 0, why: 'Same formula as for resistors, with complex numbers.' }
    ] },

  { id: 'e2-04', title: 'Decibels and Bode plots', body: r`
Gains spanning many orders of magnitude are expressed on a log scale, in **decibels**:
$$G_{\text{dB}}=20\log_{10}\frac{V_{out}}{V_{in}}=10\log_{10}\frac{P_{out}}{P_{in}}.$$
(20 for amplitudes, 10 for powers, since power goes as amplitude squared.)

Values to know by heart:

- ×10 in amplitude = **+20 dB**; ×100 = +40 dB; ÷10 = −20 dB;
- ×2 in power = **+3 dB**;
- **−3 dB** = amplitude × $1/\sqrt2\approx0.707$ = half the power.

Gains in cascade **add** in dB. Absolute levels use a reference: dBm is relative to 1 mW, so 0 dBm = 1 mW, 10 dBm = 10 mW, −30 dBm = 1 µW (as on an optical power meter).

A **Bode plot** shows gain in dB and phase against frequency on a log axis. Straight-line asymptotes make filters easy to sketch.

**Key idea:** dB turns multiplication into addition.`,
    qs: [
      { q: 'A voltage gain of 40 dB means the amplitude is multiplied by…', c: ['100', '40', '10 000', '4'],
        a: 0, why: r`$20\log_{10}(100)=40$.` },
      { q: 'At −3 dB, the output power is…', c: ['half the input power', 'a third of the input power', '0.707 times the input power', 'a tenth of the input power'],
        a: 0, why: r`The amplitude is multiplied by $1/\sqrt2$, so the power by $1/2$.` },
      { q: 'A 20 dB amplifier followed by a −6 dB attenuator gives an overall gain of…', c: ['14 dB', '26 dB', '−120 dB', '3.3 dB'],
        a: 0, why: 'In decibels, gains in cascade simply add.' }
    ] },

  { id: 'e2-05', title: 'The RC low-pass filter', body: r`
Take the output across the capacitor of a series RC: a voltage divider with impedances,
$$\begin{aligned}H(j\omega)&=\frac{V_{out}}{V_{in}}=\frac{Z_C}{R+Z_C}\\&=\frac{1}{1+jRC\omega}.\end{aligned}$$

[[fig:e-lowpass]]

- Well below $f_c=\dfrac{1}{2\pi RC}$: $H\approx1$, signals pass.
- At $f_c$: $|H|=1/\sqrt2$ (**−3 dB**), phase $-45°$.
- Well above: $|H|\approx f_c/f$, falling **20 dB per decade** (6 dB per octave), phase towards $-90°$.

Example: $R=1.6$ kΩ and $C=100$ nF give $f_c\approx1$ kHz; a 10 kHz component is attenuated about 10 times (−20 dB).

The time-domain twin: the step response is the familiar charging curve with $\tau=RC$, and $f_c=1/(2\pi\tau)$. Uses: removing high-frequency noise, anti-aliasing before an ADC, smoothing a PWM signal into a DC level.

**Key idea:** one R, one C, one corner frequency $1/(2\pi RC)$.`,
    qs: [
      { q: 'R = 1.6 kΩ, C = 100 nF. The cut-off frequency is about…', c: ['1 kHz', '10 kHz', '160 Hz', '6.3 kHz'],
        a: 0, why: r`$1/(2\pi\times1600\times10^{-7})\approx995$ Hz.` },
      { q: 'Well above its cut-off frequency, a first-order low-pass filter falls by…', c: ['20 dB per decade', '3 dB per decade', '40 dB per decade', '10 dB per decade'],
        a: 0, why: r`$|H|\approx f_c/f$: ten times the frequency, a tenth of the amplitude.` },
      { q: 'At the cut-off frequency of an RC low-pass, the output lags the input by…', c: ['45°', '90°', '0°', '180°'],
        a: 0, why: r`$\arg\frac{1}{1+j}=-45°$.` }
    ] },

  { id: 'e2-06', title: 'High-pass and band-pass filters', body: r`
Swap R and C, and take the output across R:
$$H=\frac{R}{R+Z_C}=\frac{jRC\omega}{1+jRC\omega}.$$

[[fig:e-highpass]]

It blocks DC, attenuates low frequencies at +20 dB per decade, and passes everything above $f_c=1/(2\pi RC)$. The everyday version is the **coupling capacitor** between two amplifier stages: it removes the DC offset and lets the signal through. Pick $f_c$ well below the lowest frequency you care about (e.g. 20 Hz for audio).

Chaining a high-pass and a low-pass gives a **band-pass**: it keeps a range of frequencies between two corners.

First-order filters are gentle. Steeper ones (−40, −60 dB/decade…) need more reactive elements or active circuits with op-amps (Butterworth, Chebyshev designs).

**Key idea:** where you take the output decides which frequencies survive.`,
    qs: [
      { q: 'A coupling capacitor between two amplifier stages forms, with the next stage’s input resistance…', c: ['a high-pass filter that blocks DC', 'a low-pass filter that blocks AC', 'a resonant circuit', 'a rectifier'],
        a: 0, why: 'Series C, then R to ground: high-pass. It removes the DC level and keeps the signal.' },
      { q: 'An RC high-pass filter with f_c = 100 Hz attenuates a 10 Hz signal by about…', c: ['20 dB', '3 dB', '40 dB', '0 dB'],
        a: 0, why: 'One decade below the corner: −20 dB.' },
      { q: 'How do you make a simple band-pass filter?', c: ['chain a high-pass and a low-pass', 'put two low-pass filters in series', 'use a single resistor', 'remove the capacitor from a low-pass'],
        a: 0, why: 'The high-pass sets the lower edge, the low-pass the upper one.' }
    ] },

  { id: 'e2-07', title: 'Resonance: the RLC circuit', body: r`
In a series RLC, the reactances of L and C have opposite signs: $Z=R+j\big(L\omega-\frac{1}{C\omega}\big)$. They cancel at the **resonance frequency**
$$f_0=\frac{1}{2\pi\sqrt{LC}},$$
where $Z=R$ is minimal and the current peaks.

[[fig:e-rlc]]

The **quality factor** $Q=\dfrac{1}{R}\sqrt{\dfrac{L}{C}}$ sets the sharpness: the bandwidth (−3 dB width) is $\Delta f=f_0/Q$. At resonance, the voltages across L and C are $Q$ times the source voltage, in antiphase.

Example: $L=10$ µH and $C=100$ pF resonate at about 5 MHz.

This is the same physics as a mass on a spring, a pendulum, or an optical microring: energy sloshing between two stores, losses setting $Q$. Uses: radio tuning, oscillators, wireless power, filters.

**Key idea:** $f_0=1/(2\pi\sqrt{LC})$ and bandwidth $=f_0/Q$.`,
    qs: [
      { q: 'L = 10 µH, C = 100 pF. The resonance frequency is about…', c: ['5 MHz', '50 MHz', '500 kHz', '16 MHz'],
        a: 0, why: r`$\sqrt{LC}=\sqrt{10^{-15}}\approx3.16\times10^{-8}$ s, so $f_0\approx1/(2\pi\times3.16\times10^{-8})\approx5$ MHz.` },
      { q: 'At resonance, the impedance of a series RLC circuit is…', c: ['just R (minimal)', 'infinite', 'zero', r`$\sqrt{L/C}$`],
        a: 0, why: 'The inductive and capacitive reactances cancel exactly.' },
      { q: 'A resonator at 10 MHz with Q = 50 has a bandwidth of…', c: ['200 kHz', '500 MHz', '50 kHz', '10 MHz'],
        a: 0, why: r`$\Delta f=f_0/Q=10^7/50$.` }
    ] },

  { id: 'e2-08', title: 'AC power and power factor', body: r`
With voltage and current shifted by a phase $\varphi$, the average power delivered is
$$P=V_{\text{rms}}I_{\text{rms}}\cos\varphi.$$
$\cos\varphi$ is the **power factor**.

- A resistor: $\varphi=0$, all the power is used (**active power**, watts).
- An ideal capacitor or inductor: $\varphi=\pm90°$, energy flows in and back out each cycle, average zero (**reactive power**, var).
- The product $V_{\text{rms}}I_{\text{rms}}$ is the **apparent power** (VA): what the wires and transformers must carry.

Example: 230 V, 2 A, power factor 0.8 deliver 368 W of real power, though the line carries 460 VA.

Motors and old fluorescent lamps are inductive and lower the power factor; utilities charge for it, so capacitors are added to compensate. Electronic power supplies include power-factor correction for the same reason.

**Key idea:** only the in-phase part of the current does work.`,
    qs: [
      { q: '230 V RMS, 2 A RMS, power factor 0.8. Real power?', c: ['368 W', '460 W', '575 W', '288 W'],
        a: 0, why: r`$230\times2\times0.8$. 460 VA is the apparent power.` },
      { q: 'The average power absorbed by an ideal capacitor in AC is…', c: ['zero', r`$V_{\text{rms}}I_{\text{rms}}$`, 'equal to its reactive power', 'infinite'],
        a: 0, why: 'It stores energy for a quarter cycle and gives it back the next quarter.' },
      { q: 'Why do utilities care about a low power factor?', c: ['more current flows (and heats the lines) for the same useful power', 'it raises the mains frequency', 'it lowers the voltage to zero', 'it makes meters run backwards'],
        a: 0, why: r`For a given $P$, $I=P/(V\cos\varphi)$ grows as $\cos\varphi$ falls.` }
    ] },

  { id: 'e2-09', title: 'Transformers', body: r`
Two coils sharing a magnetic core: the AC flux created by the primary induces a voltage in the secondary. For an ideal transformer with turns $N_1$, $N_2$:
$$\frac{V_2}{V_1}=\frac{N_2}{N_1},\qquad \frac{I_2}{I_1}=\frac{N_1}{N_2},$$
so power is conserved: $V_1I_1=V_2I_2$. Real ones reach 95–99 % efficiency.

A transformer also **transforms impedances**: a load $Z$ on the secondary looks like $Z\,(N_1/N_2)^2$ from the primary. An 8 Ω speaker behind a 10:1 transformer looks like 800 Ω: this is how old tube amplifiers matched their output.

Other roles: **galvanic isolation** (no electrical connection between the two sides, essential for safety from mains), stepping voltage up for long-distance transmission (less current, far lower $RI^2$ losses), and signal coupling.

Transformers need **changing** flux: they do nothing with DC.

**Key idea:** turns ratio sets voltage; its square sets impedance.`,
    qs: [
      { q: 'A 230 V to 12 V transformer has a turns ratio N₁/N₂ of about…', c: ['19', '0.05', '230', '12'],
        a: 0, why: r`$230/12\approx19$ turns on the primary for each turn on the secondary.` },
      { q: 'An 8 Ω load behind a 10:1 step-down transformer looks, from the primary, like…', c: ['800 Ω', '80 Ω', '0.08 Ω', '8 Ω'],
        a: 0, why: r`Impedances scale with the square of the turns ratio: $8\times10^2$.` },
      { q: 'Why is electricity transmitted over long distances at very high voltage?', c: ['less current for the same power, so far lower resistive losses', 'high voltage travels faster', 'transformers only work at high voltage', 'to reduce the frequency'],
        a: 0, why: r`Losses go as $RI^2$; ten times the voltage means a hundred times less loss.` }
    ] },

  { id: 'e2-10', title: 'Thévenin, Norton and maximum power transfer', body: r`
Seen from two terminals, any linear circuit made of sources and resistors (or impedances) is equivalent to:

- **Thévenin**: one voltage source $V_{th}$ in series with $R_{th}$;
- **Norton**: one current source $I_N$ in parallel with $R_{th}$, with $V_{th}=R_{th}I_N$.

[[fig:e-thevenin]]

Recipe: $V_{th}$ is the open-circuit voltage; $R_{th}$ is the resistance seen between the terminals with sources turned off (voltage sources shorted, current sources opened). Example: a divider of two 1 kΩ resistors from 12 V gives $V_{th}=6$ V and $R_{th}=500\ \Omega$.

This is what "output impedance" and "input impedance" mean on datasheets.

**Maximum power transfer**: a load receives the most power when $R_L=R_{th}$ (for AC impedances, the complex conjugate). Efficiency is then only 50 %, so power systems avoid it, but RF and signal chains use **matching** (often 50 Ω) to avoid reflections and get the most signal.

**Key idea:** any linear circuit = one source + one resistor.`,
    qs: [
      { q: 'Two 1 kΩ resistors divide 12 V. Seen from the middle node, V_th and R_th are…', c: ['6 V and 500 Ω', '12 V and 2 kΩ', '6 V and 2 kΩ', '6 V and 1 kΩ'],
        a: 0, why: 'Open-circuit voltage 6 V; with the source shorted, the two resistors are in parallel.' },
      { q: 'To compute R_th, an ideal voltage source is replaced by…', c: ['a short circuit', 'an open circuit', 'its internal capacitance', 'a 50 Ω resistor'],
        a: 0, why: 'A zero voltage source has zero resistance; an ideal current source is replaced by an open circuit.' },
      { q: 'A load receives maximum power from a source of internal resistance R_th when…', c: ['R_L = R_th', 'R_L is as small as possible', 'R_L is as large as possible', 'R_L = 2 R_th'],
        a: 0, why: 'Maximum power transfer theorem; efficiency is then 50 %.' }
    ] },

  { id: 'e2-11', title: 'From AC to DC: power supplies', body: r`
A classic linear power supply:

[[fig:e-psu]]

1. a **transformer** lowers 230 V AC and isolates from the mains;
2. a **bridge rectifier** (four diodes) folds negative half-cycles up: a pulsing DC at twice the mains frequency (100 Hz in Europe), minus two diode drops;
3. a **reservoir capacitor** charges at each peak and feeds the load in between. The remaining **ripple** is about
$$\Delta V\approx\frac{I}{2fC}$$
for full-wave rectification (0.5 A, 50 Hz, 2200 µF: about 2.3 V);
4. a **regulator** (like the 7805 for 5 V) removes the ripple and holds the output constant, burning the excess voltage as heat.

Modern chargers are **switch-mode** supplies: they chop the voltage at tens of kHz to MHz, so transformers and capacitors become tiny and efficiency exceeds 90 %, at the price of more complexity and some electrical noise.

**Key idea:** transform, rectify, smooth, regulate.`,
    qs: [
      { q: 'Full-wave rectified 50 Hz mains has a ripple frequency of…', c: ['100 Hz', '50 Hz', '25 Hz', '0 Hz (it is DC)'],
        a: 0, why: 'Both half-cycles become positive bumps: two per mains period.' },
      { q: '0.5 A load, full-wave 50 Hz, 2200 µF reservoir capacitor. Ripple about…', c: ['2.3 V', '0.23 V', '23 V', '4.5 V'],
        a: 0, why: r`$0.5/(2\times50\times2.2\times10^{-3})\approx2.3$ V.` },
      { q: 'Why are switch-mode supplies so much smaller than linear ones?', c: ['at high switching frequency, the transformer and capacitors can be tiny', 'they need no capacitors at all', 'they work without any transformer or coil', 'they run directly on DC from the mains'],
        a: 0, why: 'Magnetic and capacitive components shrink as the frequency rises.' }
    ] },

  { id: 'e2-12', title: 'Signals in the frequency domain', body: r`
Any periodic signal is a sum of sine waves: a fundamental at $f$ and **harmonics** at $2f, 3f, \dots$ (Fourier series). A square wave, for example, contains only odd harmonics, with amplitudes $1, \tfrac13, \tfrac15, \dots$ of the fundamental.

Because circuits made of R, L and C are **linear**, you can study what they do to each sine separately and add the results. That is why impedances and Bode plots are so powerful: they describe a circuit's response to *any* signal.

Consequences you can observe:

- a low-pass filter rounds the edges of a square wave (it removes the high harmonics);
- a sharp edge contains high frequencies, so fast digital signals behave like RF;
- a **spectrum analyser** or an oscilloscope's FFT shows the amplitude of each frequency component.

Nonlinear components (diodes, overdriven amplifiers) create new frequencies: harmonics and intermodulation products. Sometimes a nuisance (distortion), sometimes the point (mixers, frequency multipliers, like four-wave mixing in optics).

**Key idea:** linear circuits treat each frequency independently.`,
    qs: [
      { q: 'A square wave at 1 kHz contains sine components at…', c: ['1, 3, 5, 7… kHz (odd harmonics)', 'only 1 kHz', '1, 2, 3, 4… kHz with equal amplitudes', 'only 2 kHz'],
        a: 0, why: r`Fourier series of a square wave: odd harmonics with amplitudes $1/n$.` },
      { q: 'Passing a square wave through a low-pass filter…', c: ['rounds its edges by removing high harmonics', 'sharpens its edges', 'doubles its frequency', 'turns it into DC exactly'],
        a: 0, why: 'Sharp edges need high-frequency components, which the filter attenuates.' },
      { q: 'A linear circuit fed with sines at 1 kHz and 5 kHz outputs…', c: ['only 1 kHz and 5 kHz, with changed amplitudes and phases', 'also 4 kHz and 6 kHz', 'also 2 kHz and 10 kHz', 'a single frequency of 3 kHz'],
        a: 0, why: 'New frequencies (sums, differences, harmonics) only appear with nonlinear components.' }
    ] }
  ]
});
})();
