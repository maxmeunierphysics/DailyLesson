/* Physics — Module 2: Electromagnetism (L1–L2), ending with light in matter and waveguides. */
'use strict';
(() => {
const r = String.raw;
LEARN.addFigs({
  'rc': { cap: r`Charging a capacitor through a resistor: $V_C=V_0\big(1-e^{-t/\tau}\big)$ with $\tau=RC$. After one $\tau$, 63 %; after $5\tau$, more than 99 %.`, svg: `
<svg viewBox="0 0 320 190" role="img" aria-label="RC charging curve">
<path d="M40 160H300M40 160V20" stroke="currentColor" stroke-opacity=".5"/>
<path d="M40 40H300" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".5"/>
<path d="M40 160C70 110 95 85 120 76S190 48 300 41" fill="none" stroke="#e0672a" stroke-width="3"/>
<path d="M90 160V84M40 84H90" stroke="currentColor" stroke-dasharray="3 3"/>
<circle cx="90" cy="84" r="4" fill="#e0672a"/>
<text x="84" y="176" font-size="12" fill="currentColor">τ</text><text x="2" y="88" font-size="11" fill="currentColor">0.63V₀</text>
<text x="18" y="44" font-size="11" fill="currentColor">V₀</text><text x="282" y="176" font-size="12" fill="currentColor">t</text>
<text x="150" y="110" font-size="12" fill="currentColor">capacitor voltage</text></svg>` },
  'wire': { cap: 'The magnetic field of a straight current circles the wire (right-hand rule: thumb along the current, fingers along the field) and falls off as 1/r.', svg: `
<svg viewBox="0 0 320 200" role="img" aria-label="Magnetic field circles around a wire">
<defs><marker id="pa1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2f5bd3"/></marker></defs>
<ellipse cx="160" cy="110" rx="40" ry="14" fill="none" stroke="#2f5bd3" stroke-width="2"/>
<ellipse cx="160" cy="110" rx="80" ry="28" fill="none" stroke="#2f5bd3" stroke-width="1.6" stroke-opacity=".7"/>
<ellipse cx="160" cy="110" rx="125" ry="44" fill="none" stroke="#2f5bd3" stroke-width="1.2" stroke-opacity=".45"/>
<path d="M150 124L152 124" stroke="#2f5bd3" marker-end="url(#pa1)"/><path d="M135 138L140 138" stroke="#2f5bd3" marker-end="url(#pa1)"/>
<path d="M160 190V18" stroke="#e0672a" stroke-width="5"/><path d="M152 30L160 12L168 30Z" fill="#e0672a"/>
<text x="172" y="24" font-size="13" fill="#e0672a">I</text><text x="214" y="70" font-size="13" fill="#2f5bd3">B = μ₀I / 2πr</text></svg>` },
  'fiber': { cap: r`In a waveguide or fibre, light in the core (index $n_1$) hits the cladding ($n_2<n_1$) beyond the critical angle and is totally reflected, again and again.`, svg: `
<svg viewBox="0 0 320 170" role="img" aria-label="Total internal reflection in an optical fibre">
<rect x="10" y="20" width="300" height="130" rx="6" fill="#2f5bd3" fill-opacity=".08" stroke="currentColor" stroke-opacity=".3"/>
<rect x="10" y="55" width="300" height="60" fill="#2f5bd3" fill-opacity=".2"/>
<path d="M10 85L60 55L120 115L180 55L240 115L300 55" fill="none" stroke="#e0672a" stroke-width="2.5"/>
<path d="M60 55v-14M120 115v14" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="20" y="40" font-size="12" fill="currentColor">cladding n₂</text><text x="20" y="74" font-size="12" fill="currentColor">core n₁ &gt; n₂</text>
<text x="20" y="142" font-size="12" fill="currentColor">cladding n₂</text><text x="160" y="40" font-size="12" fill="currentColor">θ &gt; θc : total reflection</text></svg>` }
});
LEARN.addPack({
  id: 'physics-2', subject: 'physics', module: 2, title: 'Electromagnetism', level: 'L1–L2',
  lessons: [
  { id: 'p2-01', title: 'Electric potential', body: r`
The electrostatic field derives from a scalar **potential** $V$ (in volts):
$$\vec E=-\nabla V,$$
and for a point charge
$$V(r)=\frac{1}{4\pi\varepsilon_0}\frac{q}{r}.$$

The field points from high to low potential, perpendicular to the **equipotential surfaces**.

A charge $q$ has potential energy $qV$. Moving it from A to B, the field does work $q(V_A-V_B)$, whatever the path.

An electron accelerated through $1$ V gains $1\ \text{eV}=1.6\times10^{-19}$ J, the natural energy unit of atomic and solid-state physics.

Numbers to remember: $\dfrac{1}{4\pi\varepsilon_0}\approx9\times10^9\ \text{N·m}^2\text{C}^{-2}$; a charge of 1 nC creates about 9 V at 1 m.

**Key idea:** potential is to the field what height is to slope.`,
    qs: [
      { q: 'The potential 1 m from a point charge of 1 nC is about…', c: ['9 V', '0.9 V', '90 V', '9 kV'],
        a: 0, why: r`$V=9\times10^9\times10^{-9}/1=9$ V.` },
      { q: 'The electric field points…', c: ['from high to low potential', 'from low to high potential', 'along the equipotentials', 'towards the larger charge'],
        a: 0, why: r`$\vec E=-\nabla V$: it points down the potential slope, perpendicular to equipotentials.` },
      { q: 'An electron crosses a potential difference of 1 V. Its kinetic energy grows by…', c: ['1 eV ≈ 1.6 × 10⁻¹⁹ J', '1 J', '1.6 × 10⁻¹⁹ eV', '9.1 × 10⁻³¹ J'],
        a: 0, why: 'That is the definition of the electronvolt.' }
    ] },

  { id: 'p2-02', title: 'Capacitors', body: r`
A capacitor stores charge $\pm Q$ on two conductors at potential difference $V$: $Q=CV$. For a parallel-plate capacitor of area $A$ and gap $d$ filled with a dielectric of relative permittivity $\varepsilon_r$:
$$C=\frac{\varepsilon_0\varepsilon_rA}{d}.$$

The stored energy is $U=\tfrac12CV^2=\tfrac{Q^2}{2C}$. It lives in the field, with energy density $\tfrac12\varepsilon_0\varepsilon_rE^2$.

Combinations:

- **parallel**: capacitances add, $C=C_1+C_2$;
- **series**: $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}$.

A dielectric multiplies $C$ by $\varepsilon_r$: its molecules polarize and partly cancel the field.

**Key idea:** capacitance grows with area and permittivity, shrinks with gap.`,
    qs: [
      { q: 'Doubling the gap of a parallel-plate capacitor…', c: ['halves C', 'doubles C', 'leaves C unchanged', 'divides C by 4'],
        a: 0, why: r`$C\propto1/d$.` },
      { q: 'A 10 µF capacitor charged to 100 V stores…', c: ['0.05 J', '0.5 J', '1 mJ', '5 J'],
        a: 0, why: r`$\tfrac12\times10^{-5}\times100^2=0.05$ J.` },
      { q: 'Two 4 µF capacitors in series give…', c: ['2 µF', '8 µF', '4 µF', '16 µF'],
        a: 0, why: r`$1/C=1/4+1/4$.` }
    ] },

  { id: 'p2-03', title: 'Current, resistance and power', body: r`
Electric **current** is the flow of charge: $I=dQ/dt$, in amperes.

**Ohm's law** for many conductors: $V=RI$. For a wire of length $L$, cross-section $A$ and resistivity $\rho$:
$$R=\rho\frac{L}{A}.$$

Microscopically, an electric field pushes charges, collisions slow them, and they settle at a small **drift velocity** (typically below a millimetre per second in copper), even though signals travel near the speed of light.

A resistor turns electrical energy into heat (Joule effect) at the rate
$$P=VI=RI^2=\frac{V^2}{R}.$$

A 60 W lamp on 230 V draws $I=P/V\approx0.26$ A.

**Key idea:** power = voltage × current.`,
    qs: [
      { q: 'A wire’s length and cross-section are both doubled. Its resistance…', c: ['is unchanged', 'doubles', 'is divided by 2', 'is multiplied by 4'],
        a: 0, why: r`$R=\rho L/A$: the two factors of 2 cancel.` },
      { q: 'A current of 2 A flows through 10 Ω. Dissipated power?', c: ['40 W', '20 W', '5 W', '200 W'],
        a: 0, why: r`$RI^2=10\times4$.` },
      { q: 'Electrons in a copper wire carrying a typical current drift at about…', c: ['less than a millimetre per second', 'the speed of light', 'a few km/s', 'the speed of sound'],
        a: 0, why: 'The drift is slow; what travels fast is the electromagnetic signal along the wire.' }
    ] },

  { id: 'p2-04', title: 'Circuits and the RC time constant', body: r`
**Kirchhoff's laws**: currents entering a node sum to zero (charge conservation); voltages around a loop sum to zero (energy conservation).

Resistors in **series** add; in **parallel**, $\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}$. Two equal resistors in parallel give half the value.

Charging a capacitor $C$ through $R$ from a source $V_0$:
$$V_C(t)=V_0\big(1-e^{-t/\tau}\big),\qquad \tau=RC.$$

[[fig:rc]]

Discharging follows $V_0e^{-t/\tau}$. With $R=1$ kΩ and $C=1$ µF, $\tau=1$ ms. The same exponential governs every first-order system: an RL circuit ($\tau=L/R$), a cooling cup, the photon decay in a cavity.

**Key idea:** $RC$ sets how fast a circuit forgets.`,
    qs: [
      { q: 'Two 10 Ω resistors in parallel are equivalent to…', c: ['5 Ω', '20 Ω', '10 Ω', '0.2 Ω'],
        a: 0, why: r`$1/R=1/10+1/10$.` },
      { q: 'R = 1 kΩ and C = 1 µF. The time constant is…', c: ['1 ms', '1 s', '1 µs', '1 ns'],
        a: 0, why: r`$10^3\times10^{-6}=10^{-3}$ s.` },
      { q: 'After one time constant, a charging capacitor has reached about…', c: ['63 % of its final voltage', '50 %', '37 %', '100 %'],
        a: 0, why: r`$1-e^{-1}\approx0.63$.` }
    ] },

  { id: 'p2-05', title: 'The Lorentz force', body: r`
A charge $q$ moving at $\vec v$ in fields $\vec E$ and $\vec B$ feels
$$\vec F=q\big(\vec E+\vec v\times\vec B\big).$$

The magnetic part is **perpendicular to the velocity**, so it does **no work**: it bends trajectories without changing the speed.

In a uniform field $\vec B$, a charge moving perpendicular to it travels in a circle of radius
$$r=\frac{mv}{|q|B},$$
at the **cyclotron frequency** $\omega_c=|q|B/m$, independent of the speed. This underlies mass spectrometers, cyclotrons and the motion of particles in the Earth's magnetic field.

On a wire of length $L$ carrying current $I$: $\vec F=I\vec L\times\vec B$, the principle of electric motors.

**Key idea:** magnetic forces steer, they do not speed up.`,
    qs: [
      { q: 'A magnetic field acting alone on a moving charge…', c: ['changes its direction but not its speed', 'speeds it up', 'slows it down', 'does work on it'],
        a: 0, why: r`$\vec v\times\vec B\perp\vec v$, so the power $\vec F\cdot\vec v$ is zero.` },
      { q: 'If a charged particle’s speed doubles in a uniform B field, its circle’s radius…', c: ['doubles', 'is unchanged', 'halves', 'is multiplied by 4'],
        a: 0, why: r`$r=mv/(|q|B)$. Its angular frequency, however, does not change.` },
      { q: 'The cyclotron frequency depends on…', c: ['q, B and m only', 'the speed of the particle', 'the radius of the orbit', 'the electric field'],
        a: 0, why: r`$\omega_c=|q|B/m$: faster particles run on bigger circles in the same time.` }
    ] },

  { id: 'p2-06', title: 'Magnetic fields of currents', body: r`
Currents create magnetic fields (Biot–Savart law). **Ampère's law** gives them quickly when there is symmetry:
$$\oint\vec B\cdot d\vec\ell=\mu_0I_{\text{enc}}.$$

**Long straight wire**: field lines are circles around the wire,
$$B=\frac{\mu_0I}{2\pi r}.$$

[[fig:wire]]

**Long solenoid** with $n$ turns per metre: uniform field inside, $B=\mu_0nI$, nearly zero outside.

Two parallel wires carrying currents in the **same** direction **attract**; opposite directions repel. This once defined the ampere.

With $\mu_0\approx4\pi\times10^{-7}$ T·m/A, a 10 A wire gives $20$ µT at 10 cm, comparable to the Earth's field (about 50 µT).

**Key idea:** currents make loops of B; B lines never end.`,
    qs: [
      { q: 'Moving twice as far from a long straight wire, the field is…', c: ['halved', 'divided by 4', 'unchanged', 'doubled'],
        a: 0, why: r`$B\propto1/r$ for an infinite wire.` },
      { q: 'Inside a long solenoid, the magnetic field is…', c: ['uniform, μ₀nI', 'zero', 'strongest near the wires only', 'proportional to 1/r'],
        a: 0, why: 'Ampère’s law on a rectangle half inside, half outside.' },
      { q: 'Two parallel wires carry currents in the same direction. They…', c: ['attract', 'repel', 'feel no force', 'twist around each other'],
        a: 0, why: 'Each wire sits in the other’s field; the force I L × B points towards the other wire.' }
    ] },

  { id: 'p2-07', title: 'Faraday’s law of induction', body: r`
A changing magnetic flux through a circuit induces an electromotive force:
$$\mathcal E=-\frac{d\Phi}{dt},\qquad \Phi=\int\vec B\cdot d\vec A.$$

The flux can change because $B$ changes, the area changes, or the circuit rotates.

**Lenz's law** (the minus sign): the induced current opposes the change that caused it. Push a magnet towards a ring and the ring pushes back; this is energy conservation at work.

Applications: generators (a coil rotating at $\omega$ in a field gives a sinusoidal emf $\propto\omega\sin\omega t$), transformers ($V_2/V_1=N_2/N_1$ for an ideal transformer), induction cooktops, eddy-current brakes.

Example: a flux change of 0.2 Wb in 0.1 s induces 2 V.

**Key idea:** changing B makes E; the induced current fights the change.`,
    qs: [
      { q: 'The flux through a coil drops by 0.2 Wb in 0.1 s. The induced emf is…', c: ['2 V', '0.02 V', '20 V', '0.5 V'],
        a: 0, why: r`$|\Delta\Phi/\Delta t|=0.2/0.1$.` },
      { q: 'A magnet is pushed towards a metal ring. The ring…', c: ['repels the magnet', 'attracts the magnet', 'feels no force', 'heats up without any force'],
        a: 0, why: 'Lenz: the induced current makes a field that opposes the increasing flux, so it repels the approaching magnet.' },
      { q: 'An ideal transformer has 100 primary turns and 1000 secondary turns. With 12 V AC in, you get…', c: ['120 V AC', '1.2 V AC', '12 V DC', '120 V DC'],
        a: 0, why: r`$V_2/V_1=N_2/N_1=10$. Transformers need a changing flux, so they work with AC only.` }
    ] },

  { id: 'p2-08', title: 'Inductance and LC oscillations', body: r`
A coil opposes changes of its own current: $V=L\,\dfrac{dI}{dt}$, with $L$ the **inductance** (henry). It stores energy in its magnetic field:
$$U=\tfrac12LI^2.$$

An RL circuit reaches its final current with time constant $\tau=L/R$.

An **LC circuit** exchanges energy between the capacitor (electric) and the coil (magnetic), exactly like a mass and a spring:
$$\ddot Q+\frac{1}{LC}Q=0,\qquad \omega_0=\frac{1}{\sqrt{LC}}.$$

Adding a resistor makes it a damped oscillator with $Q=\dfrac{1}{R}\sqrt{\dfrac{L}{C}}$ for the series RLC.

With $L=1$ mH and $C=1$ µF: $\omega_0\approx3.2\times10^4$ rad/s, so $f_0\approx5$ kHz.

**Key idea:** L is inertia, 1/C is stiffness: an electrical oscillator.`,
    qs: [
      { q: 'A 2 H inductor carries 3 A. Stored energy?', c: ['9 J', '6 J', '18 J', '3 J'],
        a: 0, why: r`$\tfrac12\times2\times3^2$.` },
      { q: 'L = 10 mH, R = 10 Ω. The RL time constant is…', c: ['1 ms', '100 ms', '0.1 ms', '1 s'],
        a: 0, why: r`$L/R=10^{-2}/10$ s.` },
      { q: 'In an LC circuit, multiplying C by 4 makes the resonance frequency…', c: ['halve', 'double', 'quadruple', 'unchanged'],
        a: 0, why: r`$\omega_0\propto1/\sqrt C$.` }
    ] },

  { id: 'p2-09', title: 'Maxwell’s equations', body: r`
All of classical electromagnetism fits in four equations (in vacuum, with charges $\rho$ and currents $\vec j$):
$$\nabla\cdot\vec E=\frac{\rho}{\varepsilon_0}$$
$$\nabla\cdot\vec B=0$$
$$\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$$
$$\nabla\times\vec B=\mu_0\vec j+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$$

In words: charges are sources of $\vec E$ (Gauss); there are **no magnetic monopoles**; changing $\vec B$ creates a curling $\vec E$ (Faraday); currents **and changing** $\vec E$ create a curling $\vec B$ (Ampère–Maxwell).

Maxwell's **displacement current** $\varepsilon_0\,\partial\vec E/\partial t$ was needed for consistency with charge conservation, for instance across the gap of a charging capacitor. It also predicts electromagnetic waves.

**Key idea:** changing E makes B, changing B makes E: they can sustain each other as a wave.`,
    qs: [
      { q: r`$\nabla\cdot\vec B=0$ expresses that…`, c: ['there are no magnetic monopoles', 'magnetic fields are static', 'currents are conserved', 'B is always zero inside conductors'],
        a: 0, why: 'Magnetic field lines have no source or sink: they close on themselves.' },
      { q: 'Which equation is Faraday’s law?', c: [r`$\nabla\times\vec E=-\partial\vec B/\partial t$`, r`$\nabla\cdot\vec E=\rho/\varepsilon_0$`, r`$\nabla\cdot\vec B=0$`, r`$\nabla\times\vec B=\mu_0\vec j$`],
        a: 0, why: 'Its integral form is the induced emf law.' },
      { q: 'Maxwell added the displacement current mainly to…', c: ['make Ampère’s law consistent with charge conservation', 'explain permanent magnets', 'describe resistance', 'remove magnetic monopoles'],
        a: 0, why: r`Taking the divergence of Ampère's law needs $\nabla\cdot\vec j=-\partial\rho/\partial t$, which the extra term provides.` }
    ] },

  { id: 'p2-10', title: 'Electromagnetic waves', body: r`
In vacuum, Maxwell's equations combine into a wave equation for $\vec E$ and $\vec B$ with speed
$$c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}\approx3.00\times10^8\ \text{m/s}.$$
Maxwell recognized this as the speed of light: **light is an electromagnetic wave**.

A plane wave is **transverse**: $\vec E$, $\vec B$ and the propagation direction $\vec k$ are mutually perpendicular, with $|\vec E|=c|\vec B|$.

Energy flows along the **Poynting vector** $\vec S=\vec E\times\vec B/\mu_0$. For a harmonic wave of amplitude $E_0$, the intensity is
$$I=\tfrac12c\varepsilon_0E_0^2.$$

The spectrum spans radio, microwaves, infrared, visible (400–700 nm), ultraviolet, X and gamma rays, all the same physics at different frequencies.

**Key idea:** light = self-sustaining E and B, at speed $1/\sqrt{\mu_0\varepsilon_0}$.`,
    qs: [
      { q: 'In a plane electromagnetic wave in vacuum…', c: ['E, B and the propagation direction are mutually perpendicular', 'E is parallel to the propagation direction', 'E and B are parallel', 'B is zero'],
        a: 0, why: 'The wave is transverse.' },
      { q: r`In vacuum, $|\vec E|/|\vec B|=\,?$`, c: ['c', '1', 'μ₀', '1/c'],
        a: 0, why: r`From Faraday's law for a plane wave: $kE=\omega B$, so $E/B=\omega/k=c$.` },
      { q: 'If the field amplitude of a light wave doubles, its intensity…', c: ['is multiplied by 4', 'doubles', 'is unchanged', 'is halved'],
        a: 0, why: r`$I\propto E_0^2$.` }
    ] },

  { id: 'p2-11', title: 'Light in matter: refraction', body: r`
In a transparent medium, light travels at $v=c/n$, with $n$ the **refractive index** (about 1.0003 for air, 1.33 for water, 1.45 for silica, 2.0 for silicon nitride, 3.5 for silicon at 1550 nm).

Crossing a boundary, the **frequency stays the same**, so the wavelength becomes $\lambda_0/n$.

**Snell's law**: $n_1\sin\theta_1=n_2\sin\theta_2$.

Going from a denser to a less dense medium ($n_1>n_2$), the ray bends away from the normal. Beyond the **critical angle**
$$\theta_c=\arcsin\frac{n_2}{n_1},$$
there is no transmitted ray: **total internal reflection**. For glass ($n=1.5$) to air, $\theta_c\approx42^\circ$.

**Key idea:** frequency is fixed by the source; speed and wavelength depend on the medium.`,
    qs: [
      { q: 'Light of vacuum wavelength 600 nm enters glass (n = 1.5). Inside the glass, its wavelength is…', c: ['400 nm', '900 nm', '600 nm', '1.5 nm'],
        a: 0, why: r`$\lambda=\lambda_0/n$.` },
      { q: 'When light enters a medium of higher index, what stays the same?', c: ['its frequency', 'its speed', 'its wavelength', 'its direction'],
        a: 0, why: 'The boundary conditions oscillate in step on both sides, so the frequency must match.' },
      { q: 'Total internal reflection can happen when light goes from…', c: ['high index to low index, beyond the critical angle', 'low index to high index', 'any medium at normal incidence', 'air to glass at grazing incidence'],
        a: 0, why: r`$\sin\theta_c=n_2/n_1$ requires $n_2<n_1$.` }
    ] },

  { id: 'p2-12', title: 'Waveguides and optical fibres', body: r`
A **waveguide** confines light in a high-index **core** ($n_1$) surrounded by a lower-index **cladding** ($n_2$), by total internal reflection.

[[fig:fiber]]

Only rays steeper than the critical angle are guided. From air, the acceptance cone is set by the **numerical aperture**
$$\text{NA}=\sin\theta_{\max}=\sqrt{n_1^2-n_2^2}.$$

The wave picture refines this: only discrete **modes** propagate, each with an **effective index** $n_{\text{eff}}$ between $n_2$ and $n_1$. A step-index fibre of core radius $a$ is single-mode when
$$V=\frac{2\pi a}{\lambda}\,\text{NA}<2.405.$$

Telecom fibres use a tiny index contrast (about 0.3 %) and a ≈ 9 µm core; integrated photonics uses high contrast (SiN or Si in silica), allowing sub-micron waveguides and tight bends such as microring resonators.

**Key idea:** high contrast = strong confinement = compact circuits.`,
    qs: [
      { q: 'Core n₁ = 1.47, cladding n₂ = 1.46. The numerical aperture is about…', c: ['0.17', '0.01', '1.0', '0.68'],
        a: 0, why: r`$\sqrt{1.47^2-1.46^2}=\sqrt{0.0293}\approx0.17$.` },
      { q: 'The effective index of a guided mode lies…', c: ['between the cladding and core indices', 'above the core index', 'below the cladding index', 'exactly at the core index'],
        a: 0, why: 'A guided mode travels partly in the core and partly (evanescently) in the cladding.' },
      { q: 'Why can SiN or Si waveguides bend much more tightly than telecom fibres?', c: ['their index contrast with the cladding is much higher', 'they carry less power', 'they use shorter wavelengths only', 'they have no cladding'],
        a: 0, why: 'High contrast keeps the mode confined even in a tight bend, so little light radiates away.' }
    ] }
  ]
});
})();
