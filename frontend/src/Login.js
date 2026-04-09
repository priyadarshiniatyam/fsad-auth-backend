import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({username:"", password:""});
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:8080/api/login", user);

    if(res.data){
      localStorage.setItem("userId", res.data.id);
      navigate("/home");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input placeholder="Username" onChange={e => setUser({...user, username:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e => setUser({...user, password:e.target.value})}/>
      <button>Login</button>

      <p onClick={() => navigate("/register")} style={{cursor:"pointer"}}>
        Go to Register
      </p>
    </form>
  );
}

export default Login;