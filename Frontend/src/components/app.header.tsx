'use client';
import Image from "next/image";
import styles from "@/app/page.module.css";
import Logout from "./app.logout";
import Profile from "./app.profile";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const Header = () => {
    const pathname = usePathname();

    return (
        <header className={`${styles.header} ${styles.red}`}>
            {/* <Link href={'/'}>Home</Link>{pathname} */}

        </header>
    );
}

export default Header;

