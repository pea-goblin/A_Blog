'use client';
import Image from "next/image";
import styles from "@/app/page.module.css";
import stylesNav from "@/styles/navbar.module.css";
import Logout from "./app.logout";
import Profile from "./app.profile";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const Navbar = () => {
    // Dùng state để quản lý trạng thái, giúp component re-render khi giá trị thay đổi
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userExists, setUserExists] = useState(false);
    const [user, setUser] = useState<any>({});

    useEffect(() => {
        // Code này chỉ chạy ở client, sau khi component đã mount
        const loggedInStatus = localStorage.getItem('isLoggined') === 'true';

        if (localStorage.getItem('user')) {
            setUser(JSON.parse(localStorage.getItem('user') || ""));
        }
        setIsLoggedIn(loggedInStatus);
        setUserExists(!!user && user !== 'null');
        console.log("u: ", user);
    }, []); // Mảng rỗng đảm bảo effect chỉ chạy 1 lần

    const pathname = usePathname();
    return (
        <header className={`${styles.header} ${styles.bottomNavbar} ${stylesNav.container}`}>
            <Link
                href="/"
                rel="noopener noreferrer"
                className={`${stylesNav.item} ${pathname === '/' ? stylesNav.active : ""}`}
            >
                <Image
                    aria-hidden
                    src="/file.svg"
                    alt="File icon"
                    width={16}
                    height={16}
                />
                Home
            </Link>
            {/* <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className={`${stylesNav.item} ${pathname.includes("/courses") ? stylesNav.active : ""}`}
            >
                <Image
                    aria-hidden
                    src="/file.svg"
                    alt="File icon"
                    width={16}
                    height={16}
                />
                Courses
            </a> */}
            {/* <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className={`${stylesNav.item} ${pathname.includes("/war") ? stylesNav.active : ""}`}
            >
                <Image
                    aria-hidden
                    src="/window.svg"
                    alt="Window icon"
                    width={16}
                    height={16}
                />
                Code practise
            </a> */}
            <Link
                href="/posts"
                className={`${stylesNav.item} ${pathname.includes("/posts") ? stylesNav.active : ""}`}
            >
                <Image
                    aria-hidden
                    src="/globe.svg"
                    alt="Globe icon"
                    width={16}
                    height={16}
                />
                Blogs
            </Link>

            <Link
                href="/us"
                className={`${stylesNav.item} ${pathname.includes("/us") ? stylesNav.active : ""}`}
            >
                →
                About us
            </Link>
            {isLoggedIn && userExists ?
                <>


                    <Link
                        href={`/my-space/` + user.id}
                        className={`${stylesNav.item} ${pathname.includes("/my-space") ? stylesNav.active : ""}`}
                    >
                        O
                        My crafts
                    </Link>
                    <Profile />
                </>
                :
                <Link href="/auth/login" className={`${stylesNav.item}  ${pathname.includes("/login") ? stylesNav.active : ""}`}>Login</Link>
            }
            {isLoggedIn ? <Logout /> : <span></span>}
        </header>
    );
}

export default Navbar;
