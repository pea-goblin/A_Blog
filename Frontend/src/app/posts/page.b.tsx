'use client';

import { useEffect, useState } from "react";
import axios from '../../utils/axios';
import Link from "next/link";
import style from "./page.module.css";
import convertPsqlStringToDateUTC from "@/utils/date";

const Posts = () => {
    const pageSize = 2;
    const [posts, setPosts] = useState<any[]>([]);
    const [curr, setCurr] = useState<number>(1);
    const [data, setData] = useState<any[]>([]);
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalRecord, setTotalRecord] = useState<number>(0);
    const [query, setQuery] = useState<any>({
        title: '',
        orderTime: 'newest',
        blogCategory: 'none'
    });

    const handleChangeQuery = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCurr(1);
        const { name, value } = e.target;

        console.log("q: ", query);
        setQuery(prev => ({
            ...prev,
            [name]: value
        }))

    };

    useEffect(() => {
        const getPosts = async () => {
            const result = await axios.get('/posts', {
                params: {
                    title: query.title,
                    time: query.orderTime,
                    category: query.blogCategory,
                    pageSize: pageSize,
                    currentPage: curr
                },
            });
            setData(result.data);
            setTotalPage(Math.ceil(result.data.count / pageSize));
            setTotalRecord(result.data.count);
            setPosts(result.data.rows);
        };
        console.log("qu: ", query);
        getPosts();
    }, [query, curr]);

    return (
        <>
            <div className={style.container}>
                <h1><i>Bài viết</i></h1>
                <label htmlFor="title">Search: </label>
                <input type="text" name="title" value={query.title} onChange={handleChangeQuery} placeholder="Find Title Posts..." />
                <div>
                    <label htmlFor="orderTime"> Thời gian cập nhật: </label>
                    <select name="orderTime" onChange={handleChangeQuery} value={query.orderTime}>
                        <option value='newest'> mới nhất</option>
                        <option value='oldest'> cũ nhất</option>
                    </select>

                    <label htmlFor="blogCategory"> Danh mục: </label>
                    <select name="blogCategory" onChange={handleChangeQuery} value={query.blogCategory}>
                        <option value='none'>None</option>
                        <option value='mix'> Tổng hợp</option>
                        <option value='it'> CNTT</option>
                        <option value='skill'> Kỹ năng sống</option>
                        <option value='psychology'> Tâm lý</option>
                    </select>
                </div>
                <div className={style.postsContainer}>
                    <i> Dưới đây là các bài viết phù hợp: {totalRecord} bai/ {totalPage} trang</i>
                    <hr />
                    <div className={style.posts}>
                        {
                            posts?.map((it) => {
                                const n = 10;
                                const words = it.content.split(' ');
                                const firstNWords = words.slice(0, n);
                                const truncatedContent = firstNWords.join(' ');
                                console.log(it.slug);
                                return <>
                                    <div className={style.post} key={it.id}>
                                        <Link href={it?.slug ? `/posts/${it.slug}` : `/posts/${it.id}`}>
                                            <img src={it?.image_cover ? it.image_cover : '/default-post-cover.png'} width={50} height={50} />
                                        </Link>
                                        <div className={style.postInfo}>
                                            <Link href={it?.slug ? `/posts/${it.slug}` : `/posts/${it.id}`}>
                                                <span className={style.postTitle}>
                                                    {it.title}
                                                </span>
                                            </Link>
                                            <small>{convertPsqlStringToDateUTC(it.updated_at)} (UTC +7, 24h)</small>
                                            <span>{truncatedContent}...</span>
                                        </div>
                                    </div>
                                </>
                            })
                        }
                    </div>
                </div>

            </div>

            <div>
                <span>Current: {curr}</span>
                <button onClick={() => setCurr(1)}
                    disabled={curr === 2 || curr === 1 || totalPage <= 3}
                >prev</button>
                {
                    curr === 1 && totalPage > 2 ?
                        <>
                            <button className={curr === 1 ? `${style.activeBtn} prevBtn` : "prevBtn"} value={1} onClick={() => setCurr(1)}>1</button>
                            <button className={curr === 2 ? `${style.activeBtn} currBtn` : "currBtn"} value={1 + 1} onClick={() => setCurr(2)}>2</button>
                            <button className={curr === 3 ? `${style.activeBtn} nextBtn` : "nextBtn"} value={1 + 2} onClick={() => setCurr(3)}>3</button>
                        </>
                        :
                        curr === totalPage && totalPage > 2 ?
                            <>
                                <button className={curr === totalPage - 2 ? `${style.activeBtn} prevBtn` : "prevBtn"} value={1} onClick={() => setCurr(totalPage - 2)}>{totalPage - 2}</button>
                                <button className={curr === totalPage - 1 ? `${style.activeBtn} currBtn` : "currBtn"} value={1 + 1} onClick={() => setCurr(totalPage - 1)}>{totalPage - 1}</button>
                                <button className={curr === totalPage - 0 ? `${style.activeBtn} nextBtn` : "nextBtn"} value={1 + 2} onClick={() => setCurr(totalPage - 0)}>{totalPage - 0}</button>
                            </>
                            :
                            <>
                                {curr > 1 ? <button onClick={() => setCurr(curr - 1)}>{curr - 1}</button> : ''}
                                {curr > 1 ? <button className={`${style.activeBtn} currBtn`}>{curr}</button> : <button className={`${style.activeBtn} currBtn`} disabled>{curr}</button>}
                                {curr < totalPage ? <button onClick={() => setCurr(curr + 1)}>{curr + 1}</button> : ''}
                            </>
                }
                <button onClick={() => setCurr(totalPage)}
                    disabled={curr === totalPage || curr === totalPage - 1 || totalPage <= 3}
                > next</button>
            </div >
        </>
    )
};

export default Posts;