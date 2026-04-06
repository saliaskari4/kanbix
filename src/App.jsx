import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import BoardView from './pages/Board'; 
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { ProtectedRoute } from './components/common/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-black"> 
        <Navbar />
        
        <main className="flex-grow"> 
          <Routes>
            
            <Route path="/" element={<Landing />} />
            
          
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/board/:id" element={
              <ProtectedRoute>
                <BoardView />
              </ProtectedRoute>
            } />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;