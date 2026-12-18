import { useEffect, useRef, useState } from 'react'
import home from './assets/home-tour.png'
import './home-tour.css'

const rooms = {
  living: { name: 'Living room', pin: [34,74], crop: '268 428 550 490' },
  dining: { name: 'Dining room', pin: [62,62], crop: '798 462 326 277' },
  kitchen: { name: 'Kitchen', pin: [82,68], crop: '1110 489 350 370' },
  bedroom: { name: 'Primary bedroom', pin: [52,30], crop: '533 125 505 289' },
}
const route = [['entry','Entry'], ['stairs','Staircase'], ['landing','Upper landing']]
const details = [
  ['Stone wall', '507 452 203 118', 'Pale veining softens the contrast between the screen and the walnut shelves.', 63,17],
  ['Walnut', '705 462 101 220', 'Deep walnut frames the display shelves and continues across the low cabinets.', 88,45],
  ['Lighting', '442 376 223 142', 'Suspended rings bring warm light down into the double-height lounge.', 30,15],
]

function Photo({ crop, label }) {
  return (
    <svg className="tour-photo" viewBox={crop} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <image href={home} width="1536" height="1024" />
    </svg>
  )
}

function RoomPhoto({ room, compare }) {
  const [split, setSplit] = useState(50)
  const [material, setMaterial] = useState(null)
  const { name, crop } = rooms[room]
  const frame = room === 'living' ? '265 355 557 547' : crop
  return (
    <div className="tour-closeup">
      <div className="tour-frame">
        <Photo crop={frame} label={name} />
        {compare ? <>
          <div className="comparison-sketch" style={{ '--split': split + '%' }}>
            <Photo crop={frame} label="Sketch effect" />
          </div>
          <input type="range" aria-label="Living room sketch percentage" value={split}
            onChange={e => setSplit(e.target.valueAsNumber)} />
          <span className="tour-split" style={{left: split + '%'}}>↔</span>
        </> : room === 'living' && details.map(([title,,,x,y],i) => (
          <button key={title} className="tour-pin" style={{left:x+'%',top:y+'%'}}
            aria-label={title} aria-pressed={material === i}
            onClick={() => setMaterial(material === i ? null : i)}>+</button>
        ))}
      </div>
      {compare ? <small>Sketch effect ↔ Finished room</small> : room === 'living' && (
        material === null ? <small>Tap + for stone, walnut and lighting details.</small> :
          <div className="tour-material">
            <Photo crop={details[material][1]} label={details[material][0]} />
            <div><strong>{details[material][0]}</strong><p>{details[material][2]}</p></div>
          </div>
      )}
    </div>
  )
}

function RoomEntry({ selected, loading, onEnter }) {
  const [opening, setOpening] = useState(false)

  function begin() {
    if (opening) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onEnter()
      return
    }
    setOpening(true)
  }

  return (
    <button type="button" className="tour-selection" disabled={loading}
      aria-label={`Enter Room: ${selected.name}`} aria-busy={opening}
      onClick={begin} onAnimationEnd={event => {
        if (event.animationName === 'room-slide') onEnter()
      }}>
      <Photo crop={selected.crop} label={selected.name} />
      <strong aria-live="polite">{selected.name}</strong>
      <span className="room-cta">Enter Room →</span>
    </button>
  )
}

