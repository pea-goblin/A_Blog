import Image from "next/image";
import styles from "@/styles/us.module.css";
import Link from "next/link";

const AboutUs = () => {

    return (
        <>
            <h1><i>Về tác giả </i></h1>
            <div className={`${styles.container}`}>
                <div className={`${styles.avatar}`}>
                    <img src="/avatar.jpg"
                        style={{ borderRadius: '50%' }}
                        width={100}
                        height={100}
                    />
                    Woo Hu
                </div>
                <div className={`${styles.introduction}`}>
                    <span>Mình tên thật là Hữu một coder lỏ và đang trên hành trình tạo ra sản phẩm ấn tượng #$%^&.</span>
                    <div className={`${styles.follow}}`}>
                        <span >
                            Theo dõi mình thêm :
                        </span>
                        <a href={'https://github.com/'}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image
                                aria-hidden
                                src="/GitHub.svg"
                                alt="File icon"
                                width={32}
                                height={32}
                            />
                        </a>

                        <a href={'https://github.com/'}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Image
                                aria-hidden
                                src="/Linkedin.svg"
                                alt="File icon"
                                width={32}
                                height={32}
                            />
                        </a>
                    </div>

                </div>
            </div>
        </>
    )
};

export default AboutUs;