import { useState } from "react";
import { register } from "../../api/auth";
import { saveToken, saveUser } from "../../auth/storage";

export default function SignUpFormCard() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    setError("");
    setLoading(true);

    try {
      const data = await register(firstName, lastName, email, password);

      saveToken(data.token);
      saveUser(
        data.user.id,
        data.user.first_name,
        data.user.last_name,
        data.user.email,
      );

      window.location.href = "/sessions";
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="w-full max-w-[470px] rounded-3xl border border-gray-200 bg-white px-10 py-8 shadow-lg"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <h2 className="josefin-heading text-4xl font-semibold leading-tight text-black">
        Sign up for Study<span className="text-ss-purple">Sync</span>
      </h2>

      <p className="mt-1 text-base text-gray-500">
        Welcome! Glad you&apos;re here.
      </p>

      {error && (
        <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-3">
        <div>
          <label className="text-base font-bold text-black">First Name</label>
          <input
            type="text"
            placeholder="John"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="mt-1 w-full rounded-md border border-gray-300 px-4 py-3 text-base outline-none focus:border-ss-purple"
          />
        </div>

        <div>
          <label className="text-base font-bold text-black">Last Name</label>
          <input
            type="text"
            placeholder="John"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="mt-1 w-full rounded-md border border-gray-300 px-4 py-3 text-base outline-none focus:border-ss-purple"
          />
        </div>

        <div>
          <label className="text-base font-bold text-black">Email</label>
          <div className="relative mt-1">
            <svg
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>

            <input
              type="email"
              placeholder="johndoe@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-4 py-3 pl-11 text-base outline-none focus:border-ss-purple"
            />
          </div>
        </div>

        <div>
          <label className="text-base font-bold text-black">Password</label>
          <div className="relative mt-1">
            <svg
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-4 py-3 pl-11 text-base outline-none focus:border-ss-purple"
            />
          </div>
        </div>

        <button
          onClick={handleSignUp}
          disabled={loading}
          className="mx-auto mt-2 w-[82%] rounded-md bg-ss-purple py-3 text-base font-bold text-white hover:bg-purple-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing Up..." : "Sign Up"}
        </button>

        <div className="my-2 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-300" />
          <span className="text-sm text-gray-500">or continue with</span>
          <div className="h-px flex-1 bg-gray-300" />
        </div>

        <button className="mx-auto flex w-[82%] items-center justify-center gap-3 rounded-md border border-gray-300 bg-white py-3 text-sm font-semibold hover:bg-gray-50">
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google"
            className="h-5 w-5"
          />
          Continue with Google
        </button>

        <p className="mt-2 text-center text-base text-gray-500">
          Already have an account?{" "}
          <a href="/login" className="font-medium text-ss-purple no-underline">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}