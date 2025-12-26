import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Plus, X, Check, Moon, Sun } from 'lucide-react';

// Priority color configurations
const PRIORITY_COLORS = {
  high: 'bg-red-100 text-red-800 border-red-300',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  low: 'bg-green-100 text-green-800 border-green-300'
};

const TaskManager = () => {
  // State management
  const [darkMode, setDarkMode] = useState(false);
  const [tasks, setTasks] = useState({
    todo: [],
    inProgress: [],
    done: []
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [currentColumn, setCurrentColumn] = useState('todo');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium'
  });
  const [draggedTask, setDraggedTask] = useState(null);
  const [draggedFrom, setDraggedFrom] = useState(null);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Add new task
  const handleAddTask = () => {
    if (!formData.title.trim()) return;

    const newTask = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString()
    };

    setTasks(prev => ({
      ...prev,
      [currentColumn]: [...prev[currentColumn], newTask]
    }));

    resetForm();
  };

  // Edit existing task
  const handleEditTask = () => {
    if (!formData.title.trim()) return;

    setTasks(prev => ({
      ...prev,
      [editingTask.column]: prev[editingTask.column].map(task =>
        task.id === editingTask.id ? { ...task, ...formData } : task
      )
    }));

    resetForm();
  };

  // Delete task
  const handleDeleteTask = (columnName, taskId) => {
    setTasks(prev => ({
      ...prev,
      [columnName]: prev[columnName].filter(task => task.id !== taskId)
    }));
  };

  // Reset form and close modal
  const resetForm = () => {
    setFormData({ title: '', description: '', priority: 'medium' });
    setShowAddModal(false);
    setEditingTask(null);
  };

  // Open add modal for specific column
  const openAddModal = (column) => {
    setCurrentColumn(column);
    setShowAddModal(true);
  };

  // Open edit modal with task data
  const openEditModal = (task, column) => {
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority
    });
    setEditingTask({ ...task, column });
    setShowAddModal(true);
  };

  // Drag and drop handlers
  const handleDragStart = (task, column) => {
    setDraggedTask(task);
    setDraggedFrom(column);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (targetColumn) => {
    if (!draggedTask || !draggedFrom) return;

    if (draggedFrom === targetColumn) {
      setDraggedTask(null);
      setDraggedFrom(null);
      return;
    }

    // Move task from source column to target column
    setTasks(prev => ({
      ...prev,
      [draggedFrom]: prev[draggedFrom].filter(t => t.id !== draggedTask.id),
      [targetColumn]: [...prev[targetColumn], draggedTask]
    }));

    setDraggedTask(null);
    setDraggedFrom(null);
  };

  // Task Card Component
  const TaskCard = ({ task, column }) => (
    <div
      draggable
      onDragStart={() => handleDragStart(task, column)}
      className={`p-4 rounded-lg mb-3 cursor-move transition-all hover:shadow-lg ${
        darkMode ? 'bg-gray-700' : 'bg-white'
      } border-2 ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {task.title}
        </h4>
        <div className="flex gap-2">
          <button
            onClick={() => openEditModal(task, column)}
            className="text-blue-500 hover:text-blue-700 transition"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => handleDeleteTask(column, task.id)}
            className="text-red-500 hover:text-red-700 transition"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      {task.description && (
        <p className={`text-sm mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          {task.description}
        </p>
      )}
      <span className={`inline-block px-2 py-1 rounded text-xs font-medium border ${PRIORITY_COLORS[task.priority]}`}>
        {task.priority.toUpperCase()}
      </span>
    </div>
  );

  // Column Component
  const Column = ({ title, columnKey, tasks }) => (
    <div
      onDragOver={handleDragOver}
      onDrop={() => handleDrop(columnKey)}
      className={`flex-1 min-w-[300px] rounded-lg p-4 ${
        darkMode ? 'bg-gray-800' : 'bg-gray-100'
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {title} ({tasks.length})
        </h3>
        <button
          onClick={() => openAddModal(columnKey)}
          className="p-1 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="space-y-3 min-h-[200px]">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} column={columnKey} />
        ))}
        {tasks.length === 0 && (
          <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            No tasks yet
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} p-6`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Task Manager
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg transition ${
              darkMode ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </div>

        {/* Columns */}
        <div className="flex gap-6 overflow-x-auto pb-4">
          <Column title="To Do" columnKey="todo" tasks={tasks.todo} />
          <Column title="In Progress" columnKey="inProgress" tasks={tasks.inProgress} />
          <Column title="Done" columnKey="done" tasks={tasks.done} />
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 w-full max-w-md`}>
            <div className="flex justify-between items-center mb-4">
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {editingTask ? 'Edit Task' : 'Add New Task'}
              </h2>
              <button 
                onClick={resetForm} 
                className={`${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-800'} transition`}
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="Enter task title"
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  rows="3"
                  placeholder="Enter task description (optional)"
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={editingTask ? handleEditTask : handleAddTask}
                  disabled={!formData.title.trim()}
                  className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                >
                  <Check size={20} />
                  {editingTask ? 'Update' : 'Add'} Task
                </button>
                <button
                  onClick={resetForm}
                  className={`flex-1 py-2 rounded-lg transition ${
                    darkMode 
                      ? 'bg-gray-700 text-white hover:bg-gray-600' 
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManager;