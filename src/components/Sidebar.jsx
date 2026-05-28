import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard, MdPeople } from 'react-icons/md';
import { motion } from 'framer-motion';

const Sidebar = () => {
  return (
    <motion.aside 
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="w-64 bg-slate-900 text-white min-h-screen flex flex-col fixed left-0 top-0 bottom-0 shadow-2xl z-20"
    >
      <div className="p-6 border-b border-slate-700/50 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-500/30">
          E
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">EduManage<span className="text-blue-500">.</span></h2>
      </div>
      <nav className="flex-1 py-6 px-4">
        <ul className="space-y-3">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative group ${
                  isActive ? 'bg-blue-600/10 text-blue-400 font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav"
                      className="absolute inset-0 bg-blue-600/20 border border-blue-500/20 rounded-xl"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <MdDashboard className={`text-xl relative z-10 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-blue-400' : ''}`} />
                  <span className="relative z-10">Dashboard</span>
                </>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/students"
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative group ${
                  isActive ? 'bg-blue-600/10 text-blue-400 font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav"
                      className="absolute inset-0 bg-blue-600/20 border border-blue-500/20 rounded-xl"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <MdPeople className={`text-xl relative z-10 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-blue-400' : ''}`} />
                  <span className="relative z-10">Students</span>
                </>
              )}
            </NavLink>
          </li>
        </ul>
      </nav>
      
      <div className="p-6 border-t border-slate-700/50">
        <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
          <p className="text-xs text-slate-400 font-medium mb-1">PRO PLAN</p>
          <p className="text-sm text-white mb-3 font-semibold">Upgrade for more features</p>
          <button className="w-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium py-2 rounded-lg transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;

