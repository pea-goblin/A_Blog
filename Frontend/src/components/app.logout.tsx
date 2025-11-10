'use client'
import { useRouter } from "next/navigation";


const Logout = () => {
    const router = useRouter();


    const handleLogout = () => {
        localStorage.setItem('token', 'null');
        localStorage.setItem('user', 'null');
        localStorage.setItem('isLoggined', 'false');
        router.push('/');
    };

    return (
        <button
            onClick={e => handleLogout()}
        > Log out
        </button >
    );
}

export default Logout;