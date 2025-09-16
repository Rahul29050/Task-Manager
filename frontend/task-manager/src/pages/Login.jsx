import {useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        const res = await axios.post('http://localhost:5000/api/auth/login', data);
        localStorage.setItem('token', res.data.token);
        navigate('/tasks');
    };

    return(
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="email" placeholder="Email" {...register('email', { required: true })} />
            <input type="password" placeholder="Password" {...register('password', { required: true })} />
            <button type="submit">Login</button>
        </form>
    );
}