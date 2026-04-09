import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    if(!localStorage.getItem("userId")){
      navigate("/");
    }
  }, []);

  return (
  <div>
    <h2>Home Page</h2>

    <button onClick={() => window.location.href="/profile"}>
      Go to Profile
    </button>

    <button onClick={()=>{
      localStorage.removeItem("userId");
      window.location.href="/";
    }}>
      Logout
    </button>
  </div>
);
}

export default Home;