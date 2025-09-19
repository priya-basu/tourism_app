export default function PlanTrip() {
  return (
    <div className="container grid" style={{gridTemplateColumns:'1fr 1fr', gap:24}}>
      <div>
        <h1>Plan Your Perfect Trip</h1>
        <div className="card-ui grid" style={{gap:12}}>
          <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
            <input placeholder="Start Date" style={input} />
            <input placeholder="End Date" style={input} />
          </div>
          <select style={input}><option>Select Destination</option></select>
          <select style={input}><option>Select Activities</option></select>
          <select style={input}><option>Select Accommodation Type</option></select>
          <button className="button-primary">Get Recommendations</button>
        </div>

        <div className="card-ui" style={{marginTop:16}}>
          <h3>Budget Tracker</h3>
          <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
            <input placeholder="Total Budget" style={input} />
            <input placeholder="Accommodation" style={input} />
            <input placeholder="Transport" style={input} />
            <input placeholder="Food" style={input} />
            <input placeholder="Activities" style={input} />
          </div>
          <div style={{marginTop:12, color:'#b45309'}}>Your planned expenses are approaching your budget limit.</div>
        </div>
      </div>
      <div>
        <h2>Recommended Itinerary</h2>
        {["Explore the Capital City","Wildlife Safari","Hill Station Retreat"].map((t,i)=> (
          <div key={i} className="card-ui" style={{display:'flex', gap:12, alignItems:'center', marginBottom:12}}>
            <div style={{width:90, height:70, background:'#e5f3ff', borderRadius:8}} />
            <div>
              <strong>{t}</strong>
              <div style={{color:'#64748b'}}>Short description of the day plan.</div>
            </div>
          </div>
        ))}
        <div style={{display:'flex', gap:8}}>
          <button className="button-primary" style={{background:'#fff', color:'#0f172a', border:'1px solid #e5e7eb'}}>Save Itinerary</button>
          <button className="button-primary">Share Itinerary</button>
        </div>
      </div>
    </div>
  )
}

const input = { padding:'12px 14px', border:'1px solid #e5e7eb', borderRadius:10 };


