/**
 * 
 * Project Euler #10
 * Find the sum of all the primes below two million.
 * 
 */

function* sieveOfAtkin(limit: number): Generator<number> {
    // Track what number is prime with array; initialize to all false
    const isPrime = Array.from({ length: limit }).fill(false);

    // Apply Sieve of Atkin rules
    for (let x = 1; x * x < limit; x++) {
        const sqX = x * x;
        for (let y = 1; y * y < limit; y++) {
            const sqY = y * y;
            const n1 = 4 * sqX + sqY;
            const n2 = 3 * sqX + sqY;
            const n3 = 3 * sqX - sqY;

            if (n1 < limit && (n1 % 12 === 1 || n1 % 12 === 5)) { 
                isPrime[n1] = !isPrime[n1];
            }
            if (n2 < limit && n2 % 12 === 7) {
                isPrime[n2] = !isPrime[n2];
            }
            if (x > y && n3 < limit && n3 % 12 === 11) {
                isPrime[n3] = !isPrime[n3];
            }
        }
    }

    // Eliminate multiples of squares
    for (let r = 5;  r * r < limit; r++) {
        const r2 = r * r;
        if (isPrime[r]) {
            for (let multiple = r2; multiple < limit; multiple += r2) {
                isPrime[multiple] = false;
            }
        }
    }

    // Yield primes incrementally
    if (limit > 2) yield 2;
    if (limit > 3) yield 3;

    for (let n = 5; n < limit; n++) {
        if (isPrime[n]) {
            yield n;
        }
    }
}

const sum = (iter: Iterable<number>) => {
  let acc = 0;
  for (const x of iter) acc += x;
  return acc;
};

const limit = 2000000;
const result = sum(sieveOfAtkin(limit));
console.log(`Sum of all primes below ${limit} is: ${result}`);


