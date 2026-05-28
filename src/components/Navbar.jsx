import React from 'react';
import { MdNotifications, MdAccountCircle } from 'react-icons/md';

const Navbar = () => {
  return (
    <header className="bg-white h-16 shadow-sm flex items-center justify-between px-8 sticky top-0 z-10 w-full">
      <div>
        <h1 className="text-xl font-semibold text-gray-800">Student Management System</h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
          <MdNotifications className="text-2xl" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
          <MdAccountCircle className="text-3xl text-gray-600" />
          <span className="font-medium text-gray-700 hidden sm:block">Admin User</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
