// Run with node scripts/build-home.mjs. Coordinates are in metres, +Z faces the entry.
import { writeFile } from 'node:fs/promises'
import * as T from 'three'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// GLTFExporter uses this browser API for binary output.
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer()
    this.onloadend()
  }
}
const scene = new T.Scene()
const materials = new Map()
const shapes = {
  box: new T.BoxGeometry(),
  soft: new RoundedBoxGeometry(1,1,1,2,.12),
  drum: new T.CylinderGeometry(.5,.5,1,24),
  orb: new T.SphereGeometry(.5,16,10),
  ring: new T.TorusGeometry(.5,.012,8,48),
}
const ivory = 0xffefd6, floor = 0xdac1a6, wood = 0x75442b, oak = 0xb07a4c
const dark = 0x36241c, gold = 0xb88848, glow = 0xffcc80, glass = 0xadc9c8
function group(name) {
  const node = new T.Group()
  node.name = name
  scene.add(node)
  return node
}
let level = group('Ground')
function add(color,x,y,z,w,h,d,shape='box',angle=0) {
  if (!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({
    color, roughness: .73, metalness: color === gold ? .36 : 0,
    ...(color === glow && {emissive: 0xffad52}),
    ...(color === glass && {transparent:true, opacity:.28, depthWrite:false}),
  }))
  const mesh = new T.Mesh(shapes[shape], materials.get(color))
  mesh.scale.set(w,h,d)
  mesh.position.set(x,y,z)
  mesh.rotation.y = angle
  level.add(mesh)
  return mesh
}
function plant(x,y,z) {
  add(floor,x,y+.25,z,.52,.5,.52,'drum')
  for(let i=0;i<10;i++){
    const a=i*2.4
    const leaf=add(i%2?0x536534:0x738048,x+.22*Math.sin(a),y+.82+i*.035,z+.22*Math.cos(a),.19,1,.09,'orb',a)
    leaf.rotation.order='YXZ'
    leaf.rotation.x=.8-i*.07
  }
}
function seat(x,z,a) {
  add(oak,x,.25,z,.5,.5,.46,'soft',a)
  add(floor,x,.52,z,.58,.14,.56,'soft',a)
  add(floor,x-.24*Math.sin(a),.76,z-.24*Math.cos(a),.58,.55,.12,'soft',a)
}
function lamp(x,y,z) {
  add(gold,x,y+.22,z,.08,.44,.08,'drum')
  add(glow,x,y+.43,z,.38,.33,.38,'drum')
}
function windowFrame(x,y,z,w,h,a=0) {
  add(0xd7e2de,x,y,z,w,h,.08,'box',a)
  for(let j=-2;j<=2;j++) add(dark,x+w*j/4*Math.cos(a),y,z-w*j/4*Math.sin(a),.06,h,.13,'box',a)
  add(dark,x,y+.36,z,w,.055,.13,'box',a)
}
add(floor,0,-.12,0,14,.24,7)
for(let i=-6;i<=6;i++) add(0xcbb299,i,.002,0,.008,.004,7)
add(wood,-3,1.7,-3.52,8,3.4,.16)
add(ivory,5.1,1.7,-3.52,3.8,3.4,.16)
windowFrame(2.1,1.7,-3.52,2.2,3.4)
windowFrame(-7,1.7,0,7,3.4,Math.PI/2)
// TV wall, open walnut shelves and brass reveals
add(0xf2ddc1,-2,1.7,-3.37,3.45,3.4,.16)
add(0x181719,-2,1.58,-3.24,2,.99,.11)
add(wood,-2,.29,-3,5.6,.58,.78)
for(const x of [-4.25,.25]){
  add(dark,x,1.93,-3.37,1,2.7,.15)
  for(let i=0;i<4;i++){
    add(oak,x,.62+i*.69,-3.12,1,.06,.54)
    add(glow,x,1.26+i*.69,-3.12,.94,.023,.18)
    add(i%2?gold:ivory,x, .83+i*.69,-3.08,.28,.35,.28,'orb')
  }
}
// Lounge
add(0xb1977d,-2,.019,1.23,5.35,.035,4.12,'soft')
add(wood,-2,.18,2.65,4.4,.26,1.05,'soft')
add(floor,-2,.62,3.07,4.42,.82,.29,'soft')
for(let i=0;i<4;i++){
  const x=-3.65+i*1.1
  add(ivory,x,.43,i===0?2.05:2.61,1.09,.38,i===0?2.14:.98,'soft')
  add(ivory,x,.84,2.81,1.05,.62,.31,'soft').rotation.x=.13
  if(i!==2) add(i?oak:wood,x,.79,2.51,.49,.5,.19,'soft',.2).rotation.z=.21
}
add(ivory,-4.19,.56,2.5,.28,.65,1.3,'soft')
add(wood,-1.92,.26,.91,1.94,.47,.97,'soft')
add(oak,-1.92,.51,.91,1.96,.06,.99)
add(gold,-1.65,.61,.91,.45,.14,.45,'drum')
add(0xc99367,.1,.55,.63,.91,.94,.95,'soft',-.45)
// Dining
add(wood,2,.42,-1.26,1.28,.84,.55)
add(oak,2,.87,-1.26,2.54,.1,1.17,'soft')
for(const x of [1.26,2,2.74]) {seat(x,-2.19,0);seat(x,-.33,Math.PI)}
add(glow,2,2.36,-1.26,1.65,.055,.055)
for(const x of [1.45,2.55]) add(gold,x,2.84,-1.26,.02,1,.02)
// Kitchen
add(wood,6.99,1.7,0,.13,3.4,7)
for(let i=0;i<5;i++){
  const z=-2.72+i*1.06
  add(oak,6.49,.47,z,.88,.94,1.04)
  add(floor,6.61,2.59,z,.64,1.4,1.04)
  add(gold,6.03,.82,z,.03,.035,.45)
}
add(ivory,6.45,.99,-.6,1,.1,5.36)
add(glow,6.4,1.86,-.6,.08,.05,5.36)
add(dark,6.43,1.05,-1,.68,.02,.96)
add(wood,4.83,.51,.83,.9,1.02,2.93)
add(ivory,4.72,1.06,.83,1.27,.1,3)
for (const z of [-.62,2.28]) add(ivory,4.72,.51,z,1.27,1.02,.1)
for(const z of [.18,1,1.82]) seat(3.74,z,-Math.PI/2)
plant(-4.93,0,-2.35)
plant(6.36,0,2.79)
for(let i=1;i<=18;i++){
  add(oak,-5.94,i*3.4/18-.1,3.22-i*.27,1.55,.19,.28)
  add(glow,-5.94,i*3.4/18-.035,3.36-i*.27,1.48,.024,.01)
}
level=group('Upper')
add(floor,.95,3.3,-1.38,12.1,.2,4.24)
add(floor,-6.05,3.3,-2.49,1.9,.2,2.02)
add(wood,0,5.06,-3.52,14,3.32,.16)
add(ivory,6.99,5.06,-1.38,.13,3.32,4.23)
windowFrame(-7,5.06,0,7,3.32,Math.PI/2)
add(ivory,2.68,5.06,-1.98,.15,3.32,3.05)
for(const x of [-.85,4.86]){
  add(oak,x,5,-3.36,3.75,3.2,.12)
  for(let i=-12;i<=12;i++) add(wood,x+i*.15,5,-3.28,.025,3.2,.04)
  add(glow,x,5.41,-3.2,2.23,.05,.05)
  add(floor,x,4.4,-3.14,2.25,1.86,.16,'soft')
  add(wood,x,3.62,-1.98,2.22,.4,2.32,'soft')
  add(ivory,x,3.96,-1.98,2.22,.37,2.32,'soft')
  add(x<0?oak:0x77714c,x,4.15,-1.32,2.25,.07,.68,'soft')
  for(const sign of [-1,1]){
    add(ivory,x+sign*.53,4.27,-2.76,.98,.28,.54,'soft')
    add(wood,x+sign*1.5,3.75,-2.89,.68,.7,.79)
    lamp(x+sign*1.5,4.1,-2.89)
  }
}
plant(-3.37,3.4,-2.75)
add(glass,.95,3.91,.72,12.1,1.02,.04)
add(gold,.95,4.46,.72,12.1,.055,.065)
for(let i=-5;i<=7;i+=2) add(gold,i,3.93,.72,.035,1.06,.035)
for(let i=0;i<3;i++){
  add(glow,-2,4.38+i*.45,2.06,1.35+i*.54,1.35+i*.54,1,'ring').rotation.x=Math.PI/2
  if (i === 0) add(gold,-2,5.55,2.06,.015,2.34,.015)
}
level=group('Enclosure')
add(ivory,0,6.8,0,14,.16,7)
windowFrame(0,3.35,3.62,14,6.7)
add(ivory,6.99,5.05,2.14,.13,3.3,2.86)
const bytes = await new GLTFExporter().parseAsync(scene,{binary:true,trs:true})
await writeFile(new URL('../src/assets/home.glb',import.meta.url), new Uint8Array(bytes))
