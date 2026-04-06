import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full py-12 px-6 border-t border-white/5 bg-white/[0.02] backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          
          <div className="flex flex-col items-center md:items-start gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                <div className="w-3 h-3 bg-black rotate-45"></div>
              </div>
              <span className="font-bold text-lg tracking-tight text-white">Kabix</span>
            </Link>
            <p className="text-gray-500 text-sm max-w-[250px] text-center md:text-left">
              Streamline your workflow and boost team productivity in real-time.
            </p>
          </div>

          <div className="flex gap-8 text-sm font-medium text-gray-500">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#workflow" className="hover:text-white transition-colors">How It Works</a>
            <Link to="/login" className="hover:text-white transition-colors">My Boards</Link>
          </div>

          <div className="flex items-center gap-4">
             <div className="text-gray-600 text-xs uppercase tracking-widest font-bold">
               Built for makers
             </div>
             <div className="h-4 w-[1px] bg-white/10"></div>
             <div className="flex gap-4">
                <span className="cursor-pointer hover:text-white transition text-gray-500">𝕏</span>
                <span className="cursor-pointer hover:text-white transition text-gray-500">GitHub</span>
             </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">
            © 2026 Kabix Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-600">
            <span className="hover:text-gray-400 cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer transition">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}