import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import modelUrl from './assets/home.glb?url'

// Each stop pairs an eye position with a point of interest in the concept model.
const stops = {
  living: [[.91,1.6,2.97],[-2,1.42,-1.55]],
  dining: [[2.7,1.51,1.99],[1.85,1.14,-1.29]],
  kitchen: [[3.1,1.65,3.29],[5.52,1.28,-.27]],
  bedroom: [[-3.59,4.94,.49],[-.62,4.29,-1.95]],
  entry: [[-4.94,1.58,3.35],[-1.28,1.88,-1.1]],
  stairs: [[-5.94,2.41,2.1],[-5.7,4.11,-1.33]],
  landing: [[1.65,5.02,.94],[-1.8,1.25,1.82]],
}
const points = {
  living: [-2,1.14,1.18], dining: [2,1.31,-1.26], kitchen: [4.8,1.28,1.2],
  bedroom: [-.85,4.51,-1.95],
}

// Batch the repeated furniture parts once, keeping floors independently switchable.
function batch(group) {
  const sets = new Map()
  for (const mesh of group.children) {
    mesh.updateMatrix()
    const geometry = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone()
    if (!sets.has(mesh.material)) sets.set(mesh.material, [])
    sets.get(mesh.material).push(geometry.applyMatrix4(mesh.matrix))
  }
  group.clear()
  sets.forEach((parts, material) => group.add(new T.Mesh(mergeGeometries(parts), material)))
}

export async function createHome(canvas, pins, onFailure) {
  const { scene: home } = await new GLTFLoader().loadAsync(modelUrl)
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  home.children.forEach(batch)
  home.traverse(obj => {
    if (!obj.isMesh) return
    obj.castShadow = !obj.material.transparent && obj.parent.name !== 'Enclosure'
    obj.receiveShadow = true
  })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.type = T.PCFShadowMap
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(40, 1, .035, 100)
  const sun = new T.DirectionalLight(0xffeed7, 2.1)
  sun.position.set(-3, 9, 6)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.normalBias = .025
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 })
  sun.shadow.camera.updateProjectionMatrix()
  const lamp = new T.PointLight(0xffc680, 13, 9)
  lamp.position.set(-2, 4.23, 2.06)
  scene.add(home, sun, lamp, new T.HemisphereLight(0xfff7ed, 0xdcb899, 1.28))
  const ground = home.getObjectByName('Ground')
  const upper = home.getObjectByName('Upper')
  const shell = home.getObjectByName('Enclosure')
  let stop, floor, yaw, pitch, zoom, drag
  const target = new T.Vector3()
  const direction = new T.Spherical()
  const pin = new T.Vector3()
  function draw() {
    if (!floor) return
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    camera.aspect = w/h
    camera.fov = stop ? 80/zoom : 40
    camera.updateProjectionMatrix()
    if (stop) {
      camera.position.fromArray(stops[stop][0])
      target.setFromSphericalCoords(1,pitch,yaw).add(camera.position)
    } else {
      target.set(0, floor === 'ground' ? 1.35 : floor === 'upper' ? 4.85 : 3, 0)
      const radius = Math.max(floor === 'all' ? 19 : 16, 25/camera.aspect)/zoom
      camera.position.setFromSphericalCoords(radius,pitch,yaw).add(target)
    }
    camera.lookAt(target)
    renderer.render(scene,camera)
    for (const button of pins.querySelectorAll('[data-room]')) {
      pin.fromArray(points[button.dataset.room]).project(camera)
      button.style.left = (pin.x + 1)*50 + '%'
      button.style.top = (1 - pin.y)*50 + '%'
      button.hidden = pin.z > 1 || pin.z < -1 || Math.abs(pin.x) > 1 || Math.abs(pin.y) > 1
    }
  }
  function view(nextFloor, nextStop) {
    floor = nextFloor
    stop = nextStop
    ground.visible = !!stop || floor !== 'upper'
    upper.visible = !!stop || floor !== 'ground'
    shell.visible = !!stop
    renderer.shadowMap.needsUpdate = true
    zoom = 1
    yaw = .28
    pitch = 1.14
    if (stop) {
      const [eye, aim] = stops[stop]
      direction.setFromVector3(new T.Vector3(...aim).sub(new T.Vector3(...eye)))
      yaw = direction.theta
      pitch = direction.phi
    }
    draw()
  }
  function start(e) {
    if (!e.isPrimary) return
    canvas.setPointerCapture(e.pointerId)
    drag = [e.clientX,e.clientY,yaw,pitch]
  }
  function move(e) {
    if (!drag || !canvas.hasPointerCapture(e.pointerId)) return
    yaw = drag[2] - (e.clientX-drag[0])*.009
    pitch = T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.007,.15,stop ? 2.95 : 1.55)
    draw()
  }
  const observer = new ResizeObserver(() => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false)
    draw()
  })
  observer.observe(canvas)
  canvas.addEventListener('pointerdown',start)
  canvas.addEventListener('pointermove',move)
  canvas.addEventListener('webglcontextlost',onFailure)
  return {
    view,
    adjust(turn,scale) {
      yaw += turn
      zoom = T.MathUtils.clamp(zoom*scale,.8,2.4)
      draw()
    },
    dispose() {
      observer.disconnect()
      canvas.removeEventListener('pointerdown',start)
      canvas.removeEventListener('pointermove',move)
      canvas.removeEventListener('webglcontextlost',onFailure)
      home.traverse(obj => {
        if (obj.isMesh) {
          obj.geometry.dispose()
          obj.material.dispose()
        }
      })
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}
