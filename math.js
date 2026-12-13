'use strict';

const MakkahMath = (() => {
  const weightSets = [[1, 1, 2], [1, -2, 1], [2, -1, -1]];
  const residualSets = [[3, -2, 1], [3, 2, 1], [-3, -1, 2]];
  const sum = values => values.reduce((total, value) => total + value, 0);
  const decimalCut = (n, k) => {
    const base = 10 ** k;
    const q = Math.floor(n / base);
    const r = n % base;
    return { n, k, base, q, r, complement: base - r };
  };
  const gcd = (a, b) => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) [a, b] = [b, a % b];
    return a;
  };
  const rational = (n, d) => {
    const divisor = gcd(n, d);
    const denominator = Math.abs(d) / divisor;
    const numerator = Math.sign(d) * n / divisor;
    return denominator === 1 ? String(numerator) : numerator + '/' + denominator;
  };
  const weightedCenter = (weights, reference) => {
    const total = sum(weights);
    const first = sum(weights.map((weight, index) => index * weight));
    return {
      total, first, moment: first - reference * total,
      stationary: total === 0,
      center: total ? rational(first, total) : null
    };
  };
  const transfer = (surplus, deficit, requested) => {
    const units = Math.min(requested, surplus, deficit);
    return { surplus, deficit, units, balance: surplus - deficit, mass: surplus + deficit - 2 * units };
  };
  const stockPath = (capacity, q, initial) => {
    const residuals = [...initial];
    const total = q + sum(residuals);
    const rows = [];
    let stock = q;
    while (true) {
      rows.push({ stock, residuals: [...residuals], mass: sum(residuals.map(Math.abs)) });
      const slot = residuals.findIndex(r => (r > 0 && stock < capacity) || (r < 0 && stock > 0));
      if (slot < 0) break;
      const direction = Math.sign(residuals[slot]);
      residuals[slot] -= direction;
      stock += direction;
    }
    return { total, rows, closes: rows.at(-1).mass === 0 };
  };
  const compose = d => {
    const copies = 2 ** d;
    return { copies, blocks: 102 * copies, positions: 1_000_000_000_000 * copies };
  };
  return { weightSets, residualSets, decimalCut, weightedCenter, transfer, stockPath, compose };
})();
