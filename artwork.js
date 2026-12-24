// A dotted trefoil surface. Draw once, from back to front.
const canvas = document.querySelector(".art canvas")
const ctx = canvas.getContext("2d")
const { sin, cos, PI } = Math

function curve(t) {
  return [
    sin(t) + 2 * sin(2*t),
    cos(t) - 2 * cos(2*t),
    -1.22 * sin(3*t)
  ]
}

function surface(t, angle) {
  const [x, y, z] = curve(t)
  const [nextX, nextY, nextZ] = curve(t + 0.001)
  const dx = nextX - x
  const dy = nextY - y
  const dz = nextZ - z
  const length = Math.hypot(dx, dy, dz)
  const flat = Math.hypot(dx, dy)
  const width = 0.79 + 0.12 * sin(3*t + 0.5)
  const u = width * cos(angle)
  const v = width * sin(angle)
  const px = x - u * dy / flat - v * dx * dz / (flat * length)
  const py = y + u * dx / flat - v * dy * dz / (flat * length)
  const pz = z + v * flat / length
  const tilt = -0.54
  const spin = 0.33
  const Y = py * cos(tilt) - pz * sin(tilt)
  const Z = py * sin(tilt) + pz * cos(tilt)
  return { x: px * cos(spin) - Y * sin(spin), y: px * sin(spin) + Y * cos(spin), z: Z }
}

const dots = []
for (let i = 0; i < 414; i++) {
  for (let j = 0; j < 76; j++) {
    const t = i * 2 * PI / 414
    const dot = surface(t, j * 2 * PI / 76 + 2*t)
    dots.push(dot)
  }
}

const xs = dots.map(dot => dot.x)
const ys = dots.map(dot => dot.y)
const minX = Math.min(...xs)
const maxX = Math.max(...xs)
const minY = Math.min(...ys)
const maxY = Math.max(...ys)
const scale = Math.min((canvas.width - 70) / (maxX - minX), (canvas.height - 80) / (maxY - minY))
dots.sort((a, b) => a.z - b.z)

for (const dot of dots) {
  const x = canvas.width / 2 + (dot.x - (minX + maxX) / 2) * scale
  const y = canvas.height / 2 + (dot.y - (minY + maxY) / 2) * scale
  const depth = (dot.z + 3.2) / 6.4
  const radius = 1.25 + 2.25 * depth
  ctx.fillStyle = "hsla(226, 95%, " + (76 - depth * 35) + "%, " + (0.34 + depth * 0.65) + ")"
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, 2 * PI)
  ctx.fill()
}
