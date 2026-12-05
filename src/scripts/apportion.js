// Seat-allocation methods used by the simulator.
// Every method gives each state/UT at least one seat.

function priorityFill(states, house, start, divisor) {
  const seats = start.slice();
  let total = seats.reduce((a, b) => a + b, 0);
  while (total < house) {
    let best = -1, bestP = -Infinity;
    for (let i = 0; i < states.length; i++) {
      const p = states[i].pop2011 / divisor(seats[i]);
      if (p > bestP) { bestP = p; best = i; }
    }
    seats[best]++; total++;
  }
  return seats;
}

const hh = (n) => Math.sqrt(n * (n + 1));     // Huntington–Hill (US House)
const webster = (n) => n + 0.5;               // Webster / Sainte-Laguë

export const METHODS = {
  hh: {
    label: 'Huntington–Hill',
    note: 'Strictly by 2011 population. The method the US House has used since 1941.',
    run: (s, H) => priorityFill(s, H, s.map(() => 1), hh),
  },
  webster: {
    label: 'Webster / Sainte-Laguë',
    note: 'Strictly by 2011 population, rounding at the half. Slightly kinder to big states than Huntington–Hill.',
    run: (s, H) => priorityFill(s, H, s.map(() => 1), webster),
  },
  hamilton: {
    label: 'Largest remainder',
    note: 'Give each state its exact quota, round down, then hand leftover seats to the biggest fractions.',
    run: (s, H) => {
      const P = s.reduce((a, b) => a + b.pop2011, 0);
      const q = s.map((x) => (x.pop2011 / P) * H);
      const seats = q.map((x) => Math.max(1, Math.floor(x)));
      let total = seats.reduce((a, b) => a + b, 0);
      const order = q.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]);
      let k = 0;
      while (total < H) { seats[order[k % order.length][1]]++; total++; k++; }
      return seats;
    },
  },
  noloss: {
    label: 'Population, but nobody loses',
    note: 'Every state keeps at least today’s seats; extra seats go by population (Huntington–Hill). Needs ≥ 543.',
    run: (s, H) => priorityFill(s, Math.max(H, 543), s.map((x) => x.seats), hh),
  },
  frozen: {
    label: 'Frozen shares, scaled',
    note: 'Keeps each state’s 1971-based share and just scales the House. This is the logic of the 132nd Amendment.',
    run: (s, H) => {
      // round-half-up of each scaled share, then fix the total by largest remainder
      const f = H / 543;
      const q = s.map((x) => x.seats * f);
      const seats = q.map((x) => Math.max(1, Math.floor(x)));
      let total = seats.reduce((a, b) => a + b, 0);
      const order = q.map((x, i) => [x - Math.floor(x), i]).sort((a, b) => b[0] - a[0]);
      let k = 0;
      while (total < H) { seats[order[k % order.length][1]]++; total++; k++; }
      return seats;
    },
  },
  amend132: {
    label: '132nd Amendment (×1.5)',
    note: 'Every state and UT gets 50% more seats, rounded up. 543 → 824. Shares stay frozen until 2051.',
    fixedHouse: 824,
    run: (s) => s.map((x) => Math.ceil(x.seats * 1.5)),
  },
};
