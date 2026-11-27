import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const TURN_SECONDS = 4
const BACKGROUND = '#000000'

function scratchTexture() {
  const S = 1024
  const canvas = Object.assign(document.createElement('canvas'), { width: S, height: S })
  const g = canvas.getContext('2d')!
  g.fillStyle = '#5a5a5a'
  g.fillRect(0, 0, S, S)
  for (let i = 0; i < 4000; i++) {
    const v = (70 + Math.random() * 40) | 0
    g.strokeStyle = `rgba(${v},${v},${v},.35)`
    g.lineWidth = 1
    const y = Math.random() * S
    g.beginPath()
    g.moveTo(0, y)
    g.lineTo(S, y + (Math.random() - 0.5) * 20)
    g.stroke()
  }
  for (let i = 0; i < 260; i++) {
    const v = Math.random() < 0.5 ? 20 : 160
    g.strokeStyle = `rgba(${v},${v},${v},${0.3 + Math.random() * 0.5})`
    g.lineWidth = Math.random() * 1.6 + 0.3
    const x = Math.random() * S
    const y = Math.random() * S
    const a = Math.random() * Math.PI
    const l = 20 + Math.random() * 180
    g.beginPath()
    g.moveTo(x, y)
    g.quadraticCurveTo(x + (Math.cos(a) * l) / 2 + 10, y + (Math.sin(a) * l) / 2, x + Math.cos(a) * l, y + Math.sin(a) * l)
    g.stroke()
  }
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * S
    const y = Math.random() * S
    const r = 30 + Math.random() * 120
    const gradient = g.createRadialGradient(x, y, 0, x, y, r)
    gradient.addColorStop(0, 'rgba(140,140,140,.25)')
    gradient.addColorStop(1, 'rgba(140,140,140,0)')
    g.fillStyle = gradient
    g.fillRect(x - r, y - r, r * 2, r * 2)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(0.6, 0.6)
  return texture
}

function traceShapes(img: HTMLImageElement, W = 600) {
  const H = Math.round((W * img.height) / img.width)
  const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H })
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(img, 0, 0, W, H)
  const data = ctx.getImageData(0, 0, W, H).data
  const ink = new Uint8Array(W * H)
  for (let i = 0; i < W * H; i++) ink[i] = data[i * 4 + 3] > 128 && data[i * 4] < 128 ? 1 : 0
  const at = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H && ink[y * W + x] === 1
  const seen = new Uint8Array(W * H)
  const DX = [1, 1, 0, -1, -1, -1, 0, 1]
  const DY = [0, 1, 1, 1, 0, -1, -1, -1]
  const shapes: THREE.Shape[] = []

  for (let sy = 0; sy < H; sy++) for (let sx = 0; sx < W; sx++) {
    const si = sy * W + sx
    if (!ink[si] || seen[si]) continue
    let size = 0
    const stack = [si]
    seen[si] = 1
    while (stack.length) {
      const p = stack.pop()!
      const x = p % W
      const y = (p / W) | 0
      size++
      for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]])
        if (at(nx, ny) && !seen[ny * W + nx]) { seen[ny * W + nx] = 1; stack.push(ny * W + nx) }
    }
    if (size < 200) continue

    const pts: [number, number][] = []
    let cx = sx
    let cy = sy
    let b = 4
    for (let guard = 0; guard < W * H; guard++) {
      pts.push([cx, cy])
      let moved = false
      for (let i = 1; i <= 8; i++) {
        const k = (b + i) % 8
        const nx = cx + DX[k]
        const ny = cy + DY[k]
        if (at(nx, ny)) {
          const pk = (b + i - 1) % 8
          const px = cx + DX[pk]
          const py = cy + DY[pk]
          b = DX.findIndex((dx, j) => dx === px - nx && DY[j] === py - ny)
          cx = nx
          cy = ny
          moved = true
          break
        }
      }
      if (!moved || (cx === sx && cy === sy)) break
    }

    let smooth = pts
    for (let pass = 0; pass < 3; pass++)
      smooth = smooth.map((_, i) => {
        let ax = 0
        let ay = 0
        for (let j = -3; j <= 3; j++) {
          const q = smooth[(i + j + smooth.length) % smooth.length]
          ax += q[0]
          ay += q[1]
        }
        return [ax / 7, ay / 7]
      })
    smooth = smooth.filter((_, i) => i % 2 === 0)
    const k = 2 / W
    shapes.push(new THREE.Shape(smooth.map(([x, y]) => new THREE.Vector2((x - W / 2) * k, -(y - H / 2) * k))))
  }
  return shapes
}

