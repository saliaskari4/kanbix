import { useAuth } from "../../context/AuthContext";
import { logoutUser } from "../../firebase/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="w-full max-w-6xl bg-black/40 backdrop-blur-md border border-white/10 px-6 py-3 flex justify-between items-center rounded-2xl">
        
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-black rotate-45"></div>
          </div>
          <span className="font-bold text-xl tracking-tight text-white">Kanbix</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <button onClick={() => scrollToSection('features')} className="hover:text-white transition">Features</button>
          <button onClick={() => scrollToSection('workflow')} className="hover:text-white transition">How It Works</button>
          
          <Link to={user ? "/dashboard" : "/login"} className="hover:text-white transition">
            My Boards
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <button 
              onClick={() => logoutUser()} 
              className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-gray-200 transition"
            >
              Logout
            </button>
          ) : (
            <>
              <button 
                onClick={() => navigate('/login')} 
                className="text-white border border-white/20 px-5 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition"
              >
                Login
              </button>
              
              <button 
                onClick={() => navigate('/signup')} 
                className="bg-white/10 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-white/20 transition"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}