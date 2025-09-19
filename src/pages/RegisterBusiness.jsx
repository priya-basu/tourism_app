export default function RegisterBusiness() {
  return (
    <div className="container">
      <h1>Register Your Business</h1>
      <div className="card-ui">
        <Tabs />
      </div>
    </div>
  )
}

function Tabs() {
  return (
    <div>
      <div style={{display:'flex', gap:16, borderBottom:'2px solid #e5e7eb', marginBottom:16}}>
        <strong>Hotel Registration</strong>
        <span style={{color:'#94a3b8'}}>Tour Guide Registration</span>
      </div>
      <form className="grid" style={{gap:12}} onSubmit={(e)=>{e.preventDefault(); alert('Registered!')}}>
        <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
          <input placeholder="Business Name" style={input} />
          <input placeholder="Contact Person" style={input} />
          <input placeholder="Email Address" type="email" style={input} />
          <input placeholder="Phone Number" style={input} />
        </div>
        <textarea placeholder="Address" rows={3} style={input} />
        <div className="grid" style={{gridTemplateColumns:'1fr 1fr 1fr', gap:12}}>
          <select style={input}><option>Select City</option></select>
          <select style={input}><option>Jharkhand</option></select>
          <select style={input}><option>India</option></select>
        </div>
        <textarea placeholder="Services Offered" rows={3} style={input} />
        <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
          <input placeholder="License Number" style={input} />
          <div style={{...upload}}>Click to upload or drag and drop</div>
        </div>
        <div style={{...upload, height:120}}>Upload photos of your property</div>
        <div>
          <button className="button-primary" type="submit">Register</button>
        </div>
      </form>
    </div>
  )
}

const input = { padding:'12px 14px', border:'1px solid #e5e7eb', borderRadius:10 };
const upload = { border:'2px dashed #cbd5e1', color:'#64748b', borderRadius:12, padding:20, display:'flex', alignItems:'center', justifyContent:'center' };


