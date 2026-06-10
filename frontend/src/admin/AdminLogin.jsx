import { useState } from "react";
import { adminLogin } from "../axios";

function AdminLogin() {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = async () => {

    try {

      const data =
        await adminLogin({
          username,
          password
        });

      localStorage.setItem(
        "token",
        data.token
      );

      window.location.href =
        "/admin/dashboard";

    }
    catch(error){

      alert("Invalid Credentials");

    }

  };

  return (

    <div
      style={{
        padding: "50px"
      }}
    >

      <h1>Admin Login</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>

  );

}

export default AdminLogin;