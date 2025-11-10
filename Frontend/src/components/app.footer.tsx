import Image from "next/image";
import styles from "@/app/page.module.css";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className={`${styles.footer} ${styles.red}`}>
            Made by<Link href="/us">Woo Hu</Link>with ❤️ - 2025
        </footer>
    );
}

export default Footer;

