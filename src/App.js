import { useState } from 'react';
import './App.css';

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [filter, setFilter] = useState('All');

  // Feature 1: Add assignment - title, subject, due date
  const addAssignment = () => {
    if (title && subject && dueDate) {
      const newAssignment = {
        id: Date.now(),
        title,
        subject,
        dueDate,
        status: 'Pending' // Default Pending
      };
      setAssignments([...assignments, newAssignment]);
      setTitle(''); setSubject(''); setDueDate('');
    }
  };

  // Feature 2: Mark submission status - Submitted / Pending / Late
  const updateStatus = (id, newStatus) => {
    setAssignments(assignments.map(a => 
      a.id === id ? {...a, status: newStatus} : a
    ));
  };

  const deleteAssignment = (id) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  // Feature 3: Filter by subject
  const filteredAssignments = filter === 'All' 
    ? assignments 
    : assignments.filter(a => a.subject === filter);

  // Feature 4: Dashboard summary - counts
  const submittedCount = assignments.filter(a => a.status === 'Submitted').length;
  const pendingCount = assignments.filter(a => a.status === 'Pending').length;
  const lateCount = assignments.filter(a => a.status === 'Late').length;

  const subjects = [...new Set(assignments.map(a => a.subject))];

  return (
    <div className="App">
      <h1>Assignment Submission Tracker</h1>

      {/* Dashboard Summary */}
      <div className="dashboard">
        <div className="card">Total: {assignments.length}</div>
        <div className="card submitted">Submitted: {submittedCount}</div>
        <div className="card pending">Pending: {pendingCount}</div>
        <div className="card late">Late: {lateCount}</div>
      </div>

      {/* Add Assignment Form */}
      <div className="form">
        <input 
          type="text" 
          placeholder="Assignment Title" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Subject" 
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <input 
          type="date" 
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <button onClick={addAssignment}>Add Assignment</button>
      </div>

      {/* Filter by Subject */}
      <div className="filter">
        <label>Filter by Subject: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Subjects</option>
          {subjects.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Assignment List */}
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredAssignments.map(a => (
            <tr key={a.id} className={a.status.toLowerCase()}>
              <td>{a.title}</td>
              <td>{a.subject}</td>
              <td>{a.dueDate}</td>
              <td>
                <select 
                  value={a.status} 
                  onChange={(e) => updateStatus(a.id, e.target.value)}
                >
                  <option>Pending</option>
                  <option>Submitted</option>
                  <option>Late</option>
                </select>
              </td>
              <td>
                <button onClick={() => deleteAssignment(a.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;