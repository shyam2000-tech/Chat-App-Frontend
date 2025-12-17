"use client";

import { useState } from "react";

export default function OtpPage() {
  const [email, setEmail] = useState("");

  const requestOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/auth/request-otp`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Failed to send OTP");
      return;
    }

    alert("OTP sent to your email");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={requestOtp}
        className="bg-white p-8 rounded shadow-md w-80"
      >
        <h2 className="text-xl text-black font-bold mb-6 text-center">Request OTP</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full text-black px-3 py-2 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <button
          type="submit"
          className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Send OTP
        </button>
      </form>
    </div>
  );
}
