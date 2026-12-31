import React from "react";
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:8080/api/tasks';
const emptyForm = { title: '', description: '', dueDate: '', priority: 'Medium', status: 'Pending' };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadTasks() {
    try {
      setLoading(true); setError('');
      const response = await axios.get(API);
      setTasks(response.data);
    } catch (err) {
      setError('Cannot connect to the backend. Check that Spring Boot is running on port 8080.');
    } finally { setLoading(false); }
  }
  useEffect(() => { loadTasks(); }, []);

  const visibleTasks = useMemo(() => tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase()) &&
    (statusFilter === 'All' || task.status === statusFilter) &&
    (priorityFilter === 'All' || task.priority === priorityFilter)
  ), [tasks, search, statusFilter, priorityFilter]);

  const counts = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    progress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length
  };

  function changeField(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  async function submitTask(event) {
    event.preventDefault();
    if (!form.title.trim()) return;
    try {
      if (editingId) await axios.put(`${API}/${editingId}`, form);
      else await axios.post(API, form);
      setForm(emptyForm); setEditingId(null); await loadTasks();
    } catch { setError('Unable to save the task. Please check the backend and try again.'); }
  }
  function editTask(task) {
    setEditingId(task.id);
    setForm({ title: task.title, description: task.description || '', dueDate: task.dueDate || '', priority: task.priority, status: task.status });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  async function deleteTask(id) {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try { await axios.delete(`${API}/${id}`); await loadTasks(); }
    catch { setError('Unable to delete the task.'); }
  }
  async function updateStatus(task, status) {
    try { await axios.put(`${API}/${task.id}`, { ...task, status }); await loadTasks(); }
    catch { setError('Unable to update task status.'); }
  }

  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><span className="brand-mark">✓</span><span>TaskFlow</span></div><p className="side-label">WORKSPACE</p><div className="nav-item active">▦ &nbsp; My Tasks</div><div className="side-note">Stay focused. Get things done.</div><div className="sidebar-bottom">Synent Technologies<br/>Internship Project 01</div></aside>
    <main className="main-content">
      <header className="topbar"><div><p className="eyebrow">WORKSPACE / OVERVIEW</p><h1>My Tasks</h1><p className="subtitle">Organize your work and make every day productive.</p></div><div className="avatar">TM</div></header>
      {error && <div className="error-banner">{error}<button onClick={() => setError('')}>×</button></div>}
      <section className="stats-grid">
        <Stat label="Total tasks" value={counts.total} icon="▤" tone="blue"/><Stat label="Pending" value={counts.pending} icon="◷" tone="orange"/><Stat label="In progress" value={counts.progress} icon="↗" tone="purple"/><Stat label="Completed" value={counts.completed} icon="✓" tone="green"/>
      </section>
      <section className="panel form-panel"><div className="section-heading"><div><h2>{editingId ? 'Edit task' : 'Create a task'}</h2><p>Add the details below to keep track of your work.</p></div>{editingId && <button className="text-button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel edit</button>}</div>
        <form onSubmit={submitTask} className="task-form"><label className="wide">Task title<input name="title" value={form.title} onChange={changeField} placeholder="e.g. Complete Java assignment" required maxLength="150"/></label><label className="wide">Description<textarea name="description" value={form.description} onChange={changeField} placeholder="Add a few details about this task..." rows="2"/></label><label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={changeField}/></label><label>Priority<select name="priority" value={form.priority} onChange={changeField}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Status<select name="status" value={form.status} onChange={changeField}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label><div className="form-actions"><button className="primary-button" type="submit">{editingId ? 'Save changes' : '+ Add task'}</button></div></form>
      </section>
      <section className="tasks-section"><div className="section-heading"><div><h2>Task list</h2><p>{visibleTasks.length} task(s) shown</p></div></div><div className="filters"><input className="search-input" value={search} onChange={e => setSearch(e.target.value)} placeholder="⌕  Search tasks..."/><select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option>All</option><option>Pending</option><option>In Progress</option><option>Completed</option></select><select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}><option>All</option><option>Low</option><option>Medium</option><option>High</option></select></div>
        {loading ? <div className="empty-state">Loading tasks...</div> : visibleTasks.length === 0 ? <div className="empty-state"><div className="empty-icon">▤</div><h3>No tasks found</h3><p>Add a task or change your search filters.</p></div> : <div className="task-list">{visibleTasks.map(task => <article className="task-card" key={task.id}><div className="task-main"><div className="task-title-row"><h3>{task.title}</h3><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority} priority</span></div>{task.description && <p className="task-description">{task.description}</p>}<div className="task-meta"><span>▣ {task.dueDate || 'No due date'}</span><span className={`status ${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></div></div><div className="task-actions"><select aria-label="Update task status" value={task.status} onChange={e => updateStatus(task, e.target.value)}><option>Pending</option><option>In Progress</option><option>Completed</option></select><button className="icon-button" title="Edit task" onClick={() => editTask(task)}>✎</button><button className="icon-button danger" title="Delete task" onClick={() => deleteTask(task.id)}>⌫</button></div></article>)}</div>}
      </section>
      <footer>TaskFlow · Built as a Full Stack Web Development internship project</footer>
    </main>
  </div>;
}
function Stat({ label, value, icon, tone }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><p>{label}</p><strong>{value}</strong></div></div>; }
