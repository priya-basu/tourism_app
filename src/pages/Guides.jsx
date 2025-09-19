export default function Guides() {
  const guides = [
    { name:'Priya Sharma', rating:4.8, specialty:'Eco-Tourism' },
    { name:'Rohan Verma', rating:4.9, specialty:'Cultural Tours' },
    { name:'Anjali Kapoor', rating:4.7, specialty:'Adventure Activities' },
  ]
  return (
    <div className="container">
      <h1>Find Your Perfect Guide</h1>
      <div className="grid grid-3">
        {guides.map((g,i)=> (
          <div key={i} className="card-ui">
            <div style={{height:120, background:'#f1f5f9', borderRadius:8, marginBottom:12}} />
            <strong>{g.name}</strong>
            <div style={{color:'#64748b'}}>{g.specialty} · ⭐ {g.rating}</div>
            <button className="button-primary" style={{marginTop:8}}>View Profile</button>
          </div>
        ))}
      </div>
    </div>
  )
}


