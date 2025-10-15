import { useEffect, useState } from 'react';
import API from '../utils/api';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const name = localStorage.getItem('name') || 'User';

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(()=> { fetchTasks(); }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    await API.post('/tasks', { title });
    setTitle('');
    fetchTasks();
  };

  const toggle = async (t) => {
    await API.put(`/tasks/${t._id}`, { completed: !t.completed });
    fetchTasks();
  };

  const remove = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    window.location.href = '/login';
  };

  return (
    <div className="container">
      <h2>Hi, {name}</h2>
      <button className="logout" onClick={logout}>Logout</button>
      <div className="input-row">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New task" />
        <button onClick={addTask}>Add</button>
      </div>
      <ul className="task-list">
        {tasks.map(t => (
          <li key={t._id}>
            <span onClick={()=>toggle(t)} style={{textDecoration: t.completed ? 'line-through' : 'none', cursor: 'pointer'}}>{t.title}</span>
            <button onClick={()=>remove(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
