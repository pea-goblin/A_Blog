'use client';
import axios from "@/utils/axios";
import { get } from "http";
import { useEffect, useState } from "react";

const MySpace = () => {
    const [posts, setPosts] = useState<any[]>([]);

    const user = JSON.parse(localStorage.getItem("user") || '');
    // const token = localStorage.getItem("token") || '';
    const isLoggined = Boolean(localStorage.getItem("isLoggined") || false);

    useEffect(() => {
        const getUserPostsResponse = async () => {
            const data = await axios.get('/editing-posts');
            setPosts([]);
        }
        console.log("user : ", user.email);
        console.log("log?  : ", isLoggined);
        console.log("My space mounted : ", getUserPostsResponse);
        getUserPostsResponse();
    }, []);

    return (

        <div>
            <button>add new post</button>|
            <button>See your posted</button>
            <div>
                <span>
                    Editing:
                </span>

            </div>
        </div>
    );
}

export default MySpace;