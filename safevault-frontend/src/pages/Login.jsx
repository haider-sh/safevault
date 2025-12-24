import { useContext, useState } from "react";
import "../index.css";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../AppContext.jsx";

function Login() {

  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");
  let [error, setError] = useState("");
  let { saveJwtToken, setLoggedIn, saveUser, setUser } = useContext(AppContext);

  let navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    if (!username || !password) {
      setError("All fields are required.");
    }
    else {
      setError("")
      let response = await fetch("https://safevault-backend.onrender.com/login", {
        method: "POST",
        headers: {
          'Accept': 'application/json',
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
      });

      let result = await response.json();

      if (result.success) {
        saveJwtToken(result.token);
        saveUser(result.user);
        setUser(result.user);
        setLoggedIn(true);
        navigate("/");
      }
      else {
        setError(result.message);
      }
    }
  }

  return (
    <div className="flex bg-(--color-bg) flex-col w-full justify-between h-full items-center gap-20">
      <div className="flex bg-(--color-bg-secondary) justify-center gap-5 w-full p-5 text-[30px] text-(--color-text)">
        <div className="flex justify-center">SafeVault</div>
        <img className="w-[50px] flex" src="/icon.png" alt="SafeVault icon" />
      </div>
      <div className="flex flex-col text-(--color-text) items-center rounded-[50px] bg-(--color-bg-secondary) gap-10 w-2/5 p-10">
        <h2 className="text-[34px]">Log in to SafeVault</h2>
        <form className="flex flex-col items-center w-full gap-10 text-[20px]">
          <div className="flex w-9/10 justify-between items-center gap-10">
            <label htmlFor="username">Username:</label>
            <input
              className="text-[18px] border-b-1 b-none outline-none"
              name="username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              type="text"
            />
          </div>
          <div className="flex w-9/10 justify-between items-center gap-10">
            <label htmlFor="password">Password:</label>
            <input
              className="text-[18px] border-b-1 b-none outline-none"
              name="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              type="password"
            />
          </div>
          <div className="flex flex-col w-full items-center gap-5">
            <button onClick={handleLogin} className="b-none py-[5px] px-10 bg-(--color-button) text-(--color-button-text) cursor-pointer self-center rounded-[20px] ">Log In</button>
          </div>
        </form>
        <div className="flex flex-col gap-2 items-center">
          <Link to="/signup">Don't have an account? Sign Up</Link>
        </div>
        {
          error &&
          <div className="error">{error}</div>
        }
      </div>
      <div className="flex flex-col bg-(--color-bg-secondary) text-(--color-text) gap-1 items-center w-full p-5 text-[16px]">
        <div className="text-[24px] flex justify-center">Copyright &copy; 2025 SafeVault</div>
        <a href="https://www.flaticon.com/free-icons/vault" title="vault icons">Vault icons created by Nikita Golubev - Flaticon</a>
      </div>
    </div>

  )
}

export default Login;