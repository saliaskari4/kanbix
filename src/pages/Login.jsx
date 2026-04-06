import { useState } from "react";
import { loginUser } from "../firebase/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await loginUser(formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Welcome <span className="italic font-serif font-light text-gray-400">back</span>
        </h1>
        <p className="text-gray-400">Enter your details to access your workspaces.</p>
        
        {/* Form level autocomplete off to kill browser cache */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-4" autoComplete="off">
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <input
            type="email"
            name="user_email_unique" 
            placeholder="Email Address"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-white/30 transition text-white"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
            autoComplete="none"
          />
          
          <input
            type="password"
            name="user_password_unique"
            placeholder="Password"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-white/30 transition text-white"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            autoComplete="new-password"
          />
          
          <button className="w-full bg-white text-black font-bold py-4 rounded-2xl hover:bg-gray-200 transition flex items-center justify-center gap-2 mt-4">
            Sign In 
          </button>
        </form>
        
        <div className="pt-6 space-y-4">
          <p className="text-sm text-gray-500">
            Don't have an account? <Link to="/signup" className="text-white underline">Create one</Link>
          </p>
          <Link to="/" className="inline-block text-gray-500 hover:text-white transition text-sm">
             Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}