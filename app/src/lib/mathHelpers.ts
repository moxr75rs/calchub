// Shared math/statistics helpers used across the Math calculator tools

export function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a))
  b = Math.abs(Math.round(b))
  while (b) {
    ;[a, b] = [b, a % b]
  }
  return a
}

export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0
  return Math.abs(a * b) / gcd(a, b)
}

export function gcdMany(nums: number[]): number {
  return nums.reduce((acc, n) => gcd(acc, n))
}

export function lcmMany(nums: number[]): number {
  return nums.reduce((acc, n) => lcm(acc, n))
}

export function factorsOf(n: number): number[] {
  n = Math.abs(Math.round(n))
  if (n === 0) return []
  const result: number[] = []
  for (let i = 1; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      result.push(i)
      if (i !== n / i) result.push(n / i)
    }
  }
  return result.sort((a, b) => a - b)
}

export function primeFactorization(n: number): { prime: number; exp: number }[] {
  n = Math.abs(Math.round(n))
  const factors: { prime: number; exp: number }[] = []
  let num = n
  for (let p = 2; p * p <= num; p++) {
    if (num % p === 0) {
      let exp = 0
      while (num % p === 0) {
        num /= p
        exp++
      }
      factors.push({ prime: p, exp })
    }
  }
  if (num > 1) factors.push({ prime: num, exp: 1 })
  return factors
}

export function mean(data: number[]): number {
  if (!data.length) return 0
  return data.reduce((a, b) => a + b, 0) / data.length
}

export function median(data: number[]): number {
  if (!data.length) return 0
  const sorted = [...data].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
}

export function modeOf(data: number[]): number[] {
  if (!data.length) return []
  const freq = new Map<number, number>()
  data.forEach((n) => freq.set(n, (freq.get(n) || 0) + 1))
  const max = Math.max(...freq.values())
  if (max === 1) return []
  return [...freq.entries()].filter(([, c]) => c === max).map(([v]) => v).sort((a, b) => a - b)
}

export function variance(data: number[], sample = true): number {
  if (data.length < (sample ? 2 : 1)) return 0
  const m = mean(data)
  const sumSq = data.reduce((acc, x) => acc + (x - m) ** 2, 0)
  return sumSq / (sample ? data.length - 1 : data.length)
}

export function stdDev(data: number[], sample = true): number {
  return Math.sqrt(variance(data, sample))
}

// Standard normal CDF via Abramowitz-Stegun erf approximation
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1
  x = Math.abs(x)
  const a1 = 0.254829592,
    a2 = -0.284496736,
    a3 = 1.421413741,
    a4 = -1.453152027,
    a5 = 1.061405429,
    p = 0.3275911
  const t = 1 / (1 + p * x)
  const y = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x)
  return sign * y
}

export function normalCDF(z: number): number {
  return 0.5 * (1 + erf(z / Math.sqrt(2)))
}

// Z critical values for common confidence levels
export const zTable: Record<string, number> = {
  '80': 1.282,
  '85': 1.44,
  '90': 1.645,
  '95': 1.96,
  '98': 2.326,
  '99': 2.576,
  '99.9': 3.291,
}

export function parseNums(input: string): number[] {
  return input
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map(Number)
    .filter((n) => !isNaN(n))
}

export function isPrime(n: number): boolean {
  n = Math.abs(Math.round(n))
  if (n < 2) return false
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false
  return true
}
