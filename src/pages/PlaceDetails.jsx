import { useParams } from 'react-router-dom'

export default function PlaceDetails() {
  const { slug } = useParams()
  const title = (slug || '').split('-').map(s=>s[0]?.toUpperCase()+s.slice(1)).join(' ')
  return (
    <div className="container grid" style={{gridTemplateColumns:'2fr 1fr', gap:24}}>
      <div className="card-ui" style={{height:320, background:'#e5f3ff'}} />
      <div>
        <h1>{title || 'Place Details'}</h1>
        <p>The Rajrappa Temple is a Hindu shrine dedicated to the goddess Chhinnamasta. Located at the confluence of the Damodar and Bhairavi rivers.</p>
        <h3>Photo Gallery</h3>
        <div className="grid grid-3">
          {Array.from({length:6}).map((_,i)=> <div key={i} className="card-ui" style={{height:120}} />)}
        </div>
      </div>
      <div className="card-ui" style={{gridColumn:'1 / span 2'}}>
        <h2>Reviews</h2>
        {[1,2,3].map((i)=> (
          <div key={i} style={{borderTop:'1px solid #e5e7eb', paddingTop:12, marginTop:12}}>
            <strong>Visitor {i}</strong>
            <div style={{color:'#64748b'}}>A truly divine experience! Beautiful architecture and serene surroundings.</div>
          </div>
        ))}
      </div>
    </div>
  )
}


