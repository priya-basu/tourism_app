export default function Payment() {
  return (
    <div className="container" style={{maxWidth:720}}>
      <h1>Secure Payment</h1>
      <div className="card-ui grid" style={{gap:16}}>
        <div>
          <strong>Booking Summary</strong>
          <ul>
            <li>Hotel Room: $150.00</li>
            <li>Tours: $50.00</li>
            <li>Event Tickets: $30.00</li>
            <li>Taxes: $10.00</li>
          </ul>
          <div><strong>Total Amount:</strong> $240.00</div>
        </div>
        <div>
          <strong>Payment Method</strong>
          <div className="card-ui" style={{display:'grid', gap:8}}>
            <label><input type="radio" name="pm" defaultChecked /> Credit/Debit Card</label>
            <label><input type="radio" name="pm" /> Net Banking</label>
            <label><input type="radio" name="pm" /> Mobile Wallets</label>
          </div>
          <div className="grid" style={{gridTemplateColumns:'2fr 1fr 1fr', gap:8, marginTop:12}}>
            <input placeholder="Card Number" style={input} />
            <input placeholder="MM/YY" style={input} />
            <input placeholder="CVV" style={input} />
          </div>
          <input placeholder="Name on Card" style={{...input, marginTop:8, width:'100%'}} />
          <div style={{display:'flex', gap:8, marginTop:8}}>
            <input placeholder="Discount Code" style={input} />
            <button className="button-primary" style={{background:'#e5e7eb', color:'#0f172a'}}>Apply</button>
          </div>
        </div>
        <button className="button-primary" onClick={()=>alert('Payment processed (demo)')}>Pay $240.00</button>
        <div style={{color:'#64748b'}}>Your payment is secure and encrypted.</div>
      </div>
    </div>
  )
}

const input = { padding:'12px 14px', border:'1px solid #e5e7eb', borderRadius:10 };


