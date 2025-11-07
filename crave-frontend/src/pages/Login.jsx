import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../services/api";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!email || !password) {
      setError("⚠️ Please enter both email and password");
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

    try {
      const res = await API.post("/auth/login", { email, password });

      const { token, user } = res.data;
      localStorage.setItem("crave_token", token);
      localStorage.setItem("crave_user", JSON.stringify(user));

      setSuccess("✅ Login successful! Redirecting...");
      setTimeout(() => navigate("/"), 1200);
      
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        "❌ Incorrect email or password";
      setError(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-600 via-orange-500 to-yellow-500 px-6">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-2xl shadow-2xl rounded-3xl p-8 border border-white/40 animate-fadeIn">
        
        {/* Heading */}
        <h2 className="text-4xl font-extrabold text-center text-white drop-shadow-xl">
          Welcome Back 👋
        </h2>
        <p className="text-center text-white/90 mt-2 text-lg">
          Login to satisfy your cravings!
        </p>

        {/* Error Alert */}
        {error && (
          <p className="text-red-700 bg-red-200 font-medium text-center py-2 rounded-xl mt-4 border border-red-300 animate-shake">
            {error}
          </p>
        )}

        {/* Success Alert */}
        {success && (
          <p className="text-green-800 bg-green-200 font-medium text-center py-2 rounded-xl mt-4 border border-green-300 animate-fadeIn">
            {success}
          </p>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6 mt-8">
          <div>
            <label className="text-white font-medium mb-1 block">Email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-500 border border-transparent focus:border-yellow-400 focus:ring-2 focus:ring-yellow-300 outline-none transition-all shadow-sm"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
            />
          </div>

          <div>
            <label className="text-white font-medium mb-1 block">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-500 border border-transparent focus:border-yellow-400 focus:ring-2 focus:ring-yellow-300 outline-none transition-all shadow-sm"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-semibold shadow-lg hover:shadow-2xl transition-all hover:scale-[1.03] active:scale-[0.97]"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-6 text-white/95 text-lg">
          Don’t have an account?{" "}
          <Link to="/signup" className="font-semibold text-yellow-200 hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
