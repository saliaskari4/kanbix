import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-40 relative">
        <div className="max-w-4xl space-y-6">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-none">
            Turn Ideas into Action <br />
            <span className="italic font-serif font-light text-gray-400 text-5xl md:text-7xl">
              with Kanbix
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mt-8">
            Plan, track, and complete tasks efficiently with your team in real-time
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
            <button 
              onClick={() => navigate("/signup")}
              className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition flex items-center gap-3"
            >
              Get Started 
            </button>
          </div>
        </div>

        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] -z-10"></div>
      </div>


      
<section id="features" className="py-24 px-6 max-w-6xl mx-auto selection:bg-white selection:text-black">
  
  <div className="text-center mb-16 space-y-4">
    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
      Everything You Need to <span className="text-gray-400 italic font-serif">Manage Your Work</span>
    </h2>
    <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
      Powerful features to help your team collaborate, organize tasks, and stay productive.
    </p>
  </div>

  
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    
    
    
    <div className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 group cursor-default">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform text-gray-300">
        📊 
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">Kanban Boards</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        Organize tasks visually with flexible columns tailored to your workflow.
      </p>
    </div>

    
    <div className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 group cursor-default">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform text-gray-300">
        ↔️ 
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">Drag & Drop</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        Move tasks easily between different stages with a seamless and intuitive interface.
      </p>
    </div>

    
    <div className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 group cursor-default">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform text-gray-300">
        🤝 
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">Team Collaboration</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        Work together with your team in shared boards and keep everyone on the same page.
      </p>
    </div>

    
    <div className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 group cursor-default">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform text-gray-300">
        ⏱️ 
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">Real-Time Updates</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        See changes instantly as your team updates tasks without refreshing the page.
      </p>
    </div>

    
    <div className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 group cursor-default">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform text-gray-300">
        📅 
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">Task Details</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        Add deadlines, set priority levels, and assign members to specific tasks.
      </p>
    </div>

    
    <div className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/5 hover:border-white/20 hover:bg-white/[0.08] transition-all duration-300 group cursor-default">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform text-gray-300">
        🛡️ 
      </div>
      <h3 className="text-xl font-bold mb-3 text-white">User Roles</h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        Control access with owner and member permissions to keep your data secure.
      </p>
    </div>
  </div>

  
  <div className="mt-24 text-center space-y-8 bg-white/[0.01] border border-white/5 py-12 rounded-[2rem]">
    <h4 className="text-3xl font-bold tracking-tight text-white">
      Ready to boost your productivity?
    </h4>
    <button 
      onClick={() => navigate("/signup")}
      className="bg-white text-black px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all shadow-lg hover:shadow-white/10 group flex items-center gap-3 mx-auto"
    >
      Get Started 
      
    </button>
  </div>
</section>


    
<section id="workflow" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
  
  <div className="text-center mb-20 space-y-4">
    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
      From Signup to <span className="text-indigo-400 italic font-serif">Team Collaboration</span> in Minutes
    </h2>
    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
      Follow these simple steps to get your team up and running with Kanbix.
    </p>
  </div>

  
  <div className="relative">
    
    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 z-0"></div>

    
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
      
      
      <div className="flex flex-col items-center text-center group">
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all duration-300 shadow-lg shadow-indigo-500/5">
          🔐
        </div>
        <div className="bg-white/5 text-indigo-400 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">Step 1</div>
        <h3 className="text-lg font-bold mb-2 text-white">Create Account</h3>
        <p className="text-gray-500 text-sm leading-relaxed px-4">
          Sign up quickly using your email to get started.
        </p>
      </div>

      
      <div className="flex flex-col items-center text-center group">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-300 shadow-lg shadow-emerald-500/5">
          👥
        </div>
        <div className="bg-white/5 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">Step 2</div>
        <h3 className="text-lg font-bold mb-2 text-white">Create Workspace</h3>
        <p className="text-gray-500 text-sm leading-relaxed px-4">
          Create or join a team workspace and invite members.
        </p>
      </div>

      
      <div className="flex flex-col items-center text-center group">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:bg-amber-500/20 transition-all duration-300 shadow-lg shadow-amber-500/5">
          📊
        </div>
        <div className="bg-white/5 text-amber-400 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">Step 3</div>
        <h3 className="text-lg font-bold mb-2 text-white">Create Board</h3>
        <p className="text-gray-500 text-sm leading-relaxed px-4">
          Set up your Kanban board with customizable columns.
        </p>
      </div>

      
      <div className="flex flex-col items-center text-center group">
        <div className="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:bg-sky-500/20 transition-all duration-300 shadow-lg shadow-sky-500/5">
          📝
        </div>
        <div className="bg-white/5 text-sky-400 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">Step 4</div>
        <h3 className="text-lg font-bold mb-2 text-white">Manage Tasks</h3>
        <p className="text-gray-500 text-sm leading-relaxed px-4">
          Add tasks, assign members, and track progress easily.
        </p>
      </div>

      
      <div className="flex flex-col items-center text-center group">
        <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300 shadow-lg shadow-purple-500/5">
          🔄
        </div>
        <div className="bg-white/5 text-purple-400 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">Step 5</div>
        <h3 className="text-lg font-bold mb-2 text-white">Live Sync</h3>
        <p className="text-gray-500 text-sm leading-relaxed px-4">
          See updates instantly as your team works together.
        </p>
      </div>

    </div>
  </div>

  <div className="mt-32 p-1 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-full max-w-4xl mx-auto opacity-50"></div>
</section>


    </div>
  );
}