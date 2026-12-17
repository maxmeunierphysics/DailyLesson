/* Maths — Module 2: Linear algebra (L1–L2). */
'use strict';
(() => {
const r = String.raw;
LEARN.addFigs({
  'det-area': { cap: r`The map $A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$ sends the unit square (area 1) to a parallelogram of area $|\det A|=2$.`, svg: `
<svg viewBox="0 0 320 190" role="img" aria-label="Unit square and its image parallelogram">
<defs><marker id="ma1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<path d="M30 170H300M40 180V20" stroke="currentColor" stroke-opacity=".35"/>
<path d="M40 170L140 170L190 120L90 120Z" fill="#2f5bd3" fill-opacity=".18" stroke="#2f5bd3" stroke-width="2"/>
<path d="M40 170H90V120H40Z" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-dasharray="4 3"/>
<path d="M40 170H88" stroke="currentColor" stroke-width="2" marker-end="url(#ma1)"/><path d="M40 170V122" stroke="currentColor" stroke-width="2" marker-end="url(#ma1)"/>
<path d="M40 170H138" stroke="#2f5bd3" stroke-width="2.5" marker-end="url(#ma1)"/><path d="M40 170L88 122" stroke="#2f5bd3" stroke-width="2.5" marker-end="url(#ma1)"/>
<text x="62" y="186" font-size="12" fill="currentColor">e₁</text><text x="24" y="146" font-size="12" fill="currentColor">e₂</text>
<text x="132" y="186" font-size="12" fill="#2f5bd3">Ae₁ = (2, 0)</text><text x="52" y="108" font-size="12" fill="#2f5bd3">Ae₂ = (1, 1)</text>
<text x="200" y="60" font-size="13" fill="currentColor">area 1 → area 2</text></svg>` },
  'eigen': { cap: r`$A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ turns the unit circle into an ellipse whose axes are the eigenvectors: stretched by 3 along $(1,1)$, by 1 along $(1,-1)$.`, svg: `
<svg viewBox="0 0 320 220" role="img" aria-label="Unit circle mapped to an ellipse along eigenvectors">
<defs><marker id="ma2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
<path d="M40 110H280M160 10V210" stroke="currentColor" stroke-opacity=".3"/>
<ellipse cx="160" cy="110" rx="90" ry="30" transform="rotate(-45 160 110)" fill="#2f5bd3" fill-opacity=".14" stroke="#2f5bd3" stroke-width="2"/>
<circle cx="160" cy="110" r="30" fill="none" stroke="currentColor" stroke-dasharray="4 3"/>
<path d="M160 110L222 48" stroke="#e0672a" stroke-width="2.5" marker-end="url(#ma2)" color="#e0672a"/>
<path d="M160 110L180 130" stroke="#e0672a" stroke-width="2.5" marker-end="url(#ma2)" color="#e0672a"/>
<text x="226" y="44" font-size="13" fill="#e0672a">λ = 3</text><text x="184" y="146" font-size="13" fill="#e0672a">λ = 1</text>
<text x="40" y="30" font-size="12" fill="currentColor">dashed: unit circle</text><text x="40" y="46" font-size="12" fill="#2f5bd3">blue: its image</text></svg>` }
});
LEARN.addPack({
  id: 'maths-2', subject: 'maths', module: 2, title: 'Linear algebra', level: 'L1–L2',
  lessons: [
  { id: 'm2-01', title: 'Matrices and their product', body: r`
An $m\times n$ matrix has $m$ rows and $n$ columns. The product $AB$ is defined when $A$ is $m\times n$ and $B$ is $n\times p$; it is $m\times p$ with
$$(AB)_{ij}=\sum_{k=1}^{n}A_{ik}B_{kj}.$$

The product is associative and distributive, but **not commutative**: in general $AB\ne BA$. For example
$$\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}0&0\\1&0\end{pmatrix}=\begin{pmatrix}1&0\\0&0\end{pmatrix}$$
but
$$\begin{pmatrix}0&0\\1&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix}=\begin{pmatrix}0&0\\0&1\end{pmatrix}.$$

Other traps: $AB=0$ does not imply $A=0$ or $B=0$.

The **transpose** swaps rows and columns, and reverses products: $(AB)^T=B^TA^T$.

**Key idea:** a matrix product is a composition of linear maps, and order matters.`,
    qs: [
      { q: r`$A$ is $2\times3$ and $B$ is $3\times4$. The product $AB$ is…`, c: [r`$2\times4$`, r`$3\times3$`, r`$4\times2$`, 'not defined'],
        a: 0, why: 'Inner sizes match (3), outer sizes give the result: 2 rows, 4 columns.' },
      { q: r`$(AB)^T=\,?$`, c: [r`$B^TA^T$`, r`$A^TB^T$`, r`$AB$`, r`$BA$`],
        a: 0, why: 'Transposition reverses the order of a product, like inversion does.' },
      { q: r`For square matrices, if $AB=0$ then…`, c: [r`not necessarily $A=0$ or $B=0$`, r`$A=0$ or $B=0$`, r`$A=0$ and $B=0$`, r`$BA=0$ too`],
        a: 0, why: r`$\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=0$. And with $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}1&0\\0&0\end{pmatrix}$: $AB=0$ but $BA=\begin{pmatrix}0&1\\0&0\end{pmatrix}\ne0$.` }
    ] },

  { id: 'm2-02', title: 'Linear maps and their matrices', body: r`
A map $f:E\to F$ is **linear** if $f(\lambda u+\mu v)=\lambda f(u)+\mu f(v)$. Then $f(0)=0$.

Once bases are chosen, $f$ is described by a matrix: **its $j$-th column is $f(e_j)$** written in the basis of $F$. Applying $f$ becomes a matrix–vector product.

Example: $f(x,y)=(x+y,\,2y)$ sends $e_1=(1,0)$ to $(1,0)$ and $e_2=(0,1)$ to $(1,2)$, so
$$[f]=\begin{pmatrix}1&1\\0&2\end{pmatrix}.$$

The rotation of angle $\theta$ in the plane sends $e_1\mapsto(\cos\theta,\sin\theta)$ and $e_2\mapsto(-\sin\theta,\cos\theta)$:
$$R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}.$$

Composing maps multiplies matrices: $[g\circ f]=[g][f]$.

**Key idea:** to find a matrix, compute the images of the basis vectors.`,
    qs: [
      { q: r`The matrix of $f(x,y)=(x+y,\,2y)$ in the standard basis is…`, c: [r`$\begin{pmatrix}1&1\\0&2\end{pmatrix}$`, r`$\begin{pmatrix}1&0\\1&2\end{pmatrix}$`, r`$\begin{pmatrix}1&2\\0&1\end{pmatrix}$`, r`$\begin{pmatrix}2&0\\1&1\end{pmatrix}$`],
        a: 0, why: r`Columns are $f(e_1)=(1,0)$ and $f(e_2)=(1,2)$.` },
      { q: 'Which map from ℝ to ℝ is linear?', c: [r`$x\mapsto 3x$`, r`$x\mapsto 3x+1$`, r`$x\mapsto x^2$`, r`$x\mapsto |x|$`],
        a: 0, why: r`A linear map sends 0 to 0 and respects sums and scalings. $3x+1$ sends 0 to 1.` },
      { q: r`$R_\alpha R_\beta$ (product of two rotation matrices) equals…`, c: [r`$R_{\alpha+\beta}$`, r`$R_{\alpha\beta}$`, r`$R_{\alpha-\beta}$`, r`$R_\alpha+R_\beta$`],
        a: 0, why: 'Composing two rotations adds the angles.' }
    ] },

  { id: 'm2-03', title: 'Kernel, image and the rank–nullity theorem', body: r`
For a linear map $f:E\to F$:

- the **kernel** $\ker f=\{u : f(u)=0\}$ is a subspace of $E$;
- the **image** $\operatorname{Im} f=\{f(u)\}$ is a subspace of $F$; its dimension is the **rank**.

$f$ is injective if and only if $\ker f=\{0\}$.

**Rank–nullity theorem**: if $E$ is finite-dimensional,
$$\dim\ker f+\operatorname{rank} f=\dim E.$$
Each dimension of the input either survives in the image or is crushed to 0.

Consequences: a linear map $\mathbb{R}^5\to\mathbb{R}^3$ can never be injective (its kernel has dimension at least 2). Between spaces of the **same** finite dimension, injective $\iff$ surjective $\iff$ bijective.

**Key idea:** dimensions are conserved: input = lost + kept.`,
    qs: [
      { q: r`$f:\mathbb{R}^5\to\mathbb{R}^3$ is linear and surjective. $\dim\ker f=\,?$`, c: ['2', '3', '5', '0'],
        a: 0, why: r`Rank 3 (surjective), so $\dim\ker f=5-3=2$.` },
      { q: 'A linear map is injective if and only if…', c: [r`its kernel is $\{0\}$`, 'its image is the whole space', 'its rank is 0', 'its matrix is square'],
        a: 0, why: r`$f(u)=f(v)\iff f(u-v)=0\iff u-v\in\ker f$.` },
      { q: r`$f:\mathbb{R}^4\to\mathbb{R}^4$ is linear and injective. Then $f$ is…`, c: ['bijective', 'not necessarily surjective', 'zero', 'not invertible'],
        a: 0, why: 'Kernel 0, so rank 4 = dimension of the target: surjective too.' }
    ] },

  { id: 'm2-04', title: 'Linear systems and Gaussian elimination', body: r`
A system of linear equations is $AX=B$. **Gaussian elimination** uses row operations (swap rows, multiply a row by a non-zero scalar, add a multiple of one row to another), which do not change the solution set, to reach a staircase (row echelon) form.

Then:

- a row $0=c$ with $c\ne0$ means **no solution**;
- otherwise, each column without a pivot gives a **free variable**.

So a linear system has **0, 1 or infinitely many** solutions, never exactly 2.

The solutions of $AX=B$, when they exist, are one particular solution plus all solutions of the homogeneous system $AX=0$, i.e. plus $\ker A$.

A homogeneous system with more unknowns than equations always has infinitely many solutions (rank–nullity).

**Key idea:** solution set = particular solution + kernel.`,
    qs: [
      { q: 'How many solutions can a real linear system have?', c: ['0, 1 or infinitely many', 'any finite number', 'always at least one', 'exactly 0 or 1'],
        a: 0, why: r`If $X_1\ne X_2$ are solutions, so is $X_1+t(X_2-X_1)$ for every $t$.` },
      { q: 'A homogeneous system of 3 equations in 5 unknowns has…', c: ['infinitely many solutions', 'only the zero solution', 'no solution', 'exactly two solutions'],
        a: 0, why: 'The kernel has dimension at least 5 − 3 = 2.' },
      { q: 'Which operation can change the solution set of a system?', c: ['multiplying a row by 0', 'swapping two rows', 'adding twice row 1 to row 2', 'multiplying a row by −3'],
        a: 0, why: 'Multiplying by 0 erases an equation: it is not an allowed (invertible) row operation.' }
    ] },

  { id: 'm2-05', title: 'Invertible matrices', body: r`
A square matrix $A$ ($n\times n$) is **invertible** if some $A^{-1}$ satisfies $AA^{-1}=A^{-1}A=I$. The following are equivalent:

- $A$ is invertible;
- $\det A\ne0$;
- $\ker A=\{0\}$ ($AX=0$ only for $X=0$);
- $\operatorname{rank}A=n$; the columns form a basis;
- $AX=B$ has exactly one solution for every $B$.

For $2\times2$ matrices:
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$

Inverses reverse products: $(AB)^{-1}=B^{-1}A^{-1}$ (take off socks after shoes).

In practice, invert by Gaussian elimination on $(A\,|\,I)$ until it becomes $(I\,|\,A^{-1})$.

**Key idea:** invertible means no direction is crushed to zero.`,
    qs: [
      { q: r`$(AB)^{-1}=\,?$`, c: [r`$B^{-1}A^{-1}$`, r`$A^{-1}B^{-1}$`, r`$(BA)^{-1}$ only if they commute, otherwise undefined`, r`$A^{-1}+B^{-1}$`],
        a: 0, why: r`$(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=I$.` },
      { q: r`The inverse of $\begin{pmatrix}2&1\\1&1\end{pmatrix}$ is…`, c: [r`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`, r`$\begin{pmatrix}1&1\\1&2\end{pmatrix}$`, r`$\begin{pmatrix}-1&1\\1&-2\end{pmatrix}$`, r`$\begin{pmatrix}\tfrac12&1\\1&1\end{pmatrix}$`],
        a: 0, why: r`$ad-bc=1$, then swap $a,d$ and negate $b,c$.` },
      { q: 'Which condition does NOT guarantee that a square matrix A is invertible?', c: ['A has no zero entry', 'det A ≠ 0', 'the columns of A are independent', 'AX = 0 implies X = 0'],
        a: 0, why: r`$\begin{pmatrix}1&1\\1&1\end{pmatrix}$ has no zero entry but determinant 0.` }
    ] },

  { id: 'm2-06', title: 'The determinant', body: r`
The determinant of a square matrix is a number measuring **how the map scales volumes** (with a sign for orientation).
$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc.$$

[[fig:det-area]]

Properties to know:

- $\det(AB)=\det A\,\det B$ and $\det(A^T)=\det A$;
- swapping two rows changes the sign; adding a multiple of a row to another changes nothing;
- multiplying one row by $\lambda$ multiplies $\det$ by $\lambda$, so for $n\times n$, $\det(\lambda A)=\lambda^n\det A$;
- triangular matrix: product of the diagonal entries;
- $\det A\ne0\iff A$ invertible, and then $\det(A^{-1})=1/\det A$.

For $3\times3$ matrices, expand along a row or column (Laplace expansion), or reduce to triangular form first.

**Key idea:** determinant = volume scaling factor.`,
    qs: [
      { q: r`$\det\begin{pmatrix}2&1\\1&3\end{pmatrix}=\,?$`, c: ['5', '7', '6', '−5'],
        a: 0, why: r`$2\cdot3-1\cdot1=5$.` },
      { q: r`For a $3\times3$ matrix $A$, $\det(2A)=\,?$`, c: [r`$8\det A$`, r`$2\det A$`, r`$6\det A$`, r`$4\det A$`],
        a: 0, why: r`Each of the 3 rows is multiplied by 2: $2^3=8$.` },
      { q: r`A linear map of the plane has $\det=-3$. It…`, c: ['multiplies areas by 3 and reverses orientation', 'divides areas by 3', 'is not invertible', 'multiplies areas by −3, which is impossible'],
        a: 0, why: 'The absolute value is the area factor; the negative sign means a reflection is involved.' }
    ] },

  { id: 'm2-07', title: 'Change of basis', body: r`
The same linear map has different matrices in different bases. Let $P$ be the matrix whose **columns are the new basis vectors written in the old basis**. If $A$ is the matrix of $f$ in the old basis, then in the new one
$$A'=P^{-1}AP.$$

Read it right to left: convert new coordinates to old ($P$), apply $f$ ($A$), convert back ($P^{-1}$).

Matrices related this way are **similar**. Similar matrices describe the same map, so they share everything intrinsic:

- determinant and trace ($\operatorname{tr}A=\sum_i A_{ii}$);
- characteristic polynomial and eigenvalues;
- rank.

The whole point of diagonalization is to find a basis where $A'$ is as simple as possible.

**Key idea:** a good basis makes a map look simple; intrinsic quantities do not care.`,
    qs: [
      { q: r`If $P$ has the new basis vectors as columns, the matrix of $f$ in the new basis is…`, c: [r`$P^{-1}AP$`, r`$PAP^{-1}$`, r`$P^TAP$ always`, r`$AP$`],
        a: 0, why: r`$P$ maps new coordinates to old ones; $P^{-1}$ maps back.` },
      { q: 'Which quantity can differ between two similar matrices?', c: ['the entries in the first row', 'the determinant', 'the trace', 'the eigenvalues'],
        a: 0, why: 'Entries depend on the basis; determinant, trace and eigenvalues do not.' },
      { q: r`The trace of $\begin{pmatrix}4&7\\-2&1\end{pmatrix}$ is…`, c: ['5', '18', '3', '11'],
        a: 0, why: 'Sum of the diagonal: 4 + 1.' }
    ] },

  { id: 'm2-08', title: 'Eigenvalues and eigenvectors', body: r`
A non-zero vector $v$ is an **eigenvector** of $A$ with **eigenvalue** $\lambda$ if
$$Av=\lambda v:$$
$A$ only stretches $v$, without turning it.

$\lambda$ is an eigenvalue iff $A-\lambda I$ is not invertible, i.e. iff $\lambda$ is a root of the **characteristic polynomial** $\chi_A(\lambda)=\det(A-\lambda I)$.

Example: for $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $\chi_A(\lambda)=(2-\lambda)^2-1$, so $\lambda=1$ or $3$, with eigenvectors $(1,-1)$ and $(1,1)$.

[[fig:eigen]]

Useful checks: the sum of the eigenvalues (with multiplicity, over $\mathbb{C}$) is the **trace**, their product is the **determinant**. For a triangular matrix, the eigenvalues are the diagonal entries.

**Key idea:** eigenvectors are the directions a map leaves unchanged.`,
    qs: [
      { q: r`The eigenvalues of $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ are…`, c: ['1 and 3', '2 and 2', '0 and 4', '−1 and 3'],
        a: 0, why: r`$(2-\lambda)^2=1$. Check: sum 4 = trace, product 3 = det.` },
      { q: r`The eigenvalues of $\begin{pmatrix}5&8\\0&-2\end{pmatrix}$ are…`, c: ['5 and −2', '5 and 8', '3 and 0', 'none (not symmetric)'],
        a: 0, why: 'Triangular matrix: read the diagonal.' },
      { q: r`A $2\times2$ matrix has trace 7 and determinant 10. Its eigenvalues are…`, c: ['2 and 5', '3 and 4', '1 and 10', '−2 and −5'],
        a: 0, why: r`Roots of $\lambda^2-7\lambda+10=0$.` }
    ] },

  { id: 'm2-09', title: 'Diagonalization', body: r`
$A$ is **diagonalizable** if there is a basis of eigenvectors. Then, with $P$ the eigenvector matrix and $D$ the diagonal matrix of eigenvalues,
$$A=PDP^{-1}.$$

Sufficient condition: $n$ **distinct** eigenvalues for an $n\times n$ matrix (eigenvectors of distinct eigenvalues are independent).

Not every matrix is diagonalizable: $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ has the single eigenvalue 1, but only one independent eigenvector, $(1,0)$. A rotation by $90^\circ$ has no real eigenvalue at all (its eigenvalues are $\pm i$).

Why it matters: powers become easy,
$$A^k=PD^kP^{-1},$$
$$D^k=\operatorname{diag}(\lambda_1^k,\dots,\lambda_n^k).$$
This solves recurrences (Fibonacci), Markov chains, and linear differential equations.

**Key idea:** in the eigenbasis, the map acts on each axis independently.`,
    qs: [
      { q: r`An $n\times n$ real matrix with $n$ distinct real eigenvalues is…`, c: ['diagonalizable', 'not necessarily diagonalizable', 'symmetric', 'orthogonal'],
        a: 0, why: 'Eigenvectors for distinct eigenvalues are independent, so they form a basis.' },
      { q: r`$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ is…`, c: ['not diagonalizable', 'diagonalizable with eigenvalues 1 and 1', 'diagonalizable with eigenvalues 0 and 2', 'not invertible'],
        a: 0, why: r`$A-I$ has rank 1, so the eigenspace for 1 is only a line.` },
      { q: r`If $A=PDP^{-1}$, then $A^{10}=\,?$`, c: [r`$PD^{10}P^{-1}$`, r`$P^{10}D^{10}P^{-10}$`, r`$D^{10}$`, r`$10\,PDP^{-1}$`],
        a: 0, why: r`The inner $P^{-1}P$ factors cancel in $(PDP^{-1})(PDP^{-1})\cdots$.` }
    ] },

  { id: 'm2-10', title: 'Inner products and orthogonality', body: r`
An **inner product** generalizes the dot product: $\langle u,v\rangle=\sum_i u_iv_i$ in $\mathbb{R}^n$. It gives lengths $\|u\|=\sqrt{\langle u,u\rangle}$ and angles.

**Cauchy–Schwarz**: $|\langle u,v\rangle|\le\|u\|\,\|v\|$, with equality iff $u,v$ are collinear.

Vectors are **orthogonal** if $\langle u,v\rangle=0$. In an **orthonormal basis** $(e_i)$, coordinates are just inner products:
$$v=\sum_i\langle v,e_i\rangle\,e_i,$$
$$\|v\|^2=\sum_i\langle v,e_i\rangle^2.$$

The **orthogonal projection** of $v$ onto the line of a unit vector $u$ is $\langle v,u\rangle\,u$; it is the closest point of that line to $v$.

**Gram–Schmidt** turns any basis into an orthonormal one: subtract from each vector its projections on the previous ones, then normalize.

**Key idea:** with an orthonormal basis, coordinates and lengths cost one inner product each.`,
    qs: [
      { q: r`The projection of $v=(3,4)$ onto the line spanned by $u=(1,0)$ is…`, c: [r`$(3,0)$`, r`$(0,4)$`, r`$(3,4)$`, r`$(5,0)$`],
        a: 0, why: r`$\langle v,u\rangle u=3\,(1,0)$.` },
      { q: 'Cauchy–Schwarz is an equality exactly when…', c: ['u and v are collinear', 'u and v are orthogonal', 'u and v have the same length', 'always'],
        a: 0, why: r`Equality forces $v$ to be a multiple of $u$ (or one of them to be 0).` },
      { q: r`$(e_1,e_2)$ is orthonormal and $v=2e_1-e_2$. $\|v\|=\,?$`, c: [r`$\sqrt5$`, '1', '3', r`$\sqrt3$`],
        a: 0, why: r`$\|v\|^2=2^2+(-1)^2=5$ (Pythagoras in an orthonormal basis).` }
    ] },

  { id: 'm2-11', title: 'Symmetric matrices and the spectral theorem', body: r`
A real matrix is **symmetric** if $A^T=A$.

**Spectral theorem**: a real symmetric matrix has only **real** eigenvalues, and there is an **orthonormal** basis of eigenvectors. Equivalently,
$$A=QDQ^T,\qquad Q^TQ=I,$$
with $D$ diagonal and $Q$ orthogonal.
Eigenvectors for distinct eigenvalues are automatically orthogonal.

$A$ is **positive definite** if $x^TAx>0$ for all $x\ne0$, which holds iff all its eigenvalues are $>0$.

Symmetric matrices are everywhere in physics: inertia tensors, covariance matrices, Hessians at a critical point, and Hermitian operators in quantum mechanics (the complex version, $A^*=A$, with real eigenvalues as measurable values).

**Key idea:** symmetric means "stretch along perpendicular axes".`,
    qs: [
      { q: 'A real symmetric matrix…', c: ['always has real eigenvalues and an orthonormal eigenbasis', 'may have complex eigenvalues', 'is always invertible', 'is always positive definite'],
        a: 0, why: r`Spectral theorem. Invertibility fails as soon as 0 is an eigenvalue, e.g. $\begin{pmatrix}1&1\\1&1\end{pmatrix}$.` },
      { q: 'For a real symmetric matrix, eigenvectors for distinct eigenvalues are…', c: ['orthogonal', 'collinear', 'equal', 'of equal length'],
        a: 0, why: r`$\lambda\langle u,v\rangle=\langle Au,v\rangle=\langle u,Av\rangle=\mu\langle u,v\rangle$, so $\langle u,v\rangle=0$.` },
      { q: r`$\begin{pmatrix}2&1\\1&2\end{pmatrix}$ is…`, c: ['positive definite', 'negative definite', 'not diagonalizable', 'singular'],
        a: 0, why: 'Its eigenvalues are 1 and 3, both positive.' }
    ] },

  { id: 'm2-12', title: 'Application: linear differential systems', body: r`
A system of linear ODEs with constant coefficients reads $X'(t)=AX(t)$. Its solution is
$$X(t)=e^{tA}X(0),\qquad e^{tA}=\sum_{k\ge0}\frac{t^kA^k}{k!}.$$

If $A=PDP^{-1}$, then $e^{tA}=P\,e^{tD}P^{-1}$ with $e^{tD}=\operatorname{diag}(e^{\lambda_1t},\dots,e^{\lambda_nt})$. In the eigenbasis the system **decouples** into independent modes $y_i'=\lambda_iy_i$, so $y_i(t)=y_i(0)e^{\lambda_it}$.

Stability: all solutions tend to 0 iff every eigenvalue has **negative real part**. Complex eigenvalues $a\pm ib$ give oscillations $e^{at}\cos(bt)$.

Example: the harmonic oscillator $x''=-\omega^2x$ becomes, with $X=(x,x')$, the matrix $\begin{pmatrix}0&1\\-\omega^2&0\end{pmatrix}$, with eigenvalues $\pm i\omega$: pure oscillation.

**Key idea:** eigenvalues of $A$ are the growth rates and frequencies of the system.`,
    qs: [
      { q: r`$X'=AX$ with $A$ having eigenvalues $-1$ and $-3$. As $t\to\infty$, every solution…`, c: ['tends to 0', 'diverges', 'oscillates forever', 'stays constant'],
        a: 0, why: r`Each mode decays like $e^{-t}$ or $e^{-3t}$.` },
      { q: r`The eigenvalues of $\begin{pmatrix}0&1\\-\omega^2&0\end{pmatrix}$ are…`, c: [r`$\pm i\omega$`, r`$\pm\omega$`, r`$0$ and $1$`, r`$-\omega^2$ and $1$`],
        a: 0, why: r`$\lambda^2+\omega^2=0$.` },
      { q: r`If $A=\operatorname{diag}(\lambda_1,\lambda_2)$, then $e^{tA}=\,?$`, c: [r`$\operatorname{diag}(e^{\lambda_1t},e^{\lambda_2t})$`, r`$\operatorname{diag}(1+\lambda_1t,1+\lambda_2t)$`, r`$e^{t}A$`, r`$\operatorname{diag}(e^{\lambda_1},e^{\lambda_2})\,t$`],
        a: 0, why: 'Powers of a diagonal matrix act entry by entry, so the exponential series does too.' }
    ] }
  ]
});
})();
