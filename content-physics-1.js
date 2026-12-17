/* Physics — Module 1: Foundations (lycée → L1): mechanics, oscillations, waves, E&M, thermodynamics.
   Format: q = question, c = choices, a = index of the correct choice, why = explanation. */
'use strict';
(() => {
const r = String.raw;
LEARN.addPack({
  id: 'physics-1', subject: 'physics', module: 1, title: 'Foundations', level: 'Lycée → L1',
  lessons: [
  { id: 'p1-01', title: 'Units and dimensional analysis', body: r`
Every physical quantity has a **dimension** built from base dimensions: mass $M$, length $L$, time $T$, current $I$, temperature $\Theta$… In SI units: kg, m, s, A, K.

Derived units follow from equations. Force: $F=ma$ gives $1\ \text{N}=1\ \text{kg·m·s}^{-2}$. Energy: $1\ \text{J}=1\ \text{N·m}=1\ \text{kg·m}^2\text{s}^{-2}$.

**Homogeneity**: both sides of an equation, and every term of a sum, must have the same dimension. This catches many errors.

**Dimensional analysis** can even predict laws. The period of a pendulum may depend on its length $L$, mass $m$ and $g$. Writing $T\propto L^\alpha m^\beta g^\gamma$ and matching dimensions gives $\beta=0$, $\alpha=\tfrac12$, $\gamma=-\tfrac12$:
$$T=C\sqrt{L/g}.$$
Only the constant $C$ (here $2\pi$) needs a real calculation.

**Key idea:** check dimensions first; they are free and often reveal the answer's form.`,
    qs: [
      { q: r`Dimensional analysis says the period of a simple pendulum (length $L$, mass $m$, gravity $g$) is proportional to…`, c: [r`$\sqrt{L/g}$`, r`$\sqrt{g/L}$`, r`$\sqrt{mL/g}$`, r`$L/g$`],
        a: 0, why: r`$\sqrt{L/g}$ has dimension $\sqrt{L/(L\,T^{-2})}=T$. No other combination can cancel the mass.` },
      { q: 'The newton (N) in SI base units is…', c: ['kg·m·s⁻²', 'kg·m²·s⁻²', 'kg·m·s⁻¹', 'kg·s⁻²'],
        a: 0, why: r`From $F=ma$: kg × m·s⁻². kg·m²·s⁻² is the joule.` },
      { q: r`With $E$ an energy, $m$ a mass and $p$ a momentum, which expression is a speed?`, c: [r`$\sqrt{E/m}$`, r`$E/m$`, r`$p\,m$`, r`$E\,m$`],
        a: 0, why: r`$E/m$ has dimension $L^2T^{-2}$, so its square root is a speed (as in $E=\tfrac12mv^2$).` }
    ] },

  { id: 'p1-02', title: 'Kinematics', body: r`
Motion is described by the position $\vec r(t)$, the velocity $\vec v=\dfrac{d\vec r}{dt}$ and the acceleration $\vec a=\dfrac{d\vec v}{dt}$.

For **constant acceleration** along one axis:
$$v=v_0+at$$
$$x=x_0+v_0t+\tfrac12at^2$$
$$v^2=v_0^2+2a(x-x_0)$$

**Projectile motion** (no air resistance): horizontal velocity stays constant, vertical acceleration is $-g$. Launched at speed $v_0$ and angle $\theta$ from flat ground, the range is
$$R=\frac{v_0^2\sin 2\theta}{g},$$
maximal at $\theta=45^\circ$. At the top of the trajectory the vertical velocity is zero, so the velocity is horizontal, while the acceleration is still $g$, downwards.

**Key idea:** split vector motion into independent components.`,
    qs: [
      { q: r`A car starts from rest with $a=2\ \text{m/s}^2$. Distance after 5 s?`, c: ['25 m', '10 m', '50 m', '5 m'],
        a: 0, why: r`$x=\tfrac12at^2=\tfrac12\cdot2\cdot25=25$ m.` },
      { q: 'Without air resistance, on flat ground, the range is maximal for a launch angle of…', c: ['45°', '30°', '60°', '90°'],
        a: 0, why: r`$R\propto\sin2\theta$, maximal when $2\theta=90^\circ$.` },
      { q: 'At the top of a projectile’s trajectory, the velocity is…', c: ['horizontal', 'zero', 'vertical', 'pointing downwards'],
        a: 0, why: 'The vertical component is zero there; the horizontal component never changes.' }
    ] },

  { id: 'p1-03', title: 'Newton’s laws', body: r`
1. **Inertia**: in an inertial frame, a body with no net force keeps a constant velocity.
2. **Dynamics**: $\vec F_{\text{net}}=\dfrac{d\vec p}{dt}=m\vec a$ for constant mass.
3. **Action–reaction**: if A pushes on B with $\vec F$, B pushes on A with $-\vec F$. The two forces act on **different bodies**, so they never cancel each other in one body's equation.

Method: isolate a body, draw every force acting on it (free-body diagram), project on well-chosen axes.

Block on a **frictionless incline** of angle $\theta$: along the slope only $mg\sin\theta$ acts, so $a=g\sin\theta$, independent of mass.

**Elevator** accelerating upwards with $a$: the scale pushes with $N$, and $N-mg=ma$, so the scale reads $N=m(g+a)$. You feel heavier.

**Key idea:** one body, all forces on it, then $\sum\vec F=m\vec a$.`,
    qs: [
      { q: r`A block slides on a frictionless incline of angle $\theta$. Its acceleration is…`, c: [r`$g\sin\theta$`, r`$g\cos\theta$`, r`$g\tan\theta$`, r`$g$`],
        a: 0, why: r`The normal force cancels $mg\cos\theta$; along the slope only $mg\sin\theta$ remains.` },
      { q: r`In an elevator accelerating upwards at $a$, a scale under a mass $m$ reads…`, c: [r`$m(g+a)$`, r`$m(g-a)$`, r`$mg$`, r`$ma$`],
        a: 0, why: r`$N-mg=ma$.` },
      { q: 'The two forces of an action–reaction pair act on…', c: ['two different bodies', 'the same body', 'the centre of mass', 'whichever body is lighter'],
        a: 0, why: 'That is why they do not cancel in the equation of motion of a single body.' }
    ] },

  { id: 'p1-04', title: 'Work and energy', body: r`
The **work** of a force along a path is $W=\int\vec F\cdot d\vec\ell$. A force perpendicular to the motion does no work (the normal force on a fixed surface, the magnetic force on a charge).

**Work–energy theorem**: the change in kinetic energy equals the total work,
$$\Delta\Big(\tfrac12mv^2\Big)=W_{\text{total}}.$$

A force is **conservative** if its work does not depend on the path. Then it derives from a potential energy, $\vec F=-\nabla U$:

- gravity near the ground: $U=mgh$;
- spring of stiffness $k$: $U=\tfrac12kx^2$.

With only conservative forces, mechanical energy $E=K+U$ is conserved. A body falling from rest through height $h$ reaches $v=\sqrt{2gh}$, whatever its mass.

**Key idea:** energy conservation skips the details of the trajectory.`,
    qs: [
      { q: r`An object falls from rest through a height $h$ (no friction). Its speed is…`, c: [r`$\sqrt{2gh}$`, r`$2gh$`, r`$\sqrt{gh}$`, r`$\sqrt{2h/g}$`],
        a: 0, why: r`$mgh=\tfrac12mv^2$. Note $\sqrt{2h/g}$ is the fall time, not the speed.` },
      { q: r`A spring with $k=200$ N/m is compressed by 10 cm. Stored energy?`, c: ['1 J', '10 J', '20 J', '2 J'],
        a: 0, why: r`$\tfrac12\cdot200\cdot0.1^2=1$ J.` },
      { q: 'A block slides on a fixed table. The work done by the normal force is…', c: ['zero', 'positive', 'negative', 'equal to the work of gravity'],
        a: 0, why: 'The normal force is perpendicular to the displacement.' }
    ] },

  { id: 'p1-05', title: 'Momentum and collisions', body: r`
Momentum: $\vec p=m\vec v$. For a system with no net external force, **total momentum is conserved**. This holds in every collision, elastic or not.

**Kinetic energy** is conserved only in **elastic** collisions.

- 1D elastic collision between equal masses, one at rest: the moving body stops and the other leaves with its velocity (Newton's cradle).
- **Perfectly inelastic** collision (bodies stick together):
$$v_f=\frac{m_1v_1+m_2v_2}{m_1+m_2},$$
and some kinetic energy is lost to heat and deformation.

Example: 2 kg at 3 m/s hits 1 kg at rest and they stick: $v_f=\tfrac{6}{3}=2$ m/s. Kinetic energy goes from 9 J to 6 J.

**Key idea:** in a collision, always conserve momentum; conserve kinetic energy only if the collision is elastic.`,
    qs: [
      { q: 'Elastic head-on collision of two equal masses, one at rest. After the collision…', c: ['the moving one stops and the other moves at the initial speed', 'both move at half the initial speed', 'both stop', 'they bounce back at the same speed'],
        a: 0, why: 'This is the only solution conserving both momentum and kinetic energy (besides no collision at all).' },
      { q: 'A 2 kg body at 3 m/s sticks to a 1 kg body at rest. Final speed?', c: ['2 m/s', '3 m/s', '1 m/s', '1.5 m/s'],
        a: 0, why: r`$v_f=(2\cdot3)/(2+1)=2$ m/s.` },
      { q: 'In any collision of an isolated system…', c: ['total momentum is conserved', 'total kinetic energy is conserved', 'each body keeps its momentum', 'momentum is conserved only if the collision is elastic'],
        a: 0, why: 'Internal forces cancel in pairs (Newton’s third law), so total momentum is conserved; kinetic energy only in elastic collisions.' }
    ] },

  { id: 'p1-06', title: 'Circular motion and gravitation', body: r`
In uniform circular motion of radius $r$ at speed $v$, the acceleration points to the centre:
$$a=\frac{v^2}{r}=\omega^2r.$$
Some force must provide it (tension, friction, gravity…).

**Newton's law of gravitation**: $F=\dfrac{GMm}{r^2}$. At the Earth's surface this gives $g=GM/R^2\approx9.8\ \text{m/s}^2$.

For a **circular orbit**, gravity is the centripetal force: $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}$, so
$$v=\sqrt{\frac{GM}{r}},\qquad T^2=\frac{4\pi^2}{GM}\,r^3.$$
The second relation is **Kepler's third law**.

Farther satellites are slower, and their period grows as $r^{3/2}$: quadrupling the radius multiplies the period by 8.

**Key idea:** set the physical force equal to $mv^2/r$.`,
    qs: [
      { q: 'If a circular orbit’s radius is multiplied by 4, the period is multiplied by…', c: ['8', '4', '2', '16'],
        a: 0, why: r`$T\propto r^{3/2}$ and $4^{3/2}=8$.` },
      { q: r`The speed on a circular orbit of radius $r$ around a mass $M$ is…`, c: [r`$\sqrt{GM/r}$`, r`$GM/r^2$`, r`$\sqrt{2GM/r}$`, r`$\sqrt{GMr}$`],
        a: 0, why: r`From $GM/r^2=v^2/r$. $\sqrt{2GM/r}$ is the escape speed.` },
      { q: 'Uniform circular motion at 10 m/s on a 5 m radius: acceleration?', c: ['20 m/s²', '2 m/s²', '50 m/s²', '0 (the speed is constant)'],
        a: 0, why: r`$v^2/r=100/5=20$ m/s². Constant speed does not mean zero acceleration: the direction changes.` }
    ] },

  { id: 'p1-07', title: 'The harmonic oscillator', body: r`
A mass $m$ on a spring $k$ obeys $m\ddot x=-kx$, that is
$$\ddot x+\omega_0^2x=0,\qquad \omega_0=\sqrt{k/m}.$$
Solutions: $x(t)=A\cos(\omega_0t+\varphi)$, with period $T=2\pi/\omega_0$ **independent of the amplitude** (isochronism).

Energy swaps between kinetic and potential forms; the total stays $E=\tfrac12kA^2$.

The same equation appears everywhere a system is slightly pushed away from a stable equilibrium: a pendulum at small angles ($\omega_0=\sqrt{g/L}$), an LC circuit ($\omega_0=1/\sqrt{LC}$), atoms in a crystal, a mode of an optical cavity.

**Key idea:** near any stable minimum, the potential is a parabola, so the motion is harmonic.`,
    qs: [
      { q: 'A mass–spring oscillator: if the mass is multiplied by 4, the period is…', c: ['multiplied by 2', 'multiplied by 4', 'divided by 2', 'unchanged'],
        a: 0, why: r`$T=2\pi\sqrt{m/k}\propto\sqrt m$.` },
      { q: r`The total energy of a harmonic oscillator of amplitude $A$ is…`, c: [r`$\tfrac12kA^2$`, r`$kA^2$`, r`$\tfrac12mA^2$`, r`$\tfrac12k\omega_0A$`],
        a: 0, why: 'At maximum displacement all the energy is potential.' },
      { q: r`On the Moon ($g$ six times smaller), a pendulum’s period is…`, c: [r`multiplied by $\sqrt6$`, 'multiplied by 6', r`divided by $\sqrt6$`, 'unchanged'],
        a: 0, why: r`$T=2\pi\sqrt{L/g}$.` }
    ] },

  { id: 'p1-08', title: 'Damped and driven oscillators, Q factor', body: r`
Adding friction and a periodic drive:
$$\ddot x+\gamma\dot x+\omega_0^2x=\frac{F_0}{m}\cos\omega t.$$

Without drive and with light damping ($\gamma\ll\omega_0$), the oscillation decays: the **amplitude** as $e^{-\gamma t/2}$, the **energy** as $e^{-\gamma t}$.

The **quality factor** $Q=\omega_0/\gamma$ measures how many oscillations happen before the energy decays. Equivalently, $Q=2\pi\times$ (energy stored) / (energy lost per cycle).

Driven near $\omega_0$, the response is a resonance. The absorbed power is a Lorentzian of full width at half maximum $\Delta\omega=\gamma$, so
$$\Delta f=\frac{f_0}{Q}.$$

High $Q$ means a narrow resonance and a long memory. An optical microresonator with $Q=10^6$ at $f_0=193$ THz (1550 nm) has a linewidth of 193 MHz.

**Key idea:** narrow in frequency means long in time: $\Delta f\cdot\tau\sim1/2\pi$.`,
    qs: [
      { q: r`A resonator at $f_0=193$ THz has $Q=10^6$. Its linewidth is about…`, c: ['193 MHz', '193 kHz', '193 GHz', '1.93 MHz'],
        a: 0, why: r`$\Delta f=f_0/Q=193\times10^{12}/10^{6}$ Hz.` },
      { q: 'A higher quality factor means…', c: ['a narrower resonance and a slower energy decay', 'a wider resonance and a faster decay', 'a higher resonance frequency', 'stronger damping'],
        a: 0, why: r`$Q=\omega_0/\gamma$: smaller $\gamma$ narrows the line and slows the decay.` },
      { q: r`With light damping $\gamma$, the oscillation amplitude decays as…`, c: [r`$e^{-\gamma t/2}$`, r`$e^{-\gamma t}$`, r`$e^{-2\gamma t}$`, r`$1/(1+\gamma t)$`],
        a: 0, why: r`Energy goes as amplitude squared and decays as $e^{-\gamma t}$, so the amplitude decays at half that rate.` }
    ] },

  { id: 'p1-09', title: 'Waves', body: r`
A wave carries a disturbance without carrying matter. In 1D, many systems obey the **wave equation**
$$\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2},$$
whose general solution is $f(x-vt)+g(x+vt)$: two shapes travelling in opposite directions at speed $v$.

A harmonic wave $y=A\cos(kx-\omega t)$ moves towards $+x$ with phase velocity $v=\omega/k=f\lambda$, where $k=2\pi/\lambda$.

On a string under tension $T$ with linear mass density $\mu$: $v=\sqrt{T/\mu}$.

With both ends fixed, only **standing waves** with nodes at the ends survive:
$$\lambda_n=\frac{2L}{n},\qquad f_n=\frac{nv}{2L},\quad n=1,2,\dots$$
These harmonics give an instrument its timbre.

**Key idea:** $v=f\lambda$, and boundaries select discrete frequencies.`,
    qs: [
      { q: 'Sound at 440 Hz in air (v = 340 m/s) has a wavelength of about…', c: ['0.77 m', '1.3 m', '150 km', '7.7 cm'],
        a: 0, why: r`$\lambda=v/f=340/440\approx0.77$ m.` },
      { q: r`The fundamental frequency of a string of length $L$ fixed at both ends is…`, c: [r`$v/(2L)$`, r`$v/L$`, r`$v/(4L)$`, r`$2v/L$`],
        a: 0, why: r`The fundamental has $\lambda=2L$ (half a wavelength fits).` },
      { q: r`$y=A\cos(kx-\omega t)$ describes a wave travelling…`, c: [r`towards $+x$ at speed $\omega/k$`, r`towards $-x$ at speed $\omega/k$`, r`towards $+x$ at speed $k/\omega$`, 'nowhere: it is a standing wave'],
        a: 0, why: r`The phase is constant when $x-(\omega/k)t$ is constant.` }
    ] },

  { id: 'p1-10', title: 'Interference', body: r`
When two waves overlap, their **amplitudes add** (superposition). For two coherent waves of intensities $I_1$ and $I_2$ and phase difference $\Delta\varphi$:
$$I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\varphi.$$

With $I_1=I_2=I_0$: $I=4I_0$ when in phase, $0$ when in antiphase. Energy is not created or lost, only redistributed.

A path difference $\delta$ gives $\Delta\varphi=2\pi\delta/\lambda$.

**Young's double slit**: slits separated by $a$, screen at distance $D\gg a$. The bright fringes are evenly spaced by
$$i=\frac{\lambda D}{a}.$$
With $\lambda=600$ nm, $D=1$ m and $a=0.3$ mm: $i=2$ mm.

Interference requires **coherence**: a stable phase relation between the waves.

**Key idea:** add amplitudes, not intensities, when waves are coherent.`,
    qs: [
      { q: r`Two coherent waves of equal intensity $I_0$ with $\Delta\varphi=\pi$ give…`, c: [r`$0$`, r`$2I_0$`, r`$4I_0$`, r`$I_0$`],
        a: 0, why: r`$I=2I_0+2I_0\cos\pi=0$: destructive interference.` },
      { q: 'Young’s slits: λ = 600 nm, D = 1 m, a = 0.3 mm. Fringe spacing?', c: ['2 mm', '0.2 mm', '20 mm', '0.5 mm'],
        a: 0, why: r`$i=\lambda D/a=6\times10^{-7}/3\times10^{-4}$ m $=2$ mm.` },
      { q: r`Two coherent waves of equal intensity $I_0$, in phase, give…`, c: [r`$4I_0$`, r`$2I_0$`, r`$I_0$`, r`$\sqrt2\,I_0$`],
        a: 0, why: r`The amplitude doubles, so the intensity is multiplied by 4. The energy missing at dark fringes is found here.` }
    ] },

  { id: 'p1-11', title: 'Electrostatics and Gauss’s law', body: r`
Two point charges attract or repel with the **Coulomb force**
$$F=\frac{1}{4\pi\varepsilon_0}\frac{|q_1q_2|}{r^2}.$$
The **electric field** $\vec E$ is the force per unit charge: $\vec F=q\vec E$.

**Gauss's law**: the flux of $\vec E$ through any closed surface equals the enclosed charge over $\varepsilon_0$:
$$\oint\vec E\cdot d\vec A=\frac{Q_{\text{enc}}}{\varepsilon_0}.$$
With symmetry it gives fields in one line:

- outside a spherically symmetric charge $Q$: same field as a point charge at the centre;
- infinite plane with surface charge $\sigma$: $E=\dfrac{\sigma}{2\varepsilon_0}$ on each side, independent of distance;
- inside a conductor at equilibrium: $\vec E=0$, and any excess charge sits on the surface.

**Key idea:** choose a closed surface that matches the symmetry.`,
    qs: [
      { q: 'If the distance between two charges is doubled, the Coulomb force is…', c: ['divided by 4', 'divided by 2', 'unchanged', 'multiplied by 4'],
        a: 0, why: 'Inverse-square law.' },
      { q: 'The electric field inside a charged conductor at equilibrium is…', c: ['zero', 'uniform and non-zero', 'maximal at the centre', 'the same as outside'],
        a: 0, why: 'Otherwise free charges would move; the charges arrange themselves on the surface to cancel the field inside.' },
      { q: r`The field of an infinite plane with uniform surface charge $\sigma$ is…`, c: [r`$\sigma/(2\varepsilon_0)$`, r`$\sigma/\varepsilon_0$`, r`$\sigma/(4\pi\varepsilon_0r^2)$`, r`$2\sigma/\varepsilon_0$`],
        a: 0, why: r`A Gaussian pillbox through the plane has two faces: $2EA=\sigma A/\varepsilon_0$. ($\sigma/\varepsilon_0$ is the field just outside a conductor.)` }
    ] },

  { id: 'p1-12', title: 'Ideal gas and the first law', body: r`
An **ideal gas** obeys $PV=nRT$ ($R\approx8.314$ J·mol⁻¹·K⁻¹). Its internal energy depends only on temperature; for a monatomic gas $U=\tfrac32nRT$.

**First law**: energy is conserved,
$$\Delta U=Q+W,$$
with $Q$ the heat received and $W$ the work **received** by the gas ($W=-\int P\,dV$). Some books use the work done *by* the gas instead and write $\Delta U=Q-W$: same physics, other sign.

Classic transformations of an ideal gas:

- **isothermal**: $T$ constant, so $\Delta U=0$ and $P\propto1/V$. Expanding from $V_1$ to $V_2$, the gas does work $nRT\ln(V_2/V_1)$ and absorbs exactly that heat;
- **adiabatic** (reversible, $Q=0$): $PV^\gamma$ constant, with $\gamma=C_p/C_v$ ($\tfrac53$ for a monatomic gas).

**Key idea:** track where energy goes: heat, work, internal energy.`,
    qs: [
      { q: 'An ideal gas expands isothermally. Then…', c: ['the heat absorbed equals the work done by the gas', 'no heat is exchanged', 'its internal energy increases', 'its temperature drops'],
        a: 0, why: r`$T$ constant means $\Delta U=0$, so $Q$ received equals the work done by the gas.` },
      { q: r`The internal energy of $n$ moles of a monatomic ideal gas is…`, c: [r`$\tfrac32nRT$`, r`$\tfrac52nRT$`, r`$nRT$`, r`$3nRT$`],
        a: 0, why: r`Three translational degrees of freedom, $\tfrac12RT$ each per mole.` },
      { q: 'An ideal gas doubles its volume at constant temperature. Its pressure…', c: ['is halved', 'doubles', 'is unchanged', 'is divided by 4'],
        a: 0, why: r`$PV=nRT$ is constant.` }
    ] }
  ]
});
})();
