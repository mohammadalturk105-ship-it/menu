import { useState } from "react";

function Login({ setToken }) {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    const res = await fetch(`http://localhost:5000/api/auth/${isSignup ? "register" : "login"}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (data.token) {
      localStorage.setItem("token", data.token);
      setToken(data.token);
    }
  };

  return (
    <div className="login-box">
      <h2>{isSignup ? "Sign Up" : "Login"}</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={submit}>{isSignup ? "Sign Up" : "Login"}</button>
      <p onClick={() => setIsSignup(!isSignup)}>
        {isSignup ? "Already have account? Login" : "Create new account"}
      </p>
    </div>
  );
}

export default Login;
