export default function Marketplace() {
  const items = [
    { title:'Dhokra Art', price:'₹1,250' },
    { title:'Paitkar Paintings', price:'₹800' },
    { title:'Jhunhar Handicrafts', price:'₹550' },
    { title:'Tribal Jewelry', price:'₹980' },
  ]
  return (
    <div className="container">
      <h1>Local Marketplace</h1>
      <div className="grid grid-3">
        {items.map((it, i)=> (
          <div key={i} className="card-ui">
            <div style={{height:140, background:'#fff7ed', borderRadius:8, marginBottom:12}} />
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <div>
                <strong>{it.title}</strong>
                <div style={{color:'#64748b'}}>{it.price}</div>
              </div>
              <button className="button-primary">Message Seller</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


