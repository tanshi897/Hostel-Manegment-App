import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { auth } from "../firebase/auth";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Signup Function

  const handleSignup = async () => {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Signup Successful 😄");

    } catch (error) {

      alert(error.message);

    }

  };

  // Login Function

  const handleLogin = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Successful 😄");

      navigate("/dashboard");

    } catch (error) {

      alert(error.message);

    }

  };

  return (
    <div className="h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-[350px]">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Hostel Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-xl mb-4 outline-none"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded-xl mb-5 outline-none"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl mb-3"
        >
          Login
        </button>

        <button
          onClick={handleSignup}
          className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl"
        >
          Signup
        </button>

      </div>

    </div>
  );
}