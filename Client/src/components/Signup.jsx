import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/Signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    alert(data.message);
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-80 "
      >
        <h2 className="text-2xl font-bold text-center mb-6">Signup...</h2>
        <div className="mb-4">
          <label className="block mb-2 text-lg font-bold text-gray-700">
            Name:
          </label>
          <input
            type="text"
            name="username"
            placeholder="username"
            onChange={handleChange}
            className="w-full border border-blue-300 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:border-blue-500"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block mb-2 text-lg font-bold text-gray-700">
            Password:
          </label>
          <input
            type="password"
            name="password"
            placeholder="password"
            onChange={handleChange}
            className="w-full border border-blue-300 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:border-blue-500"
            required
          />
        </div>

        <button className="w-full bg-blue-500 py-2 text-white font-bold text-lg border rounded hover:bg-blue-700 transition">
          Signup
        </button>
      </form>
    </div>
  );
}

export default Signup;
