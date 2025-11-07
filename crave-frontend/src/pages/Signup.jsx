import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../services/api";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!name || !email || !password || !confirmPass) {
      setError("⚠️ All fields are required");
      return;
    }

    if (!validateEmail(email)) {
      setError("❌ Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("🔑 Password must be at least 6 characters long");
      return;
    }

    if (password !== confirmPass) {
      setError("🔁 Password and Confirm Password must match");
      return;
    }

    try {
      const res = await API.post('/auth/register', { name, email, password });
      const { token, user } = res.data;
      localStorage.setItem('crave_token', token);
      localStorage.setItem('crave_user', JSON.stringify(user));
      setSuccess('✅ Account created successfully! Redirecting...');
      navigate('/');
    } catch (err) {
      console.error('signup error', err);
      setError(err?.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 px-4">
      <div className="w-full max-w-md bg-white/25 backdrop-blur-2xl shadow-[0_8px_25px_rgba(0,0,0,0.3)] rounded-3xl p-8 border border-white/40 animate-fadeIn">

        <h2 className="text-4xl font-extrabold text-center text-white drop-shadow-xl">
          Create Account ✨
        </h2>
        <p className="text-center text-white/90 mt-2 text-lg">
          Join us & start your tasty journey!
        </p>

        {error && (
          <p className="text-red-700 bg-red-200 font-medium text-center py-2 rounded-xl mt-4 border border-red-300 animate-shake">
            {error}
          </p>
        )}

        {success && (
          <p className="text-green-800 bg-green-200 font-medium text-center py-2 rounded-xl mt-4 border border-green-300">
            {success}
          </p>
        )}

        <form onSubmit={handleSignup} className="space-y-6 mt-8">

          <div className="flex flex-col">
            <label className="text-white font-medium mb-1">Full Name</label>
            <input
              type="text"
              placeholder="John Carter"
              className="w-full px-4 py-3 rounded-xl bg-white/85 focus:bg-white text-gray-800 placeholder-gray-500 border border-transparent focus:border-red-400 outline-none focus:ring-2 focus:ring-red-300 transition-all shadow-sm"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full px-4 py-3 rounded-xl bg-white/85 focus:bg-white text-gray-800 placeholder-gray-500 border border-transparent focus:border-red-400 outline-none focus:ring-2 focus:ring-red-300 transition-all shadow-sm"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-white/85 focus:bg-white text-gray-800 placeholder-gray-500 border border-transparent focus:border-red-400 outline-none focus:ring-2 focus:ring-red-300 transition-all shadow-sm"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-white font-medium mb-1">Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-white/85 focus:bg-white text-gray-800 placeholder-gray-500 border border-transparent focus:border-red-400 outline-none focus:ring-2 focus:ring-red-300 transition-all shadow-sm"
              value={confirmPass}
              onChange={(e) => {
                setConfirmPass(e.target.value);
                if (error) setError("");
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold shadow-lg hover:shadow-2xl transition-all hover:scale-[1.03] active:scale-[0.98]"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center mt-6 text-white/95 text-lg">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-yellow-200 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