export interface LogoScene {
  resize: (width: number, height: number) => void
  start: () => void
  stop: () => void
  dispose: () => void
}

export async function createLogoScene(canvas: HTMLCanvasElement, logoUrl: string, { animate }: { animate: boolean }): Promise<LogoScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(BACKGROUND)
  const room = new RoomEnvironment()
  for (const [y, w] of [[3, 14], [-2.5, 8]]) {
    const box = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 6, 6), side: THREE.DoubleSide }))
    box.position.set(0, y, 9)
    room.add(box)
  }
  for (const x of [-7, 7]) {
    const box = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 5, 5), side: THREE.DoubleSide }))
    box.position.set(x, 0, 3)
    box.lookAt(0, 0, 0)
    room.add(box)
  }
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTarget = pmrem.fromScene(room, 0.04)
  scene.environment = envTarget.texture
  const key = new THREE.DirectionalLight('#ffffff', 3)
  key.position.set(-2, 3, 5)
  scene.add(key)

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
  camera.position.set(0, 0, 4.8)

  const img = new Image()
  img.src = logoUrl
  await img.decode()

  const scratches = scratchTexture()
  const material = new THREE.MeshStandardMaterial({
    color: 0xe8e8e8, metalness: 1, roughness: 0.55, roughnessMap: scratches, bumpMap: scratches, bumpScale: 0.6, envMapIntensity: 2,
  })

  const logo = new THREE.Group()
  const pieces = traceShapes(img).map((shape, i) => {
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.28, bevelEnabled: true, bevelThickness: 0.05,
      bevelSize: 0.04, bevelOffset: -0.06, bevelSegments: 10, curveSegments: 4,
    })
    geometry.computeBoundingBox()
    const center = geometry.boundingBox!.getCenter(new THREE.Vector3())
    geometry.translate(-center.x, -center.y, -center.z)
    const mesh = new THREE.Mesh(geometry, material)
    mesh.userData.home = new THREE.Vector3(center.x * 1.08, center.y * 1.08, 0)
    mesh.userData.phase = i * 1.7
    logo.add(mesh)
    return mesh
  })
  const tilt = new THREE.Group()
  tilt.rotation.set(-0.35, 0, -0.45)
  tilt.add(logo)
  scene.add(tilt)

  let t0 = performance.now()
  let paused = 0

  const render = (t: number) => {
    const a = (t / TURN_SECONDS) * Math.PI * 2
    logo.rotation.y = a
    const w = (t / (TURN_SECONDS * 3)) * Math.PI * 2
    for (const piece of pieces) {
      const s = w * 3 + piece.userData.phase
      piece.position.copy(piece.userData.home)
      piece.position.z = Math.sin(s) * 0.12
      piece.rotation.x = Math.sin(s) * 0.08
      piece.rotation.y = Math.cos(s) * 0.08
    }
    renderer.render(scene, camera)
  }

  const staticFrame = () => render(0.6)

  return {
    resize(width, height) {
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.position.z = 4.8 / Math.min(1, camera.aspect)
      camera.updateProjectionMatrix()
      if (!animate) staticFrame()
    },
    start() {
      if (!animate) return staticFrame()
      if (paused) t0 += performance.now() - paused
      paused = 0
      renderer.setAnimationLoop(now => render((now - t0) / 1000))
    },
    stop() {
      renderer.setAnimationLoop(null)
      paused = performance.now()
    },
    dispose() {
      renderer.setAnimationLoop(null)
      for (const piece of pieces) piece.geometry.dispose()
      material.dispose()
      scratches.dispose()
      envTarget.dispose()
      pmrem.dispose()
      renderer.dispose()
    },
  }
}
