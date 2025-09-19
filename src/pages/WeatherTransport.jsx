export default function WeatherTransport() {
  return (
    <div className="container">
      <h1>Weather and Transport Information</h1>
      <input placeholder="Search for a location in Jharkhand" style={{width:'100%', padding:'12px 14px', border:'1px solid #e5e7eb', borderRadius:10}} />

      <h2 style={{marginTop:20}}>Weather Forecast</h2>
      <div className="grid grid-3">
        {['Ranchi','Jamshedpur','Bokaro'].map((c, i)=> (
          <div key={i} className="card-ui">
            <div style={{height:120, background:'#e5f3ff', borderRadius:8, marginBottom:12}} />
            <strong>{c}</strong>
            <div style={{color:'#64748b'}}>28°C, Partly Cloudy</div>
          </div>
        ))}
      </div>

      <h2 style={{marginTop:20}}>Transportation Options</h2>
      <div className="card-ui">
        <strong>Local Buses</strong>
        <table style={{width:'100%', marginTop:12, borderCollapse:'collapse'}}>
          <thead><tr><th align="left">Route</th><th align="left">Departure</th><th align="left">Arrival</th><th align="left">Frequency</th></tr></thead>
          <tbody>
            <tr><td>Ranchi to Patratu</td><td>8:00 AM</td><td>10:00 AM</td><td>Every 30 mins</td></tr>
            <tr><td>Ranchi to Hazaribagh</td><td>9:00 AM</td><td>12:00 PM</td><td>Every hour</td></tr>
            <tr><td>Ranchi to Netarhat</td><td>7:00 AM</td><td>1:00 PM</td><td>Once a day</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}


