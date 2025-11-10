import { useEffect, useState } from "react";


const Profile = () => {
    const [user, setUser] = useState<{ handle: string } | null>(null);

    useEffect(() => {
        const value = localStorage.getItem('user');

        if (value && value !== null) {
            try {
                setUser(JSON.parse(value));
            } catch (e) {
                console.error('fail to get user from localstorage: ', e);
            }
        }
    }, []);

    return <>
        <span>{user?.handle}</span>
    </>
};

export default Profile;