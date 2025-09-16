import { useState, useEffect } from "react";
import axios from "axios";
import {useForm} from "react-hook-form";
import { use } from "react";

export default function Tasks() {
    const [tasks, setTasks] = useState([]);
    const { register, handleSubmit, reset } = useForm();
    const token = localStorage.getItem('token');

    const fetchTasks = async () => {
        const res = await axios.get('http://localhost:5000/api/tasks', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setTasks(res.data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async (data) => {
        await axios.post('http://localhost:5000/api/tasks', data, {
            headers: { Authorization: `Bearer ${token}` }
        });
        reset();
        fetchTasks();
    };

    const toggleTask = async (id, completed) => {
        await axios.put(`http://localhost:5000/api/tasks/${id}`, { completed: !completed }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchTasks();
    };

    const deleteTask = async (id) => {
        await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchTasks();
    };

    return(
        <div>
            <form onSubmit={handleSubmit(addTask)}>
            <input type="text" placeholder="New Task" {...register('title', { required: true })} />
            <button type="submit">Add Task</button>
            </form>

            <ul>
                {tasks.map((t) => (
                    <li key={t._id}>
                    <span style={{ textDecoration: t.completed ? 'line-through' : 'none', cursor: 'pointer' }} onClick={() => toggleTask(t._id, t.completed)}>
                        {() => toggleTask(t._id, t.completed)}{t.title}
                    </span>
                    <button onClick={() => deleteTask(t._id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}