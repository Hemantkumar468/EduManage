import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdClose, MdEmail, MdClass, MdBadge, MdOutlineCheckCircle, MdCancel } from 'react-icons/md';

const StudentDrawer = ({ isOpen, onClose, student }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">Student Details</h2>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
              >
                <MdClose className="text-2xl" />
              </button>
            </div>
            
            {student ? (
              <div className="p-6 flex-1 overflow-y-auto">
                <div className="flex flex-col items-center mb-8">
                  <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-4xl font-bold mb-4 shadow-inner">
                    {student.name.charAt(0).toUpperCase()}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{student.name}</h3>
                  <span className={`mt-2 px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    student.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {student.status}
                  </span>
                </div>

                <div className="space-y-6">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-blue-500">
                      <MdBadge className="text-xl" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Roll Number</p>
                      <p className="text-lg font-semibold text-gray-900">{student.rollNumber}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-purple-500">
                      <MdClass className="text-xl" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Class / Grade</p>
                      <p className="text-lg font-semibold text-gray-900">{student.class}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-lg shadow-sm flex items-center justify-center text-orange-500">
                      <MdEmail className="text-xl" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Email Address</p>
                      <p className="text-lg font-semibold text-gray-900 truncate max-w-[250px]">{student.email}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 flex-1 flex items-center justify-center text-gray-500">
                No student selected.
              </div>
            )}
            
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <p className="text-xs text-center text-gray-400">
                ID: {student?.id}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default StudentDrawer;
