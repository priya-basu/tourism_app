export default function Home() {
  return (
    <div className="container">
      <section className="card-ui" style={{padding:'40px', textAlign:'center', backgroundImage:'linear-gradient(180deg,#e8f6ef,#fff)'}}>
        <h1 style={{fontSize:32, margin:0}}>Explore the Unexplored Jharkhand</h1>
        <p style={{marginTop:8}}>Discover eco-tourism destinations, experiences, and cultural heritage.</p>
        <div style={{display:'flex', gap:8, justifyContent:'center', marginTop:12}}>
          <input placeholder="Search for destinations or activities" style={{flex:1, minWidth:360, padding:'12px 14px', border:'1px solid #e5e7eb', borderRadius:10}} />
          <a href="/plan" className="button-primary" style={{display:'inline-flex', alignItems:'center'}}>Search</a>
        </div>
      </section>

      <section style={{marginTop:24}} className="grid grid-3">
        {['Betla National Park','Dalma Wildlife Sanctuary','Netarhat'].map((title, i) => (
          <a key={i} href={`/place/${title.toLowerCase().replace(/\s+/g,'-')}`} className="card-ui" style={{textDecoration:'none', color:'inherit'}}>
            <div style={{height:140, background:'#e5f3ff', borderRadius:8, marginBottom:12}} />
            <div style={{fontWeight:600}}>{title}</div>
            <div style={{color:'#64748b', fontSize:14}}>Scenic landscapes and wildlife.</div>
          </a>
        ))}
      </section>
    </div>
  )
}


