export default function Contact() {
  return (
    <div className="container grid" style={{gridTemplateColumns:'1fr 1fr', gap:24}}>
      <div>
        <h2>Frequently Asked Questions</h2>
        <details className="card-ui"><summary>What are the best times to visit Jharkhand?</summary><div>October to March offers pleasant weather.</div></details>
        <details className="card-ui"><summary>What accommodations are available?</summary><div>Hotels, homestays, eco-lodges, and camps.</div></details>
        <details className="card-ui"><summary>How can I book a tour?</summary><div>Use our Local Guides or Experiences sections.</div></details>

        <div className="card-ui" style={{marginTop:16}}>
          <h3>Contact Information</h3>
          <p>Email: support@jharkhandtourism.com</p>
          <p>Phone: +91-123-456-7890</p>
          <p>Address: Tourism Department, Govt. of Jharkhand, Ranchi</p>
        </div>
      </div>
      <div>
        <h2>Send Us a Message</h2>
        <form className="card-ui grid" style={{gap:12}} onSubmit={(e)=>{e.preventDefault(); alert('Message sent!')}}>
          <input placeholder="Your Name" required style={inputStyle} />
          <input type="email" placeholder="Your Email" required style={inputStyle} />
          <textarea placeholder="Your Message" rows={6} required style={inputStyle} />
          <button className="button-primary" type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

const inputStyle = { padding:'12px 14px', border:'1px solid #e5e7eb', borderRadius:10 };


