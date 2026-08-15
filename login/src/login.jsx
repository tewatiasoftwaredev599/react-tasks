import { useState } from "react";

function Login(){
    const [email, setEmail] = useState("")
    const [error, setError] = useState("")
    const [password, setPassword] = useState("")

    function handleSubmit(e){
        e.preventDefault()
        setError("")

      if(email === "" || password === ""){
         setError("Email and Password both are required")
        return
       }

    if(!email.includes("@")){
        setError("Invalid email")
        return 
    }

    if(password.length < 6){
        setError("Password must be atleast 6+chars")
        return
    }

    alert(`Login Successfully, Welcome ${email}`)
    setEmail("")
    setPassword("") 
    }
    return(
        <div className="card">
            <form onSubmit={handleSubmit}>
                <h1>Login</h1>
                <input type="text"
                 value={email} 
                 placeholder="Enter Email" 
                 onChange={(e)=> setEmail(e.target.value)}
                  />

                  <input type="password"
                 value={password} 
                 placeholder="Password" 
                 onChange={(e)=> setPassword(e.target.value)}
                  />


                  {error && <p className="error">{error}</p>}

                  <button>login</button>
            </form>
        </div>
    )
}

export default Login;