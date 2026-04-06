import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebase/config";
import { 
  collection, query, onSnapshot, orderBy, doc, getDoc, 
  addDoc, serverTimestamp, updateDoc, deleteDoc 
} from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { motion, AnimatePresence } from "framer-motion";

export default function Board() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [workspace, setWorkspace] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showModal, setShowModal] = useState(false);
  const [taskForm, setTaskForm] = useState({ title: "", description: "", priority: "Medium" });

  useEffect(() => {
    if (!user) return;

    const fetchWS = async () => {
      const snap = await getDoc(doc(db, "workspaces", id));
      if (snap.exists()) setWorkspace(snap.data());
      else navigate("/dashboard");
    };

    const q = query(collection(db, "workspaces", id, "tasks"), orderBy("createdAt", "asc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setTasks(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });

    fetchWS();
    return () => unsub();
  }, [id, user]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!taskForm.title.trim()) return;

    await addDoc(collection(db, "workspaces", id, "tasks"), {
      ...taskForm,
      status: "todo",
      createdBy: user.uid,
      createdAt: serverTimestamp(),
    });
    setTaskForm({ title: "", description: "", priority: "Medium" });
    setShowModal(false);
  };

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination || (destination.droppableId === source.droppableId)) return;

    const taskRef = doc(db, "workspaces", id, "tasks", draggableId);
    await updateDoc(taskRef, { status: destination.droppableId });
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-gray-500 italic">Loading Board...</div>;

  return (
    <div className="min-h-screen bg-black text-white p-6 pt-28">
      <div className="max-w-[1400px] mx-auto flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter flex items-center gap-3">
            Edit & Track Your Task
          </h1>
          
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-transform active:scale-95 shadow-lg shadow-white/5"
        >
          + Add Task
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {["todo", "in-progress", "done"].map((colId) => (
            <Droppable droppableId={colId} key={colId}>
              {(provided) => (
                <div 
                  {...provided.droppableProps} 
                  ref={provided.innerRef}
                  className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-6 min-h-[500px]"
                >
                  <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-6 flex items-center justify-between px-2 text-gray-400">
                    {colId.replace("-", " ")}
                    <span className="bg-white/5 px-3 py-1 rounded-full text-[10px]">{tasks.filter(t => t.status === colId).length}</span>
                  </h3>

                  <div className="space-y-4">
                    {tasks.filter(t => t.status === colId).map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`p-6 rounded-[2rem] border transition-all ${snapshot.isDragging ? 'bg-white/10 border-white/40 rotate-2' : 'bg-[#0A0A0A] border-white/5'}`}
                          >
                            <div className="flex flex-col gap-3">
                              <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-md w-fit ${
                                task.priority === 'High' ? 'bg-red-500/20 text-red-400' : 
                                task.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'
                              }`}>
                                {task.priority}
                              </span>
                              <h4 className="text-xl font-bold tracking-tight">{task.title}</h4>
                              <p className="text-gray-500 text-sm line-clamp-2">{task.description}</p>
                              <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-600">
                                <span>{new Date(task.createdAt?.seconds * 1000).toLocaleDateString()}</span>
                                <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold uppercase">
                                  {user.email[0]}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-[#0A0A0A] border border-white/10 p-10 rounded-[3rem] max-w-md w-full shadow-2xl"
            >
              <h2 className="text-3xl font-bold mb-6 tracking-tighter">New Task</h2>
              <form onSubmit={handleAddTask} className="space-y-5 text-white">
                <input 
                  type="text" 
                  placeholder="Task Title"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-white/30 outline-none"
                  value={taskForm.title}
                  onChange={e => setTaskForm({...taskForm, title: e.target.value})}
                  required
                />
                <textarea 
                  placeholder="Description"
                  rows="3"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-white/30 outline-none resize-none"
                  value={taskForm.description}
                  onChange={e => setTaskForm({...taskForm, description: e.target.value})}
                />
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-white/30 outline-none appearance-none"
                  value={taskForm.priority}
                  onChange={e => setTaskForm({...taskForm, priority: e.target.value})}
                >
                  <option className="bg-black">Low</option>
                  <option className="bg-black">Medium</option>
                  <option className="bg-black">High</option>
                </select>
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-4 text-gray-500">Cancel</button>
                  <button type="submit" className="flex-1 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all">
                    Create Task
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}