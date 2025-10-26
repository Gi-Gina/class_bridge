"use client";
import { useRouter } from "next/navigation";
export default function SignUpPage() {
    const router = useRouter();
    return (
     <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-200 to-white px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Sign Up for <span className="text-yellow-500">ClassBridge</span>
        </h1>

        <p className="text-center text-gray-600 mb-6">
          Choose your role to create an account
        </p>

        <div className="space-y-4">
          <button
            onClick={() => router.push("/SignUp/AsStudent")}
            className="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition-all cursor-pointer"
          >
            Sign Up as Student
          </button>

          <button
            onClick={() => router.push("/SignUp/AsSchool")}
            className="w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold py-2 rounded-md transition-all cursor-pointer"
          >
            Sign Up as School
          </button>
        </div>

        <div className="text-center text-sm mt-6 text-gray-600 ">
          Already have an account?{" "}
          <button
            onClick={() => router.push("/LogIn")}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Log in
          </button>
        </div>
      </div>
    </div>
  );

}