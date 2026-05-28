import { createSlice } from '@reduxjs/toolkit';

const savedStudents = localStorage.getItem('studentsState');
const defaultStudents = [
  { id: '1', name: 'John Doe', rollNumber: '101', class: '10th', email: 'john@example.com', status: 'Active' },
  { id: '2', name: 'Jane Smith', rollNumber: '102', class: '10th', email: 'jane@example.com', status: 'Inactive' },
];

const initialState = {
  students: savedStudents ? JSON.parse(savedStudents) : defaultStudents,
  searchQuery: '',
  filterClass: '',
  filterStatus: ''
};


const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },
    updateStudent: (state, action) => {
      const index = state.students.findIndex(student => student.id === action.payload.id);
      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },
    deleteStudent: (state, action) => {
      state.students = state.students.filter(student => student.id !== action.payload);
    },
    deleteMultipleStudents: (state, action) => {
      state.students = state.students.filter(student => !action.payload.includes(student.id));
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilterClass: (state, action) => {
      state.filterClass = action.payload;
    },
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    }
  },
});

export const { 
  addStudent, 
  updateStudent, 
  deleteStudent,
  deleteMultipleStudents,
  setSearchQuery,
  setFilterClass,
  setFilterStatus
} = studentSlice.actions;

export default studentSlice.reducer;
