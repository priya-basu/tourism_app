export default function Gallery() {
  return (
    <div className="container">
      <h1>My Gallery</h1>
      <div className="grid" style={{gridTemplateColumns:'repeat(5, 1fr)', gap:12}}>
        {Array.from({length:10}).map((_,i)=> (
          <div key={i} className="card-ui" style={{height:150}} />
        ))}
      </div>
      <div style={{display:'flex', justifyContent:'center', gap:8, marginTop:16}}>
        <button className="card-ui">‹</button>
        <button className="button-primary">1</button>
        <button className="card-ui">2</button>
        <button className="card-ui">›</button>
      </div>
    </div>
  )
}


