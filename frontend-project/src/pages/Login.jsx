import { useState } from "react";
import api from "../services/api";

function Login() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/login", form);

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");
    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div className="flex justify-center mt-20">
      <form
        onSubmit={login}
        className="bg-white shadow-md p-6 rounded w-96"
      >
        <h2 className="text-2xl mb-4">Login</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <button className="bg-blue-600 text-white p-2 w-full">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;