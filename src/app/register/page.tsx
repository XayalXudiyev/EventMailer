"use client"

import { useState } from "react"
import { supabase } from "../lib/supabase"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleRegister = async () => {
    if (!email || !password) {
      setMessage("Please provide both email and password.")
      return
    }

    setLoading(true)
    setMessage("")

    console.log("Registering:", { email, password })

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    setLoading(false)

    if (error) {
      console.error(error)
      setMessage("When registering: " + error.message)
    } else {
      console.log("User registered", data)
      setMessage("Registration successful! Please check your email.")

      
      const response = await fetch("/api/welcome", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      if (!response.ok) {
        const errorData = await response.json()
        setMessage("Email sending failed: " + (errorData.error || "Unknown error"))
      } else {
        setMessage("Registration successful! Please check your email.")
      }
    }
  }

  return (
    <div className="p-6 flex flex-col gap-2 max-w-sm mx-auto">
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2"
      />
      <button
        onClick={handleRegister}
        className="bg-green-500 text-white px-4 py-2"
        disabled={loading}
      >
        {loading ? "Loading..." : "Register"}
      </button>
      {message && <p className="text-red-500">{message}</p>}
    </div>
  )
}
