import { useState } from "react";

export default function SignUpFormCard() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = () => { // placeholder for API
    console.log("TODO: call POST /api/auth/signup", { firstName, lastName, email, password });
  };

  return (
    <div className="bg-white rounded-xl p-8 w-full max-w-md shadow-lg">
      <h2 className="text-2xl font-bold text-black mb-1">
        Sign up for <span className="text-purple-500">StudySync</span>
      </h2>
      <p className="text-sm text-gray-500 mb-5">Welcome! Glad you're here.</p>

      <div className="flex flex-col gap-4">
        <div>
          <label className="text-sm font-semibold text-gray-900">First Name</label>
          <input type="text" placeholder="John" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-md text-sm outline-none focus:border-purple-400" />
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-900">Last Name</label>
          <input type="text" placeholder="John" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-md text-sm outline-none focus:border-purple-400" />
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-900">Email</label>
          <div className="relative mt-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">✉</span>
            <input type="email" placeholder="johndoe@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-md text-sm outline-none focus:border-purple-400" />
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-900">Password</label>
          <div className="relative mt-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-md text-sm outline-none focus:border-purple-400" />
          </div>
        </div>

        <button onClick={handleSignUp} className="w-full py-2.5 bg-purple-500 text-white rounded-md text-sm font-semibold hover:bg-purple-600">
          Sign Up
        </button>

        <div className="flex items-center gap-2">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">or continue with</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <button className="w-full py-2.5 bg-white border border-gray-200 rounded-md text-sm font-medium flex items-center justify-center gap-2 hover:bg-gray-50">
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
          Continue with Google
        </button>

        <p className="text-center text-sm text-gray-500">
          Already have an account? <a href="/login" className="text-purple-500 font-semibold no-underline">Log in</a>
        </p>
      </div>
    </div>
  );
}