import React, { useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { 
  deleteStudent, 
  deleteMultipleStudents,
  setSearchQuery, 
  setFilterClass, 
  setFilterStatus 
} from '../features/students/studentSlice';
import { MdAdd, MdEdit, MdDelete, MdSearch, MdChevronLeft, MdChevronRight, MdFileDownload, MdArrowUpward, MdArrowDownward, MdVisibility } from 'react-icons/md';
import StudentDrawer from '../components/StudentDrawer';

const StudentList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { students, searchQuery, filterClass, filterStatus } = useSelector((state) => state.students);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [viewingStudent, setViewingStudent] = useState(null);

  const filteredStudents = useMemo(() => {
    let result = students.filter(student => {
      const matchName = student.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchClass = filterClass ? student.class === filterClass : true;
      const matchStatus = filterStatus ? student.status === filterStatus : true;
      return matchName && matchClass && matchStatus;
    });

    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return result;
  }, [students, searchQuery, filterClass, filterStatus, sortConfig]);

  const uniqueClasses = [...new Set(students.map(s => s.class))];

  // Pagination logic
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredStudents.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredStudents, currentPage]);

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterClass, filterStatus, sortConfig]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === 'asc' ? <MdArrowUpward className="inline text-xs ml-1" /> : <MdArrowDownward className="inline text-xs ml-1" />;
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedStudents(paginatedStudents.map(s => s.id));
    } else {
      setSelectedStudents([]);
    }
  };

  const handleSelectRow = (e, id) => {
    if (e.target.checked) {
      setSelectedStudents(prev => [...prev, id]);
    } else {
      setSelectedStudents(prev => prev.filter(sId => sId !== id));
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedStudents.length} students?`)) {
      dispatch(deleteMultipleStudents(selectedStudents));
      toast.success(`${selectedStudents.length} students deleted successfully!`);
      setSelectedStudents([]);
    }
  };

  const exportToCSV = () => {
    if (filteredStudents.length === 0) {
      toast.error('No students to export.');
      return;
    }
    const headers = ['ID', 'Name', 'Roll Number', 'Class', 'Email', 'Status'];
    const rows = filteredStudents.map(s => [
      s.id, `"${s.name}"`, s.rollNumber, `"${s.class}"`, s.email, s.status
    ]);
    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'students_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Students exported to CSV!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Students</h2>
        <div className="flex gap-2">
          <button 
            onClick={exportToCSV}
            className="flex items-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg transition-colors font-medium shadow-sm"
          >
            <MdFileDownload className="text-xl" />
            <span>Export CSV</span>
          </button>
          <Link 
            to="/students/manage" 
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium shadow-sm"
          >
            <MdAdd className="text-xl" />
            <span>Add Student</span>
          </Link>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Search by name..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
        </div>
        <div className="flex gap-4">
          <select
            className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-700"
            value={filterClass}
            onChange={(e) => dispatch(setFilterClass(e.target.value))}
          >
            <option value="">All Classes</option>
            {uniqueClasses.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            className="border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-700"
            value={filterStatus}
            onChange={(e) => dispatch(setFilterStatus(e.target.value))}
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {selectedStudents.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl flex items-center justify-between">
          <span className="text-blue-800 font-medium">{selectedStudents.length} student(s) selected</span>
          <button 
            onClick={handleBulkDelete}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors font-medium shadow-sm"
          >
            <MdDelete className="text-xl" />
            <span>Delete Selected</span>
          </button>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="py-4 px-6 w-12">
                  <input 
                    type="checkbox" 
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
                    onChange={handleSelectAll}
                    checked={paginatedStudents.length > 0 && selectedStudents.length === paginatedStudents.length}
                  />
                </th>
                <th className="py-4 px-6 text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('rollNumber')}>
                  ID / Roll No. {getSortIcon('rollNumber')}
                </th>
                <th className="py-4 px-6 text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('name')}>
                  Name {getSortIcon('name')}
                </th>
                <th className="py-4 px-6 text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('class')}>
                  Class {getSortIcon('class')}
                </th>
                <th className="py-4 px-6 text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('email')}>
                  Email {getSortIcon('email')}
                </th>
                <th className="py-4 px-6 text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('status')}>
                  Status {getSortIcon('status')}
                </th>
                <th className="py-4 px-6 text-sm font-semibold text-gray-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedStudents.length > 0 ? (
                paginatedStudents.map((student) => (
                  <tr key={student.id} className={`hover:bg-gray-50 transition-colors ${selectedStudents.includes(student.id) ? 'bg-blue-50/50' : ''}`}>
                    <td className="py-4 px-6">
                      <input 
                        type="checkbox" 
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
                        checked={selectedStudents.includes(student.id)}
                        onChange={(e) => handleSelectRow(e, student.id)}
                      />
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm font-medium text-gray-900">{student.rollNumber}</div>
                      <div className="text-xs text-gray-500">ID: {student.id.substring(0, 8)}</div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-800 font-medium">{student.name}</td>
                    <td className="py-4 px-6 text-sm text-gray-600">{student.class}</td>
                    <td className="py-4 px-6 text-sm text-gray-600">{student.email}</td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        student.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-3 whitespace-nowrap">
                      <button
                        onClick={() => setViewingStudent(student)}
                        className="text-gray-500 hover:text-gray-800 transition-colors inline-flex items-center gap-1"
                        title="View Details"
                      >
                        <MdVisibility className="text-lg" />
                      </button>
                      <button
                        onClick={() => navigate(`/students/manage/${student.id}`)}
                        className="text-blue-600 hover:text-blue-900 transition-colors inline-flex items-center gap-1"
                        title="Edit"
                      >
                        <MdEdit className="text-lg" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this student?')) {
                            dispatch(deleteStudent(student.id));
                            toast.success('Student deleted successfully!');
                          }
                        }}
                        className="text-red-600 hover:text-red-900 transition-colors inline-flex items-center gap-1"
                        title="Delete"
                      >
                        <MdDelete className="text-lg" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-gray-500">
                    No students found matching your search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {totalPages > 1 && (
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm text-gray-700">
              Showing <span className="font-semibold">{((currentPage - 1) * itemsPerPage) + 1}</span> to <span className="font-semibold">{Math.min(currentPage * itemsPerPage, filteredStudents.length)}</span> of <span className="font-semibold">{filteredStudents.length}</span> students
            </span>
            <div className="flex gap-2">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1 rounded-md border border-gray-300 bg-white text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                <MdChevronLeft className="text-xl" />
              </button>
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1 rounded-md border border-gray-300 bg-white text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              >
                <MdChevronRight className="text-xl" />
              </button>
            </div>
          </div>
        )}
      </div>

      <StudentDrawer 
        isOpen={!!viewingStudent} 
        onClose={() => setViewingStudent(null)} 
        student={viewingStudent} 
      />
    </div>
  );
};

export default StudentList;
