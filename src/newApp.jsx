// src/App.jsx
import './App.css';
import { useState, useEffect } from 'react';
import Task from './componets/task.jsx';
import Category from './componets/category.jsx';
import Headers from './componets/header.jsx';

const taskApi = "http://localhost:3001/tasks";

const categories = ["Tất cả", "Học tập", "Giải trí", "Công việc", "Tiết kiệm"];
const categoryOptions = categories.filter(c => c !== "Tất cả");

function NewApp() {
  const [taskCategory, setTaskCategory] = useState(categoryOptions[0]);//dùng để filter ra các task thuộc category đang được chọn
  const [task, setTask] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const [deadline,setDeadline] = useState('');
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");

  // Load tasks
  useEffect(() => {
    fetch(taskApi)
      .then((response) => response.json())
      .then((data) => setTask(data));
  }, []);

  // Filter tasks theo category chọn
  const filteredTasks =
    selectedCategory === "Tất cả"
      ? task
      : task.filter((t) => t.category === selectedCategory); //ham nay quan trong khi selectedCategory thay doi thi no cung render lai la cap nhat lai filteredtask

  // Add task
  const handleAddTask = async () => {
    if (!newTaskName.trim()) return;

    const newTask = {
      id: String(task.length + 1), // id dạng string
      taskName: newTaskName,
      category: taskCategory,
      deadline: deadline,
      completed: false,
      important: false,
    };

    const res = await fetch(taskApi, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newTask),
    });

    const createdTask = await res.json();
    setTask([...task, createdTask]);//giữ các task cũ thêm các task mới vào

    setNewTaskName('');//clear ô nhập task 
    setTaskCategory(categoryOptions[0]);//clear cái chọn category về ban đầu
    setShowForm(false);//tắt form thêm task đi
  };

  // Edit task
  const handleEditTask = async (id, valueedit) => {
    await fetch(`${taskApi}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ taskName: valueedit }),
    })
      .then((res) => res.json())
      .then((updatedTask) => {
        setTask((prev) =>
          prev.map((t) => (t.id === id ? { ...t, ...updatedTask } : t))
        );
      });
  };

  // Toggle completed
  const handcheckTask = async (id, checked) => {
    await fetch(`${taskApi}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: checked }),
    })
      .then((res) => res.json())
      .then((updatedTask) => {
        setTask((prev) =>
          prev.map((t) => (t.id === id ? { ...t, ...updatedTask } : t))
        );
      });
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    await fetch(`${taskApi}/${id}`, {
      method: 'DELETE',
    });
    setTask(task.filter((t) => t.id !== id));
  };

  return (
    <div className="Full-App">
      <Headers task = {task}/>
      <Category
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* Add button */}
      {!showForm && (
        <button className='btn-add' onClick={() => setShowForm(true)}>+</button>
      )}

      {/* Form add */}
      {showForm && (
      <div className="search-overlay">
        <div className="form-add">
        <div className='task-add'>
          <input
            type="text"
            placeholder="Nhập tên task..."
            value={newTaskName}
            onChange={(e) => setNewTaskName(e.target.value)}
          />
          <select
            value={taskCategory}
            onChange={(e) => setTaskCategory(e.target.value)}
          >
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
           <input
            type="datetime-local"
            placeholder="Deadline"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
          </div>
          <div className='btn-add-cancel'>
          <button className='btn' onClick={handleAddTask}>Thêm</button>
          <button className='btn' onClick={() => setShowForm(false)}>X</button>
          </div>
        </div>
        </div>
      )}

      {/* Task list */}
      <div className='detai-task'>
        <Task
          task={filteredTasks}
          onclickDelete={handleDeleteTask}
          onclickEdit={handleEditTask}
          ontogglecheck={handcheckTask}
        />
      </div>
    </div>
  );
}

export default NewApp;
