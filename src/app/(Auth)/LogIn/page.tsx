"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export const roles = [
  { key: "student", label: "Student" },
  { key: "school", label: "School" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const res = await fetch("http://localhost:8000/api/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });

    if (!res.ok) throw new Error("Invalid email or password");

    const data = await res.json();
    console.log("Login success:", data);

    // Redirect based on role
    if (role === "school") {
      router.push("/SchoolDashboard"); // School dashboard
    } else {
      router.push("/browse-school"); // Student or others
    }

  } catch (err: any) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-200 to-white px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Class<span className="text-yellow-500">Bridge</span> Login
        </h1>

        {error && (
          <div className="text-red-500 text-center mb-3 text-sm">{error}</div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-800 mb-1 text-sm">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-gray-800 text-sm">Password</label>
              <button
                type="button"
                onClick={() => router.push("/ForgotPassword")}
                className="text-sm text-blue-600 hover:underline focus:outline-none"
              >
                Forgot password?
              </button>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Login as</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700"
            >
              <option value="student">Student</option>
              <option value="school">School</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition-all cursor-pointer"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <div className="text-center text-sm mt-4 text-gray-600">
          Don’t have an account?{" "}
          <button
            onClick={() => router.push("/SignUp")}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
}
