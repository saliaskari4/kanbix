import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";

export default function BoardView() {
  const { id } = useParams(); 
  const [teamName, setTeamName] = useState("Loading...");

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const docRef = doc(db, "teams", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setTeamName(docSnap.data().name);
        }
      } catch (error) {
        console.error("Error fetching team:", error);
      }
    };
    fetchTeam();
  }, [id]);

  const columns = ["To Do", "In Progress", "Done"];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-bold">{teamName}</h1>
          <p className="text-gray-400 mt-2 italic font-serif">Project Workflow</p>
        </div>
        <button className="bg-white/10 hover:bg-white/20 border border-white/10 px-6 py-2 rounded-full text-sm transition">
          + Add Task
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {columns.map((col) => (
          <div key={col} className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
              <h3 className="text-xl font-semibold tracking-wide uppercase text-gray-300 text-sm">{col}</h3>
              <span className="ml-auto text-xs bg-white/5 px-2 py-1 rounded border border-white/10 text-gray-500">0</span>
            </div>

            <div className="min-h-[500px] rounded-3xl p-4 border border-dashed border-white/10 bg-white/[0.02]">
               <p className="text-center text-gray-600 text-sm mt-10">No tasks yet</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}