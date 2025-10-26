"use client";
import { useRouter } from "next/navigation"; // useRouter from "next/router";

export default function SingUpAsStudent() {
    const router = useRouter();
   return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-200 to-white px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Sign Up as <span className="text-yellow-500">Student</span>
        </h1>

        <p className="text-center text-gray-600 mb-6 text-sm">
        Create your student account to explore and enroll in classes that fit your goals.        </p>

        <form className="space-y-4">
          <div>
            <label className="block text-gray-800 mb-1 text-sm">Name</label>
            <input
              type="text"
              placeholder="e.g John Doe"
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Email Address</label>
            <input
              type="email"
              placeholder="school@example.com"
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none gray-text-700"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 text-sm">Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              required
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition-all"
          >
            Sign Up
          </button>
        </form>

        <div className="text-center text-sm mt-6 text-gray-600">
          Already have an account?{" "}
          <button
            onClick={() => router.push("/LogIn")}
            className="text-blue-600 hover:underline"
          >
            Log in
          </button>
        </div>
      </div>
    </div>
  );

}
