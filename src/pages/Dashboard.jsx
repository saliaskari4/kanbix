import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { collection, query, where, onSnapshot, orderBy, addDoc, serverTimestamp, doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState(null);
  const [workspaces, setWorkspaces] = useState([]);
  const [workspaceName, setWorkspaceName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "workspaces"),
      where("members", "array-contains", user.uid),
      orderBy("createdAt", "desc") 
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const wsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setWorkspaces(wsData);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleCreateWorkspace = async (e) => {
    e.preventDefault();
    if (!workspaceName.trim()) return;

    setBtnLoading(true);
    try {
      await addDoc(collection(db, "workspaces"), {
        name: workspaceName,
        ownerId: user.uid,
        members: [user.uid],
        createdAt: serverTimestamp(),
      });
      setWorkspaceName("");
      setActiveModal(null);
    } catch (error) {
      console.error("Error creating workspace:", error);
    }
    setBtnLoading(false);
  };

  const handleJoinWorkspace = async (e) => {
    e.preventDefault();
    if (!joinCode.trim()) return;

    setBtnLoading(true);
    try {
      const wsRef = doc(db, "workspaces", joinCode);
      const wsSnap = await getDoc(wsRef);

      if (wsSnap.exists()) {
        await updateDoc(wsRef, {
          members: arrayUnion(user.uid)
        });
        setJoinCode("");
        setActiveModal(null);
      } else {
        alert("Workspace not found! Please check the ID.");
      }
    } catch (error) {
      console.error("Error joining workspace:", error);
      alert("Error joining workspace.");
    }
    setBtnLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gray-500 italic text-2xl font-light tracking-wide">
          Loading your workspaces...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-12 pt-32 pb-20">
      <div className="max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {workspaces.length === 0 ? (
            
            <motion.div key="empty" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-start space-y-8">
              <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none">Welcome</h1>
              <h3 className="text-2xl md:text-4xl font-light italic text-gray-400 max-w-3xl leading-snug">
                Create or join a workspace to start collaborating.
              </h3>
              <div className="flex flex-wrap gap-5 pt-4">
                <button onClick={() => setActiveModal('create')} className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                  + Create Workspace
                </button>
                <button onClick={() => setActiveModal('join')} className="bg-transparent border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/5 transition-all">
                  🔗 Join Workspace
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h1 className="text-5xl md:text-6xl font-bold tracking-tighter">My Workspaces</h1>
                  <p className="text-gray-500 italic mt-2">Select a workspace or join a new team.</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setActiveModal('join')} className="bg-white/5 border border-white/10 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-white/10 transition-all">
                    Join
                  </button>
                  <button onClick={() => setActiveModal('create')} className="bg-white text-black px-6 py-2.5 rounded-full font-bold text-sm hover:bg-gray-200 transition-all">
                     New 
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {workspaces.map((ws, index) => (
                  <motion.div
                    key={ws.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="group p-8 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:border-white/20 transition-all flex flex-col justify-between min-h-[320px]"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-8">
                        
                        {ws.ownerId === user.uid && (
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] bg-white/10 text-white/80 px-3 py-1 rounded-full border border-white/10">
                            Owner
                          </span>
                        )}
                      </div>
                      <h2 className="text-3xl font-bold mb-3 tracking-tight">{ws.name}</h2>
                      <div className="text-gray-500 text-sm">👥 {ws.members?.length || 0} Members</div>
                    </div>
                    <button onClick={() => navigate(`/board/${ws.id}`)} className="mt-8 w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold group-hover:bg-white group-hover:text-black transition-all">
                      Open Workspace ↗
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      
      {activeModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-6">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#0A0A0A] border border-white/10 p-10 md:p-12 rounded-[3.5rem] max-w-md w-full">
            <h2 className="text-3xl font-bold mb-3">
              {activeModal === 'create' ? 'New Workspace' : 'Join Team'}
            </h2>
            <p className="text-gray-500 mb-8 text-sm">
              {activeModal === 'create' ? 'Give your workspace a unique name.' : 'Enter the Workspace ID to join.'}
            </p>
            
            <form onSubmit={activeModal === 'create' ? handleCreateWorkspace : handleJoinWorkspace} className="space-y-6">
              <input 
                type="text"
                placeholder={activeModal === 'create' ? "e.g. Design Team" : "Enter Workspace ID"}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-white/30 outline-none"
                value={activeModal === 'create' ? workspaceName : joinCode}
                onChange={(e) => activeModal === 'create' ? setWorkspaceName(e.target.value) : setJoinCode(e.target.value)}
                required
              />
              <div className="flex gap-4">
                <button type="button" onClick={() => setActiveModal(null)} className="flex-1 py-4 text-gray-500 hover:text-white">Cancel</button>
                <button type="submit" disabled={btnLoading} className="flex-1 bg-white text-black font-bold rounded-2xl disabled:opacity-50">
                  {btnLoading ? "Processing..." : (activeModal === 'create' ? "Create" : "Join")}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}