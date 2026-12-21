// Упрощённая факторизация матрицы в духе SVD из Surprise:
// прогноз = μ + b_u + b_i + q_i · p_u, обучение стохастическим градиентным спуском.
export type Matrix = (number | null)[][]

export function trainSvd(matrix: Matrix, factors = 2, epochs = 400, lr = 0.02, reg = 0.02): number[][] {
  let seed = 7
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
  const users = matrix.length
  const items = matrix[0].length
  const known: [number, number, number][] = []
  matrix.forEach((row, u) => row.forEach((value, i) => { if (value !== null) known.push([u, i, value]) }))
  const mean = known.reduce((sum, [, , r]) => sum + r, 0) / known.length
  const bu = Array<number>(users).fill(0)
  const bi = Array<number>(items).fill(0)
  const p = Array.from({ length: users }, () => Array.from({ length: factors }, () => (random() - 0.5) * 0.2))
  const q = Array.from({ length: items }, () => Array.from({ length: factors }, () => (random() - 0.5) * 0.2))

  for (let epoch = 0; epoch < epochs; epoch++) {
    for (const [u, i, r] of known) {
      const dot = p[u].reduce((sum, value, f) => sum + value * q[i][f], 0)
      const err = r - (mean + bu[u] + bi[i] + dot)
      bu[u] += lr * (err - reg * bu[u])
      bi[i] += lr * (err - reg * bi[i])
      for (let f = 0; f < factors; f++) {
        const pu = p[u][f]
        p[u][f] += lr * (err * q[i][f] - reg * pu)
        q[i][f] += lr * (err * pu - reg * q[i][f])
      }
    }
  }
  return matrix.map((_, u) => Array.from({ length: items }, (_, i) => {
    const dot = p[u].reduce((sum, value, f) => sum + value * q[i][f], 0)
    return Math.min(5, Math.max(1, mean + bu[u] + bi[i] + dot))
  }))
}
