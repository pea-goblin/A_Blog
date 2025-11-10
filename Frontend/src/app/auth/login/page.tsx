'use client';
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import axios from "./../../../utils/axios";
import style from './auth.module.css';


const Login = () => {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleClickLogin = async () => {
        try {
            const response = await axios.post('/auth/login', {
                email: email,
                password: password
            });

            if (response && response.status === 200 && response.data.data) {
                localStorage.setItem('token', response.data.access_token);
                localStorage.setItem('user', JSON.stringify(response.data.data));
                localStorage.setItem('isLoggined', 'true');
                console.log("logined: ", response.data.data);
                router.push('/');
            }
            else {
                localStorage.setItem('token', 'null');
                localStorage.setItem('user', 'null');
                localStorage.setItem('isLoggined', 'false');
            }
        } catch (error) {
            console.error("ERROR: ", error);
        }
    };


    return (
        <div className={`${style.loginContainer}`}>
            <h1>Login</h1>
            <label>Email:</label>
            <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className={`${style.inputText}`}

            />

            <label>password:</label>
            <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className={`${style.inputText}`}
            />
            <button
                className={`${style.normalBtn}`}
                onClick={() => setShowPassword(!showPassword)}
            >{showPassword ? "Hide Psw" : "Show Psw"}
            </button>

            <button
                className={`${style.normalBtn} ${style.loginBtn}`}
                onClick={() => handleClickLogin()}
            >Login</button>

        </div>
    );
};

export default Login;