
'use client';
import { use, useEffect, useState } from 'react';
import axios from './../../../utils/axios';
import convertPsqlStringToDateUTC from './../../../utils/date';
import styles from './page.module.css';
import singlePost from './singlePost.module.css';
import Link from 'next/link';
import { marked } from 'marked';

interface Post {
    id?: number;
    image_cover?: string;
    slug?: string;
    category?: string;
    title?: string;
    content?: string;
    updated_at?: string;
}

export default function Post({
    params
}: {
    params: Promise<{ identifier: string }>
}) {
    const { identifier } = use(params);

    const [post, setPost] = useState<Post>({});
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getPost = async () => {
            if (!identifier)
                return;
            try {
                const isNumericId = /^\d+$/.test(identifier);
                let id = null;
                let slug = null;
                let apiUrl = null;
                if (isNumericId) {
                    id = identifier;
                    apiUrl = `/posts/${id}`;
                } else {
                    slug = identifier;
                    apiUrl = `/posts/${slug}`;
                }
                const result = await axios.get(apiUrl);
                setPost(result.data);
            }
            catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }

        };
        getPost();
    }, [identifier]);

    const [openMenu, setOpenMenu] = useState<boolean>(false);
    const handleClickMenu = () => {
        setOpenMenu(!openMenu);
    };

    // --- START: REFACTORED SETTINGS LOGIC ---
    // State to manage which settings popup is currently open
    type ActivePopup = 'color' | 'background' | 'size' | 'font' | null;
    const [activePopup, setActivePopup] = useState<ActivePopup>(null);

    // States for styling the post content
    const [textColor, setTextColor] = useState<string>('#333333');
    const [backgroundColor, setBackgroundColor] = useState<string>('#FFFFFF');
    const [fontSize, setFontSize] = useState<number>(16);
    const [fontFamily, setFontFamily] = useState<string>("'Helvetica', 'Arial', sans-serif");

    // Options for the settings
    const textColorOptions = ['#333333', '#E74C3C', '#3498DB', '#555555'];
    const bgColorOptions = ['#FFFFFF', '#FDF6E3', '#EAEAEA', '#222222'];
    const fontSizeOptions = [
        { name: 'Nhỏ', value: 14 },
        { name: 'Vừa', value: 16 },
        { name: 'Lớn', value: 18 },
    ];
    const fontFamilyOptions = [
        // { name: 'Serif', value: "'Georgia', serif" },
        { name: 'Sans-serif', value: "'Helvetica', 'Arial', sans-serif" },
    ];

    // Function to toggle popups
    const handlePopupToggle = (popup: ActivePopup) => {
        setActivePopup(activePopup === popup ? null : popup);
    };
    const handleBgColorSelect = (color: string) => {
        setBackgroundColor(color);
        setTextColor(color === '#222222' ? '#EAEAEA' : '#333333');
        setActivePopup(null);
    }
    // --- END: REFACTORED SETTINGS LOGIC ---

    const htmlContent = post?.content ? marked.parse(post.content) : '';

    return (
        <div className={singlePost.wrapper}>

            <div className={singlePost.pageContainer}>
                <div className={singlePost.settings} >

                    {openMenu ? <div className={singlePost.settingItemsContainer}>
                        <img
                            className={singlePost.burger}
                            src={"/settings.svg"}
                            width={30}
                            height={30}
                            onClick={() => handleClickMenu()}
                        />
                        {/* Font Family Setting */}
                        <div className={singlePost.settingItem}>
                            <span onClick={() => handlePopupToggle('font')}>Font</span>
                            {activePopup === 'font' && (
                                <div className={singlePost.settingsPopup}>
                                    {fontFamilyOptions.map(font => (
                                        <div key={font.name} className={singlePost.optionItem} style={{ fontFamily: font.value }}
                                            onClick={() => { setFontFamily(font.value); setActivePopup(null); }}>
                                            {font.name}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Text Color Setting */}
                        <div className={singlePost.settingItem}>
                            <span onClick={() => handlePopupToggle('color')}>Color</span>
                            {activePopup === 'color' && (
                                <div className={singlePost.settingsPopup}>
                                    <div className={singlePost.colorPicker}>
                                        {textColorOptions.map(color => (
                                            <div key={color} className={singlePost.colorSwatch} style={{ backgroundColor: color }}
                                                onClick={() => { setTextColor(color); setActivePopup(null); }} />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Font Size Setting */}
                        <div className={singlePost.settingItem}>
                            <span onClick={() => handlePopupToggle('size')}>Size</span>
                            {activePopup === 'size' && (
                                <div className={singlePost.settingsPopup}>
                                    {fontSizeOptions.map(size => (
                                        <div key={size.name} className={singlePost.optionItem}
                                            onClick={() => { setFontSize(size.value); setActivePopup(null); }}>
                                            {size.name}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Background Color Setting */}
                        <div className={singlePost.settingItem}>
                            <span onClick={() => handlePopupToggle('background')}>Background</span>
                            {activePopup === 'background' && (
                                <div className={singlePost.settingsPopup}>
                                    <div className={singlePost.colorPicker}>
                                        {bgColorOptions.map(color => (
                                            <div key={color} className={singlePost.colorSwatch} style={{ backgroundColor: color }}
                                                onClick={() => handleBgColorSelect(color)} />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                        :
                        <img src={"/settings.svg"}
                            className={singlePost.burger}
                            width={30}
                            height={30}
                            onClick={() => handleClickMenu()}
                        />
                    }

                </div>
                {/* Apply all styles to the post content */}
                <div className={singlePost.postContent} style={{
                    color: textColor,
                    backgroundColor: backgroundColor,
                    fontSize: `${fontSize}px`,
                    fontFamily: fontFamily,
                }}>
                    <div className={styles.introSection}>
                        <h1> {post?.title}</h1>
                        <small> update:  {convertPsqlStringToDateUTC(post?.updated_at)} (UTC +7, 24h)</small>
                        <small> category:{post?.category}</small>
                        <small>by
                            <Link href="/us">  Woo Hu
                            </Link>
                        </small>

                    </div>
                    <div style={{ textAlign: "justify" }} dangerouslySetInnerHTML={{ __html: htmlContent }} />
                </div>
                {/* <aside className={singlePost.tableOfContent} >
                    <span>table of content</span>
                    <a><li>Head1</li></a>
                    <a><li>Head2</li></a>
                    <a><li>Head3</li></a>
                    <a><li>Head4</li></a>
                    <a><li>Head5</li></a>
                </aside> */}
            </div>
        </div>
    )
}
