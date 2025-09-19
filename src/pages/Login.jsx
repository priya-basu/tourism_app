export default function Login() {
  return (
    <div className="container" style={{display:'grid', placeItems:'center'}}>
      <div className="card-ui" style={{width:420}}>
        <h2 style={{textAlign:'center'}}>Welcome Back</h2>
        <div className="grid" style={{gap:12}}>
          <input placeholder="Email or Username" style={input} />
          <input placeholder="Password" type="password" style={input} />
          <a href="#" style={{color:'#16a34a'}}>Forgot Password?</a>
          <button className="button-primary" onClick={()=>alert('Logged in (demo)')}>Login</button>
          <div style={{textAlign:'center', color:'#64748b'}}>Or continue with</div>
          <div style={{display:'flex', gap:8}}>
            <button className="card-ui" style={{flex:1}}>Continue with Google</button>
            <button className="card-ui" style={{flex:1}}>Continue with Facebook</button>
          </div>
        </div>
      </div>
    </div>
  )
}

const input = { padding:'12px 14px', border:'1px solid #e5e7eb', borderRadius:10 };


