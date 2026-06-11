export default function SignUpFormCard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
      <h2 className="text-2xl font-bold mb-1">
        Join <span className="text-purple-500">StudySync</span>
      </h2>
      <p className="text-gray-500 text-sm mb-6">Create your account</p>

      <label className="block text-sm font-medium mb-1">Name</label>
      <input
        type="text"
        placeholder="John Doe"
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <label className="block text-sm font-medium mb-1">Email</label>
      <input
        type="email"
        placeholder="johndoe@email.com"
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <label className="block text-sm font-medium mb-1">Password</label>
      <input
        type="password"
        placeholder="Enter your password"
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
      />

      <button className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 rounded-lg mb-4">
        Sign Up
      </button>

      <div className="flex items-center gap-2 mb-4">
        <hr className="flex-1 border-gray-200" />
        <span className="text-gray-400 text-xs">or continue with</span>
        <hr className="flex-1 border-gray-200" />
      </div>

      <button className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2 text-sm hover:bg-gray-50">
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="Google" />
        Continue with Google
      </button>

      <p className="text-center text-xs text-gray-500 mt-4">
        Already have an account?{" "}
        <a href="/login" className="text-purple-500 font-medium">
          Log in
        </a>
      </p>
    </div>
  );
}