import { useState } from "react";
import { signUpUser } from "../firebase/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signUpUser(formData.email, formData.password, formData.name);
      navigate("/dashboard");
    } catch (err) { alert(err.message); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Join us <span className="italic font-serif font-light text-gray-400">Today</span>
        </h1>
        <p className="text-gray-400">Create your account to start collaborating with your team.</p>
        
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-white/30 transition text-white"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
            autoComplete="off"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-white/30 transition text-white"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
            autoComplete="off"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-white/30 transition text-white"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            autoComplete="new-password"
          />
          <button className="w-full bg-white text-black font-bold py-4 rounded-2xl hover:bg-gray-200 transition flex items-center justify-center gap-2">
            Get Started 
          </button>
        </form>
        
        <div className="pt-6 space-y-4">
          <p className="text-sm text-gray-500">Already have an account? <Link to="/login" className="text-white underline">Sign In</Link></p>
          <Link to="/" className="inline-block text-gray-500 hover:text-white transition text-sm">
             Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}