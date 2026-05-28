import React from 'react';
import { useSelector } from 'react-redux';
import { MdPeople, MdCheckCircle, MdCancel } from 'react-icons/md';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const students = useSelector((state) => state.students.students);
  
  const totalStudents = students.length;
  const activeStudents = students.filter(s => s.status === 'Active').length;
  const inactiveStudents = students.filter(s => s.status === 'Inactive').length;

  const statCards = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: <MdPeople className="text-4xl text-blue-500" />,
      bg: 'bg-blue-50',
      border: 'border-blue-100',
      delay: 0.1
    },
    {
      title: 'Active Students',
      value: activeStudents,
      icon: <MdCheckCircle className="text-4xl text-emerald-500" />,
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
      delay: 0.2
    },
    {
      title: 'Inactive Students',
      value: inactiveStudents,
      icon: <MdCancel className="text-4xl text-rose-500" />,
      bg: 'bg-rose-50',
      border: 'border-rose-100',
      delay: 0.3
    }
  ];

  const statusData = [
    { name: 'Active', value: activeStudents },
    { name: 'Inactive', value: inactiveStudents }
  ];
  const COLORS = ['#10b981', '#f43f5e'];

  // Calculate class distribution
  const classDistribution = students.reduce((acc, student) => {
    acc[student.class] = (acc[student.class] || 0) + 1;
    return acc;
  }, {});
  
  const classData = Object.keys(classDistribution).map(key => ({
    name: key,
    students: classDistribution[key]
  }));

  return (
    <div className="space-y-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Dashboard Overview</h2>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: stat.delay, type: 'spring', stiffness: 200 }}
            key={index} 
            className={`rounded-2xl border p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow ${stat.bg} ${stat.border}`}
          >
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-1 uppercase tracking-wider">{stat.title}</p>
              <p className="text-4xl font-extrabold text-gray-900">{stat.value}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm">
              {stat.icon}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-6">Students by Status</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-6">Class Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f3f4f6' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="students" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;