export default function HomeTour() {
  const [status, setStatus] = useState('preview')
  const [floor, setFloor] = useState('all')
  const [room, setRoom] = useState('living')
  const [stop, setStop] = useState(null)
  const [detail, setDetail] = useState(null)
  const canvas = useRef(null)
  const pins = useRef(null)
  const viewer = useRef(null)
  const active = status === 'ready'
  const loading = status === 'loading'
  const enabled = active || loading
  const guide = route.findIndex(([id]) => id === stop)
  const photo = !!stop && (!active || !!detail)
  const selected = rooms[room]

  useEffect(() => {
    if (!enabled) return
    let cancelled = false
    function fallback() {
      if (cancelled) return
      setStop(null)
      setFloor('all')
      setStatus('fallback')
    }
    import('./homeScene').then(async ({ createHome }) => {
      if (cancelled) return
      const scene = await createHome(canvas.current, pins.current, fallback)
      if (cancelled) return scene.dispose()
      viewer.current = scene
      setStatus('ready')
    }).catch(fallback)
    return () => {
      cancelled = true
      viewer.current?.dispose()
      viewer.current = null
    }
  }, [enabled])

  useEffect(() => {
    if (active) viewer.current.view(floor,stop)
  }, [active,floor,stop])

  function visit(id) {
    setDetail(null)
    setStop(id)
    if (rooms[id]) setRoom(id)
  }
  function chooseFloor(id) {
    setFloor(id)
    if (id === 'upper') setRoom('bedroom')
    if (id === 'ground' && room === 'bedroom') setRoom('living')
  }
  const visible = Object.keys(rooms).filter(id => floor === 'all' || (floor === 'upper') === (id === 'bedroom'))
  const title = guide >= 0 ? route[guide][1] : selected.name
  return (
    <section className="tour" aria-labelledby="tour-title">
      <div>
        <div className="tour-head">
          <h3 id="tour-title">Tour the Home</h3>
          {active && <small>{stop ? 'Walkthrough' : 'Dollhouse'}</small>}
        </div>
        {active && !stop && <div className="tour-row">
          {['all','ground','upper'].map((id,i) => <button key={id} aria-pressed={floor === id}
            onClick={() => chooseFloor(id)}>{['Both floors','Ground Floor','Upper Floor'][i]}</button>)}
        </div>}
      </div>
      <div className="tour-stage" hidden={photo}>
        {!active && <img src={home} alt="Two-storey concept home with a double-height living room and glass landing" />}
        {enabled && <canvas ref={canvas} aria-label="Interactive home model" />}
        <div ref={pins}>
          {active && stop && guide < 0 && !photo && Object.keys(rooms).filter(id => id !== room).map(id =>
            <button className="tour-pin" key={id} data-room={id} aria-label={'Move to '+rooms[id].name}
              title={rooms[id].name} onClick={() => visit(id)}>➜</button>)}
          {!stop && visible.map((id) => {
            const { name, pin } = rooms[id]
            return <button key={status+id} className="tour-pin" data-room={id}
              style={{left: pin[0]+'%', top: pin[1]+'%'}} aria-label={name}
              title={name} aria-pressed={room === id} onClick={() => setRoom(id)}>{Object.keys(rooms).indexOf(id)+1}</button>
          })}
        </div>
        {active && <div className="tour-tools">
          {[[.45,1,'↶','Rotate left'],[-.45,1,'↷','Rotate right'],[0,1.2,'+','Zoom in'],[0,1/1.2,'−','Zoom out']].map(([turn,scale,icon,label]) =>
            <button key={label} aria-label={label} onClick={() => viewer.current.adjust(turn,scale)}>{icon}</button>)}
        </div>}
      </div>
      {photo && <RoomPhoto key={room+detail} room={room} compare={detail === 'compare'} />}
      <div>
        {!stop ? <>
          <RoomEntry key={room + status + floor} selected={selected} loading={loading} onEnter={() => visit(room)} />
          <div className="tour-row">
            {active ? <>
              <button className="tour-primary" onClick={() => visit('entry')}>Guided tour</button>
              <button onClick={() => { chooseFloor('all'); setStatus('preview') }}>Photo view</button>
              <small>Drag to rotate</small>
            </> : status === 'fallback' ? <small role="status">3D unavailable. Select a room to explore its photos.</small> :
              <button className="tour-primary" disabled={loading} onClick={() => setStatus('loading')}>{loading ? 'Loading 3D…' : 'Explore in 3D'}</button>}
          </div>
        </> : <>
          <div className="tour-row">
            <strong aria-live="polite">{title}</strong>
            <button onClick={() => visit(null)}><span aria-hidden="true">← </span>Back to Dollhouse</button>
          </div>
          {guide >= 0 ? <div className="tour-row">
            {guide > 0 && <button onClick={() => visit(route[guide-1][0])}>Previous</button>}
            <button className="tour-primary" onClick={() => visit(route[guide+1]?.[0] ?? null)}>
              {guide === 2 ? 'Finish tour' : 'Next · '+route[guide+1][1]}</button>
          </div> : <>
            <div className="tour-row">
              {Object.entries(rooms).map(([id,r]) => <button key={id} aria-pressed={room === id} onClick={() => visit(id)}>{r.name}</button>)}
            </div>
            {room === 'living' && <div className="tour-row">
              {active && detail && <button onClick={() => setDetail(null)}>Walkthrough</button>}
              <button aria-pressed={detail === 'compare'} onClick={() => setDetail('compare')}>Sketch comparison</button>
              <button onClick={() => setDetail('materials')}>Material details</button>
            </div>}
          </>}
        </>}
      </div>
    </section>
  )
}
