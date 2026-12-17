/* Maths — Module 1: Foundations (lycée → licence). Each lesson: short text + 3 questions.
   Format: q = question, c = choices, a = index of the correct choice, why = explanation. */
'use strict';
(() => {
const r = String.raw;
LEARN.addPack({
  id: 'maths-1', subject: 'maths', module: 1, title: 'Foundations', level: 'Lycée → L1',
  lessons: [
  { id: 'm1-01', title: 'Logic and quantifiers', body: r`
Mathematics is written with **statements** that are true or false, combined with connectives.

The implication $P \Rightarrow Q$ is false only when $P$ is true and $Q$ is false. It is equivalent to its **contrapositive** $\neg Q \Rightarrow \neg P$, but *not* to its converse $Q \Rightarrow P$.

Quantifiers: $\forall$ (for all) and $\exists$ (there exists). To negate, swap them and negate what follows:
$$\neg\big(\forall x,\ P(x)\big) \iff \exists x,\ \neg P(x).$$

**Order matters.** In $\mathbb{R}$, "$\forall x\ \exists y,\ y > x$" is true (take $y = x+1$), but "$\exists y\ \forall x,\ y > x$" is false: no real number is larger than all others.

**Key idea:** to negate a long statement, go left to right, flip every quantifier, keep the conditions on the variables, and negate the final property.`,
    qs: [
      { q: r`What is the negation of $\forall \varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|<\varepsilon$ ?`,
        c: [r`$\exists \varepsilon>0,\ \forall N,\ \exists n\ge N,\ |u_n-\ell|\ge\varepsilon$`, r`$\forall \varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|\ge\varepsilon$`, r`$\exists \varepsilon>0,\ \exists N,\ \exists n\ge N,\ |u_n-\ell|\ge\varepsilon$`, r`$\exists \varepsilon\le 0,\ \forall N,\ \exists n< N,\ |u_n-\ell|\ge\varepsilon$`],
        a: 0, why: r`Every quantifier flips ($\forall\leftrightarrow\exists$), the conditions $\varepsilon>0$ and $n\ge N$ stay, and $<$ becomes $\ge$. This is "$u_n$ does not converge to $\ell$".` },
      { q: r`Which statement is equivalent to $P \Rightarrow Q$ ?`,
        c: [r`$\neg Q \Rightarrow \neg P$`, r`$Q \Rightarrow P$`, r`$\neg P \Rightarrow \neg Q$`, r`$P \wedge \neg Q$`],
        a: 0, why: r`The contrapositive has the same truth table. $Q\Rightarrow P$ (converse) and $\neg P\Rightarrow\neg Q$ (inverse) are equivalent to each other, not to $P\Rightarrow Q$; $P\wedge\neg Q$ is its negation.` },
      { q: r`In $\mathbb{N}$, which statement is true?`,
        c: [r`$\forall n\ \exists m,\ m>n$`, r`$\exists m\ \forall n,\ m>n$`, r`$\forall n\ \forall m,\ m>n$`, r`$\exists n\ \forall m,\ m<n$`],
        a: 0, why: r`Given $n$, take $m=n+1$. The second would need a largest natural number; the fourth fails for $m=n$.` }
    ] },

  { id: 'm1-02', title: 'Sets and functions', body: r`
A function $f : E \to F$ assigns to each $x\in E$ exactly one $f(x)\in F$. Domain and codomain are part of the function.

- **Injective**: $f(x)=f(x') \Rightarrow x=x'$ (no two inputs share an output).
- **Surjective**: every $y\in F$ has at least one preimage.
- **Bijective**: both; then $f$ has an inverse $f^{-1}: F\to E$.

The same formula can change nature with the sets: $x\mapsto x^2$ is neither injective nor surjective from $\mathbb{R}$ to $\mathbb{R}$, but it is a bijection from $[0,\infty)$ to $[0,\infty)$, with inverse $\sqrt{\cdot}$.

For a composition $g\circ f$: if $g\circ f$ is injective then $f$ is injective; if $g\circ f$ is surjective then $g$ is surjective.

**Key idea:** always state where a function starts and lands before asking whether it is injective or surjective.`,
    qs: [
      { q: r`$f:\mathbb{R}\to\mathbb{R},\ f(x)=x^2$ is…`, c: ['neither injective nor surjective', 'injective but not surjective', 'surjective but not injective', 'bijective'],
        a: 0, why: r`$f(-1)=f(1)$ so not injective; $-1$ has no preimage so not surjective.` },
      { q: r`$f:[0,\infty)\to[0,\infty),\ f(x)=x^2$ is…`, c: ['bijective', 'injective only', 'surjective only', 'neither'],
        a: 0, why: r`On $[0,\infty)$ it is strictly increasing (injective) and every $y\ge0$ equals $(\sqrt y)^2$ (surjective).` },
      { q: r`If $g\circ f$ is injective, what can you conclude?`, c: [r`$f$ is injective`, r`$g$ is injective`, r`$f$ and $g$ are both injective`, r`$g$ is surjective`],
        a: 0, why: r`If $f(x)=f(x')$ then $g(f(x))=g(f(x'))$, so $x=x'$. Nothing forces $g$ to be injective outside the image of $f$.` }
    ] },

  { id: 'm1-03', title: 'Proof by induction', body: r`
To prove a statement $P(n)$ for all $n\ge n_0$:

1. **Base case**: prove $P(n_0)$.
2. **Inductive step**: for an arbitrary $n\ge n_0$, assume $P(n)$ and prove $P(n+1)$.

Example: $\displaystyle\sum_{k=1}^{n}k=\frac{n(n+1)}{2}$. True for $n=1$. If true for $n$, then
$$\begin{aligned}\sum_{k=1}^{n+1}k&=\frac{n(n+1)}{2}+(n+1)\\&=\frac{(n+1)(n+2)}{2}.\end{aligned}$$

**Strong induction** assumes $P(n_0),\dots,P(n)$ to prove $P(n+1)$. It is used, for example, to show every integer $\ge2$ is a product of primes.

A classic false proof "shows" all horses have the same colour: the step from $n$ to $n+1$ uses two overlapping groups of $n$ horses, but for $n=1$ the two groups do not overlap.

**Key idea:** the step must work for every $n$, including the smallest one.`,
    qs: [
      { q: r`To prove $P(n)$ for all $n\ge1$ by induction, you need…`, c: [r`$P(1)$, and $P(n)\Rightarrow P(n+1)$ for every $n\ge1$`, r`$P(1)$ and $P(2)$ only`, r`$P(n)\Rightarrow P(n+1)$ for every $n\ge1$, without a base case`, r`$P(n)$ for some large $n$`],
        a: 0, why: 'Both the base case and an inductive step valid for every n are required. Without the base case the chain never starts.' },
      { q: r`$\displaystyle\sum_{k=1}^{n}(2k-1)=\,?$`, c: [r`$n^2$`, r`$n(n+1)$`, r`$2n^2-1$`, r`$\frac{n(n+1)}{2}$`],
        a: 0, why: r`$1+3+5+\dots$: true for $n=1$, and $n^2+(2n+1)=(n+1)^2$.` },
      { q: 'The "all horses have the same colour" proof fails because…', c: ['the step from n = 1 to n = 2 fails: the two groups do not overlap', 'the base case is false', 'induction cannot be used on finite sets', 'it needs strong induction'],
        a: 0, why: 'For n = 1 the two groups of one horse share no horse, so nothing links their colours. The step is not valid for every n.' }
    ] },

  { id: 'm1-04', title: 'Real numbers and the supremum', body: r`
$\mathbb{Q}$ has "holes": $\sqrt2$ is not rational. $\mathbb{R}$ fills them thanks to the **completeness axiom**:

> every non-empty subset of $\mathbb{R}$ that is bounded above has a least upper bound, its **supremum** $\sup A$.

$s=\sup A$ means: $s$ is an upper bound of $A$, and nothing smaller is. Equivalently,
$$\begin{aligned}&\forall a\in A,\ a\le s,\\ &\forall\varepsilon>0,\ \exists a\in A,\ a>s-\varepsilon.\end{aligned}$$

The supremum need not belong to $A$. If it does, it is the **maximum**. For $A=\{1-\tfrac1n : n\ge1\}$, $\sup A=1$ but $1\notin A$.

In $\mathbb{Q}$, the set $\{x\in\mathbb{Q} : x^2<2\}$ is bounded above but has no rational supremum.

**Archimedean property**: for any $x>0$ and $y$, some integer $n$ has $nx>y$.

**Key idea:** completeness is what makes limits, continuity and integrals work in $\mathbb{R}$.`,
    qs: [
      { q: r`For $A=\{1-\tfrac1n : n\ge1\}$, $\sup A$ is…`, c: ['1, and it is not a maximum', '1, and it is a maximum', '0', 'A has no supremum'],
        a: 0, why: r`$1$ is an upper bound and $1-\tfrac1n$ gets arbitrarily close, but no element equals 1.` },
      { q: r`Which set, viewed inside $\mathbb{Q}$, has no supremum in $\mathbb{Q}$ ?`, c: [r`$\{x\in\mathbb{Q} : x^2<2\}$`, r`$\{x\in\mathbb{Q} : x<2\}$`, r`$\{1/n : n\ge1\}$`, r`$\{x\in\mathbb{Q} : 0\le x\le1\}$`],
        a: 0, why: r`Its least upper bound would be $\sqrt2$, which is irrational. The others have suprema 2, 1 and 1.` },
      { q: r`$s$ is the supremum of $A$ if and only if $s$ is an upper bound of $A$ and…`, c: [r`for every $\varepsilon>0$ there is $a\in A$ with $a>s-\varepsilon$`, r`$s\in A$`, r`$s>a$ for every $a\in A$`, r`for every $\varepsilon>0$, $s-\varepsilon$ is an upper bound`],
        a: 0, why: r`No number below $s$ can be an upper bound. $s\in A$ is not required (that would be a maximum).` }
    ] },

  { id: 'm1-05', title: 'Limits of sequences', body: r`
A real sequence $(u_n)$ **converges** to $\ell$ if
$$\forall\varepsilon>0,\ \exists N,\ \forall n\ge N,\ |u_n-\ell|<\varepsilon.$$
The limit is unique. A convergent sequence is bounded.

Useful tools:

- **Algebra of limits**: sums, products and quotients (non-zero denominator) of limits.
- **Squeeze theorem**: if $a_n\le u_n\le b_n$ and $a_n,b_n\to\ell$, then $u_n\to\ell$.
- **Monotone convergence**: an increasing sequence bounded above converges (to its supremum). This is completeness again.

For rational expressions, divide by the dominant power: $\dfrac{n^2+3n}{2n^2-1}=\dfrac{1+3/n}{2-1/n^2}\to\dfrac12$.

$(-1)^n$ is bounded but does not converge: it has two subsequences with different limits.

**Key idea:** "bounded" does not imply "convergent", but "bounded and monotone" does.`,
    qs: [
      { q: r`$\displaystyle\lim_{n\to\infty}\frac{n^2+3n}{2n^2-1}=\,?$`, c: [r`$\frac12$`, r`$0$`, r`$3$`, r`$+\infty$`],
        a: 0, why: 'Divide numerator and denominator by n²: the ratio tends to 1/2.' },
      { q: 'A real sequence that is monotone and bounded…', c: ['converges', 'is eventually constant', 'converges to 0', 'may diverge'],
        a: 0, why: 'Monotone convergence theorem: an increasing sequence converges to its supremum, a decreasing one to its infimum.' },
      { q: r`The sequence $u_n=(-1)^n$…`, c: ['is bounded but does not converge', 'converges to 0', 'is unbounded', 'converges to 1'],
        a: 0, why: r`Even terms are $1$, odd terms are $-1$: two subsequences with different limits, so no limit.` }
    ] },

  { id: 'm1-06', title: 'Series', body: r`
A series $\sum u_n$ is the sequence of partial sums $S_N=\sum_{n=0}^{N}u_n$. It converges if $S_N$ has a finite limit.

**Geometric series**: for $|q|<1$,
$$\sum_{n=0}^{\infty}q^n=\frac{1}{1-q},$$
and it diverges for $|q|\ge1$.

If $\sum u_n$ converges then $u_n\to0$. The converse is false: the **harmonic series** $\sum \frac1n$ diverges (group the terms: $\tfrac13+\tfrac14\ge\tfrac12$, $\tfrac15+\dots+\tfrac18\ge\tfrac12$, …).

**Riemann series**: $\sum \frac{1}{n^p}$ converges if and only if $p>1$. For example $\sum\frac1{n^2}=\frac{\pi^2}{6}$.

Signs matter: the alternating series $\sum \frac{(-1)^{n+1}}{n}$ converges, to $\ln 2$.

**Key idea:** terms going to 0 is necessary, never sufficient.`,
    qs: [
      { q: r`$\displaystyle\sum_{n=0}^{\infty}\left(\tfrac13\right)^n=\,?$`, c: [r`$\frac32$`, r`$\frac13$`, r`$3$`, 'It diverges'],
        a: 0, why: r`Geometric with $q=\tfrac13$: $\frac{1}{1-1/3}=\frac32$.` },
      { q: r`$\displaystyle\sum_{n\ge1}\frac{1}{n^p}$ converges if and only if…`, c: [r`$p>1$`, r`$p\ge1$`, r`$p>0$`, r`$p>2$`],
        a: 0, why: r`Riemann series: $p=1$ is the harmonic series, which diverges.` },
      { q: r`If $u_n\to0$, then $\sum u_n$…`, c: ['may converge or diverge', 'always converges', 'always diverges', 'converges to 0'],
        a: 0, why: r`$\sum\frac1{n^2}$ converges, $\sum\frac1n$ diverges, and both have terms tending to 0.` }
    ] },

  { id: 'm1-07', title: 'Continuity and the intermediate value theorem', body: r`
$f$ is **continuous at** $a$ if for every $\varepsilon>0$ there is $\delta>0$ such that
$$|x-a|<\delta\ \Rightarrow\ |f(x)-f(a)|<\varepsilon.$$

Two fundamental theorems, both consequences of completeness:

- **Intermediate value theorem (IVT)**: if $f$ is continuous on $[a,b]$, then $f$ takes every value between $f(a)$ and $f(b)$.
- **Extreme value theorem**: a continuous function on a closed bounded interval $[a,b]$ is bounded and attains its minimum and maximum.

Typical use of the IVT: $x^3+x-1$ is $-1$ at $0$ and $1$ at $1$, so it has a root in $(0,1)$. It is strictly increasing (derivative $3x^2+1>0$), so that root is unique.

Every polynomial of odd degree has at least one real root, since it goes from $-\infty$ to $+\infty$.

**Key idea:** IVT gives existence; monotonicity gives uniqueness.`,
    qs: [
      { q: r`$f$ is continuous on $[0,1]$, $f(0)=-1$, $f(1)=2$. Then…`, c: [r`$f$ vanishes at least once in $(0,1)$`, r`$f$ vanishes exactly once in $(0,1)$`, r`$f$ is increasing`, r`$f$ may never vanish`],
        a: 0, why: 'IVT gives at least one zero; uniqueness would need more (for example monotonicity).' },
      { q: r`Which hypothesis guarantees that $f$ attains its maximum?`, c: [r`$f$ continuous on a closed bounded interval $[a,b]$`, r`$f$ continuous on $(a,b)$`, r`$f$ bounded on $[a,b]$`, r`$f$ continuous on $\mathbb{R}$`],
        a: 0, why: r`Extreme value theorem. On $(0,1)$, $f(x)=x$ has no maximum; on $\mathbb{R}$, $f(x)=x$ is unbounded.` },
      { q: r`How many real roots does $x^3+x-1=0$ have?`, c: ['Exactly one', 'None', 'Two', 'Three'],
        a: 0, why: r`IVT on $[0,1]$ gives one; the function is strictly increasing ($3x^2+1>0$), so there is no other.` }
    ] },

  { id: 'm1-08', title: 'Derivatives', body: r`
$f$ is **differentiable** at $a$ if
$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$$
exists. Then $f(a+h)=f(a)+f'(a)h+o(h)$: near $a$, $f$ looks like its tangent line.

Differentiable implies continuous, not the converse: $|x|$ is continuous at 0 but its slopes are $-1$ on the left and $+1$ on the right.

Rules: $(fg)'=f'g+fg'$, and the **chain rule** $(g\circ f)'(x)=g'(f(x))\,f'(x)$. For example $\big(\sin(x^2)\big)'=2x\cos(x^2)$.

**Mean value theorem**: if $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, there is $c\in(a,b)$ with
$$f'(c)=\frac{f(b)-f(a)}{b-a}.$$
Consequence: $f'\ge0$ on an interval implies $f$ increasing.

**Key idea:** the derivative is the best linear approximation.`,
    qs: [
      { q: r`$\dfrac{d}{dx}\sin(x^2)=\,?$`, c: [r`$2x\cos(x^2)$`, r`$\cos(x^2)$`, r`$\cos(2x)$`, r`$2x\sin(x^2)$`],
        a: 0, why: r`Chain rule: derivative of $\sin$ at $x^2$, times the derivative of $x^2$.` },
      { q: r`At $0$, the function $x\mapsto|x|$ is…`, c: ['continuous but not differentiable', 'differentiable with derivative 0', 'neither continuous nor differentiable', 'differentiable with derivative 1'],
        a: 0, why: r`Left and right difference quotients tend to $-1$ and $+1$.` },
      { q: 'The mean value theorem states that, under its hypotheses, there exists c in (a, b) with…', c: [r`$f'(c)=\dfrac{f(b)-f(a)}{b-a}$`, r`$f(c)=\dfrac{f(a)+f(b)}{2}$`, r`$f'(c)=0$`, r`$f(c)=0$`],
        a: 0, why: r`Some tangent is parallel to the chord. $f'(c)=0$ is the special case $f(a)=f(b)$ (Rolle's theorem).` }
    ] },

  { id: 'm1-09', title: 'Taylor expansions', body: r`
If $f$ is $n$ times differentiable at $a$, **Taylor–Young** gives
$$\begin{aligned}f(x)=&\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k\\&+o\big((x-a)^n\big).\end{aligned}$$

Expansions at 0 to know by heart:
$$e^x=1+x+\tfrac{x^2}{2}+\tfrac{x^3}{6}+o(x^3)$$
$$\sin x=x-\tfrac{x^3}{6}+o(x^3)$$
$$\cos x=1-\tfrac{x^2}{2}+o(x^3)$$
$$\ln(1+x)=x-\tfrac{x^2}{2}+\tfrac{x^3}{3}+o(x^3)$$
$$(1+x)^\alpha=1+\alpha x+\tfrac{\alpha(\alpha-1)}{2}x^2+o(x^2)$$

They turn hard limits into algebra:
$$\frac{\sin x-x}{x^3}=\frac{-x^3/6+o(x^3)}{x^3}\to-\frac16.$$

**Key idea:** expand just far enough that the first term that does not cancel appears.`,
    qs: [
      { q: r`$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\,?$`, c: [r`$\frac12$`, r`$0$`, r`$1$`, r`$2$`],
        a: 0, why: r`$1-\cos x=\frac{x^2}{2}+o(x^2)$.` },
      { q: r`The order-2 expansion of $\ln(1+x)$ at 0 is…`, c: [r`$x-\frac{x^2}{2}+o(x^2)$`, r`$x+\frac{x^2}{2}+o(x^2)$`, r`$1+x-\frac{x^2}{2}+o(x^2)$`, r`$x-x^2+o(x^2)$`],
        a: 0, why: r`Derivatives at 0: $f'(0)=1$, $f''(0)=-1$, so the $x^2$ coefficient is $-\frac12$.` },
      { q: r`$\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}=\,?$`, c: [r`$\frac12$`, r`$1$`, r`$0$`, r`$+\infty$`],
        a: 0, why: r`$e^x-1-x=\frac{x^2}{2}+o(x^2)$.` }
    ] },

  { id: 'm1-10', title: 'Integration', body: r`
For a continuous $f$ on $[a,b]$, the integral $\int_a^b f$ is the limit of Riemann sums: areas of thin rectangles.

**Fundamental theorem of calculus**: if $f$ is continuous, $F(x)=\int_a^x f(t)\,dt$ is differentiable and $F'=f$. Hence, for any antiderivative $G$ of $f$,
$$\int_a^b f(t)\,dt=G(b)-G(a).$$

**Integration by parts**: $\displaystyle\int_a^b u\,v'=\big[uv\big]_a^b-\int_a^b u'\,v.$ Example:
$$\begin{aligned}\int_0^1 x e^x\,dx&=\big[xe^x\big]_0^1-\int_0^1e^x\,dx\\&=e-(e-1)=1.\end{aligned}$$

**Substitution**: with $u=\varphi(t)$, $\int f(\varphi(t))\varphi'(t)\,dt=\int f(u)\,du$. Example: $\int_0^{\pi/2}\sin x\cos x\,dx=\big[\tfrac12\sin^2x\big]_0^{\pi/2}=\tfrac12$.

**Key idea:** differentiation and integration undo each other.`,
    qs: [
      { q: r`$\displaystyle\int_0^1 x e^x\,dx=\,?$`, c: [r`$1$`, r`$e$`, r`$e-1$`, r`$\frac{e}{2}$`],
        a: 0, why: r`By parts with $u=x$, $v'=e^x$: $e-(e-1)=1$.` },
      { q: r`$\dfrac{d}{dx}\displaystyle\int_0^{x}\cos(t^2)\,dt=\,?$`, c: [r`$\cos(x^2)$`, r`$2x\cos(x^2)$`, r`$\sin(x^2)$`, r`$-2x\sin(x^2)$`],
        a: 0, why: 'Fundamental theorem of calculus: the derivative of the integral is the integrand at the upper bound.' },
      { q: r`$\displaystyle\int_0^{\pi/2}\sin x\cos x\,dx=\,?$`, c: [r`$\frac12$`, r`$1$`, r`$0$`, r`$\frac{\pi}{4}$`],
        a: 0, why: r`An antiderivative is $\frac12\sin^2x$, which goes from 0 to $\frac12$.` }
    ] },

  { id: 'm1-11', title: 'Complex numbers', body: r`
A complex number is $z=a+ib$ with $i^2=-1$. Its **modulus** is $|z|=\sqrt{a^2+b^2}$ and its **argument** $\theta$ is its angle in the plane.

**Euler's formula**: $e^{i\theta}=\cos\theta+i\sin\theta$, so $z=|z|\,e^{i\theta}$ and $|e^{i\theta}|=1$ for real $\theta$. Multiplying complex numbers multiplies moduli and **adds arguments**: a rotation combined with a scaling.

Example: $1+i=\sqrt2\,e^{i\pi/4}$, so $(1+i)^8=(\sqrt2)^8e^{2i\pi}=16$.

The **$n$-th roots of unity** are the solutions of $z^n=1$:
$$z_k=e^{2ik\pi/n},\quad k=0,\dots,n-1.$$
They form a regular polygon on the unit circle, and for $n\ge2$ their sum is $0$ (a geometric sum with ratio $e^{2i\pi/n}\ne1$).

**Key idea:** in exponential form, powers and roots become simple operations on angles.`,
    qs: [
      { q: r`$(1+i)^8=\,?$`, c: [r`$16$`, r`$-16$`, r`$16i$`, r`$8$`],
        a: 0, why: r`$1+i=\sqrt2\,e^{i\pi/4}$, so the 8th power is $16\,e^{2i\pi}=16$.` },
      { q: r`For $n\ge2$, the sum of the $n$-th roots of unity is…`, c: [r`$0$`, r`$1$`, r`$n$`, r`$-1$`],
        a: 0, why: r`$\sum_k \omega^k=\frac{1-\omega^n}{1-\omega}=0$ with $\omega=e^{2i\pi/n}\ne1$.` },
      { q: r`For real $\theta$, $|e^{i\theta}|=\,?$`, c: [r`$1$`, r`$\theta$`, r`$e^{\theta}$`, r`$\sqrt2$`],
        a: 0, why: r`$|\cos\theta+i\sin\theta|^2=\cos^2\theta+\sin^2\theta=1$.` }
    ] },

  { id: 'm1-12', title: 'Vector spaces and dimension', body: r`
A **vector space** over $\mathbb{R}$ is a set where vectors can be added and multiplied by scalars with the usual rules. Examples: $\mathbb{R}^n$, polynomials, continuous functions.

A **subspace** must contain $0$ and be stable under addition and scalar multiplication. In $\mathbb{R}^3$, the plane $x+y+z=0$ is a subspace; the plane $x+y+z=1$ is not (it misses $0$).

Vectors $v_1,\dots,v_k$ are **linearly independent** if $\lambda_1v_1+\dots+\lambda_kv_k=0$ forces all $\lambda_i=0$. A **basis** is an independent family that spans the space. All bases have the same size: the **dimension**.

- $\dim\mathbb{R}^n=n$.
- Polynomials of degree $\le n$: basis $1,X,\dots,X^n$, so dimension $n+1$.

$(1,2)$ and $(2,4)$ are dependent: the second is twice the first.

**Key idea:** dimension counts the independent directions.`,
    qs: [
      { q: r`The dimension of $\mathbb{R}_n[X]$ (polynomials of degree $\le n$) is…`, c: [r`$n+1$`, r`$n$`, r`$2n$`, 'infinite'],
        a: 0, why: r`Basis $1,X,\dots,X^n$ has $n+1$ elements.` },
      { q: r`In $\mathbb{R}^2$, the vectors $(1,2)$ and $(2,4)$ are…`, c: ['linearly dependent', 'linearly independent', 'a basis of ℝ²', 'orthogonal'],
        a: 0, why: r`$(2,4)=2(1,2)$: a non-trivial combination gives 0.` },
      { q: r`Which set is a subspace of $\mathbb{R}^3$ ?`, c: [r`$\{(x,y,z): x+y+z=0\}$`, r`$\{(x,y,z): x+y+z=1\}$`, r`$\{(x,y,z): x\ge0\}$`, r`$\{(x,y,z): xy=0\}$`],
        a: 0, why: r`It contains 0 and is stable under sums and scalings. The second misses 0, the third is not stable under multiplication by $-1$, the fourth not under sums.` }
    ] }
  ]
});
})();
