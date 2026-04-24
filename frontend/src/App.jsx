import { useEffect, useState } from 'react';
import axios from 'axios';
import './index.css';

const API_URL = 'http://localhost:5000/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editDueDate, setEditDueDate] = useState('');

  useEffect(() => {
    fetchTodos();
  }, [filter, search]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError('');
      const params = new URLSearchParams();
      if (filter !== 'all') params.append('filter', filter);
      if (search) params.append('search', search);
      
      const response = await axios.get(`${API_URL}?${params.toString()}`);
      setTodos(response.data);
    } catch (fetchError) {
      setError('Failed to load todos. Please try again.');
      console.error(fetchError);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (event) => {
    event.preventDefault();

    if (!newTodo.trim()) {
      setError('Please enter a todo.');
      return;
    }

    try {
      setError('');
      const payload = { text: newTodo.trim() };
      if (newDueDate) payload.dueDate = newDueDate;
      
      const response = await axios.post(API_URL, payload);
      setTodos((current) => [response.data, ...current]);
      setNewTodo('');
      setNewDueDate('');
    } catch (addError) {
      setError('Unable to add todo. Please try again.');
      console.error(addError);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      const response = await axios.patch(`${API_URL}/${id}/toggle`);
      setTodos((current) =>
        current.map((todo) => (todo.id === id ? response.data : todo))
      );
    } catch (err) {
      setError('Unable to update todo. Please try again.');
      console.error(err);
    }
  };

  const handleStartEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
    setEditDueDate(todo.dueDate || '');
  };

  const handleSaveEdit = async (id) => {
    if (!editText.trim()) {
      setError('Todo text cannot be empty.');
      return;
    }

    try {
      const payload = { text: editText.trim() };
      if (editDueDate) payload.dueDate = editDueDate;
      
      const response = await axios.put(`${API_URL}/${id}`, payload);
      setTodos((current) =>
        current.map((todo) => (todo.id === id ? response.data : todo))
      );
      setEditingId(null);
      setEditText('');
      setEditDueDate('');
    } catch (err) {
      setError('Unable to edit todo. Please try again.');
      console.error(err);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditText('');
    setEditDueDate('');
  };

  const handleDeleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos((current) => current.filter((todo) => todo.id !== id));
    } catch (deleteError) {
      setError('Unable to delete todo. Please try again.');
      console.error(deleteError);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="app-shell">
      <div className="todo-card">
        <h1 className="app-title">📝 My Todos</h1>
        
        <form onSubmit={handleAddTodo} className="todo-form">
          <input
            type="text"
            value={newTodo}
            onChange={(event) => setNewTodo(event.target.value)}
            placeholder="Add a new todo"
            className="todo-input"
          />
          <input
            type="date"
            value={newDueDate}
            onChange={(event) => setNewDueDate(event.target.value)}
            className="due-date-input"
          />
          <button type="submit" className="todo-button">
            Add
          </button>
        </form>

        {error && <p className="message error">{error}</p>}
        {loading && <p className="message">Loading todos...</p>}

        <div className="filter-bar">
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search todos..."
            className="search-input"
          />
        </div>

        <ul className="todo-list">
          {todos.length === 0 && !loading && (
            <li className="todo-item empty">
              {filter === 'all' && search === '' && 'No todos yet. Add one above!'}
              {filter === 'active' && 'No active todos. Nice work! 🎉'}
              {filter === 'completed' && 'No completed todos yet.'}
              {search && 'No todos match your search.'}
            </li>
          )}

          {todos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                  className="todo-checkbox"
                />
                {editingId === todo.id ? (
                  <div className="edit-section">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="edit-input"
                      autoFocus
                    />
                    <input
                      type="date"
                      value={editDueDate}
                      onChange={(e) => setEditDueDate(e.target.value)}
                      className="edit-due-date"
                    />
                    <button
                      className="save-btn"
                      onClick={() => handleSaveEdit(todo.id)}
                    >
                      Save
                    </button>
                    <button
                      className="cancel-btn"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="todo-text-section">
                    <span className="todo-text">{todo.text}</span>
                    {todo.dueDate && (
                      <span
                        className={`due-date ${isOverdue(todo.dueDate) ? 'overdue' : ''}`}
                      >
                        📅 {formatDate(todo.dueDate)}
                      </span>
                    )}
                  </div>
                )}
              </div>
              {editingId !== todo.id && (
                <div className="todo-actions">
                  <button
                    className="edit-button"
                    onClick={() => handleStartEdit(todo)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-button"
                    onClick={() => handleDeleteTodo(todo.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
