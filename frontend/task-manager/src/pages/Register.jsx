import {useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        await axios.post('http://localhost:5000/api/auth/register', data);
        navigate('/login');
    };

    return(
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="text" placeholder="Name" {...register('name', { required: true })} />
            <input type="email" placeholder="Email" {...register('email', { required: true })} />
            <input type="password" placeholder="Password" {...register('password', { required: true })} />
            <button type="submit">Register</button>
        </form>
    );
}
