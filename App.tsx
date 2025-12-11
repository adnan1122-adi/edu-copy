import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AdminPanel from './components/AdminPanel';
import ScreenDisplay from './components/ScreenDisplay';
import { Monitor, ShieldCheck, ArrowRight } from 'lucide-react';

// Simple Landing Page to route between Admin and Screen Views
const Landing = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white flex flex-col items-center justify-center p-6">
    <div className="max-w-4xl w-full text-center mb-12">
        <h1 className="text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">EduCast</h1>
        <p className="text-xl text-slate-400">Next-Gen School Digital Signage & Safety System</p>
    </div>

    <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Link to="/admin" className="group bg-slate-800 border border-slate-700 p-8 rounded-2xl hover:border-indigo-500 hover:bg-slate-750 transition-all text-left">
            <div className="w-14 h-14 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                <ShieldCheck size={32} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Admin Console</h2>
            <p className="text-slate-400 mb-6">Manage content, schedule bells, and trigger emergency protocols.</p>
            <div className="flex items-center text-indigo-400 font-bold group-hover:translate-x-2 transition-transform">
                Enter Dashboard <ArrowRight className="ml-2" size={20}/>
            </div>
        </Link>

        <Link to="/screen/101" className="group bg-slate-800 border border-slate-700 p-8 rounded-2xl hover:border-cyan-500 hover:bg-slate-750 transition-all text-left">
             <div className="w-14 h-14 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-6 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                <Monitor size={32} />
            </div>
            <h2 className="text-2xl font-bold mb-2">Launch Kiosk</h2>
            <p className="text-slate-400 mb-6">Start a simulated classroom display (ID: 101). Ideal for Full HD screens.</p>
            <div className="flex items-center text-cyan-400 font-bold group-hover:translate-x-2 transition-transform">
                Launch Display <ArrowRight className="ml-2" size={20}/>
            </div>
        </Link>
    </div>
    
    <div className="mt-16 text-slate-500 text-sm">
        Simulation Environment • v1.0.0
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/screen/:id" element={<ScreenDisplay />} />
      </Routes>
    </Router>
  );
};

export default App;
