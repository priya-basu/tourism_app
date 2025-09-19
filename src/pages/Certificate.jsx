export default function Certificate() {
  return (
    <div className="container" style={{maxWidth:760}}>
      <h1>Generate Your Tourist Certificate</h1>
      <div className="card-ui grid" style={{gap:12}}>
        <input placeholder="Your Name" style={input} />
        <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
          {['Visited Betla National Park','Explored the Hundru Falls','Completed the Netarhat Trek','Stayed at an Eco-Tourism Village','Participated in a local cultural event'].map((t,i)=> (
            <label key={i} className="card-ui" style={{display:'flex', alignItems:'center', gap:8}}>
              <input type="checkbox" /> {t}
            </label>
          ))}
        </div>
        <div>
          <div style={{display:'flex', gap:12}}>
            {['Scenic','Cultural','Adventure'].map((t,i)=> (
              <button key={i} className="card-ui" style={{padding:20}}>{t}</button>
            ))}
          </div>
        </div>
        <button className="button-primary">Generate Certificate</button>
        <div style={{color:'#64748b'}}>Your certificate will be available for download as a PDF or image.</div>
      </div>
    </div>
  )
}

const input = { padding:'12px 14px', border:'1px solid #e5e7eb', borderRadius:10 };


