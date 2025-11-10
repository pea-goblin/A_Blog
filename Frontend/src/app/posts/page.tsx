'use client';

import { useEffect, useState } from "react";
import axios from '../../utils/axios';
import Link from "next/link";
import style from "./page.module.css";
import convertPsqlStringToDateUTC from "@/utils/date";


const PAGE_SIZE = 7;

interface IPost {
    id: number;
    title: string;
    description: string;
    content: string;
    slug: string | null;
    image_cover: string | null;
    updated_at: string;

}

interface IQuery {
    title: string;
    time: 'newest' | 'oldest';
    category: 'none' | 'mix' | 'it' | 'skill' | 'psychology';
}


const Posts = () => {
    const [posts, setPosts] = useState<IPost[]>([]);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPage, setTotalPage] = useState<number>(0);
    const [totalCount, setTotalCount] = useState<number>(0);
    const [query, setQuery] = useState<IQuery>({
        title: '',
        time: 'newest',
        category: 'none'
    });

    const handleChangeQuery = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setCurrentPage(1);
        const { name, value } = e.target;

        console.log("q: ", query);
        setQuery(prev => ({
            ...prev,
            [name]: value
        }));
    };

    useEffect(() => {
        const getPosts = async () => {
            const result = await axios.get('/posts', {
                params: {
                    title: query.title,
                    time: query.time,
                    category: query.category,
                    pageSize: PAGE_SIZE,
                    currentPage: currentPage
                },
            });

            const { rows, count } = result.data;

            // setData(result.data);
            setTotalPage(Math.ceil(count / PAGE_SIZE));
            setTotalCount(count);
            setPosts(rows);
        };
        // console.log("qu: ", query);
        getPosts();
    }, [query, currentPage]);


    const renderPagination = () => {
        return (
            <div className={`${style.pagnigationContainer}`}>
                <button className={style.pagnigationItem} onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 2 || currentPage === 1 || totalPage <= 3}
                >First</button>
                {
                    currentPage === 1 && totalPage > 2 ?
                        <>
                            <button className={currentPage === 1 ? `${style.activeBtn} prevBtn ${style.pagnigationItem}` : `prevBtn ${style.pagnigationItem}`} value={1} onClick={() => setCurrentPage(1)}>1</button>
                            <button className={currentPage === 2 ? `${style.activeBtn} currBtn ${style.pagnigationItem}` : `currBtn ${style.pagnigationItem}`} value={1 + 1} onClick={() => setCurrentPage(2)}>2</button>
                            <button className={currentPage === 3 ? `${style.activeBtn} nextBtn ${style.pagnigationItem}` : `nextBtn ${style.pagnigationItem}`} value={1 + 2} onClick={() => setCurrentPage(3)}>3</button>
                        </>
                        :
                        currentPage === totalPage && totalPage > 2 ?
                            <>
                                <button className={currentPage === totalPage - 2 ? `${style.activeBtn} ${style.pagnigationItem} prevBtn` : `${style.pagnigationItem} prevBtn`} value={1} onClick={() => setCurrentPage(totalPage - 2)}>{totalPage - 2}</button>
                                <button className={currentPage === totalPage - 1 ? `${style.activeBtn} ${style.pagnigationItem} currBtn` : `${style.pagnigationItem} currBtn`} value={1 + 1} onClick={() => setCurrentPage(totalPage - 1)}>{totalPage - 1}</button>
                                <button className={currentPage === totalPage - 0 ? `${style.activeBtn} nextBtn ${style.pagnigationItem}` : `${style.pagnigationItem} nextBtn`} value={1 + 2} onClick={() => setCurrentPage(totalPage - 0)}>{totalPage - 0}</button>
                            </>
                            :
                            <>
                                {currentPage > 1 ? <button className={`${style.pagnigationItem}`} onClick={() => setCurrentPage(currentPage - 1)}>{currentPage - 1}</button> : ''}
                                {currentPage > 1 ? <button className={`${style.activeBtn} ${style.pagnigationItem} currBtn`}>{currentPage}</button> : <button className={`${style.activeBtn} currBtn ${style.pagnigationItem}`} disabled>{currentPage}</button>}
                                {currentPage < totalPage ? <button className={`${style.pagnigationItem}`} onClick={() => setCurrentPage(currentPage + 1)}>{currentPage + 1}</button> : ''}
                            </>
                }
                <button className={style.pagnigationItem} onClick={() => setCurrentPage(totalPage)}
                    disabled={currentPage === totalPage || currentPage === totalPage - 1 || totalPage <= 3}
                > Last</button>
            </div >
        )

    }

    return (
        <>
            <div className={style.container}>
                <h1><i>Bài viết</i></h1>
                <input
                    className={`${style.searchInput}`}
                    type="text" name="title" value={query.title} onChange={handleChangeQuery} placeholder="Find Title Posts..." />
                <div>
                    <label htmlFor="orderTime"> Dòng thời gian: </label>
                    <select className={style.selectInput} name="time" onChange={handleChangeQuery} value={query.time}>
                        <option value='newest'> Mới nhất</option>
                        <option value='oldest'> Cũ nhất</option>
                    </select>
                    <label htmlFor="blogCategory"> Danh mục: </label>
                    <select className={style.selectInput} name="category" onChange={handleChangeQuery} value={query.category}>
                        <option value='none'>None</option>
                        <option value='mix'> Tổng hợp</option>
                        <option value='it'> CNTT</option>
                        <option value='skill'> Kỹ năng sống</option>
                        <option value='psychology'> Tâm lý</option>
                    </select>
                </div>
                <div className={style.postsContainer}>
                    <i> Bài viết phù hợp: {totalCount} bài/ {totalPage} trang</i>
                    <hr />
                    <div className={style.posts}>
                        {
                            posts?.map((it) => {
                                // console.log(it.slug);
                                return (
                                    <div className={style.post} key={it.id}>
                                        <Link href={it?.slug ? `/posts/${it.slug}` : `/posts/${it.id}`}>
                                            <img width={150} height={150} alt={`Image post ${it?.id}`} className={style.imageCover} src={it?.image_cover ? it.image_cover : '/default-post-cover.png'} />
                                        </Link>
                                        <div className={style.postInfo}>
                                            <Link href={it?.slug ? `/posts/${it.slug}` : `/posts/${it.id}`}>
                                                <span className={style.postTitle}>
                                                    {it.title}
                                                </span>
                                            </Link>
                                            <small>{convertPsqlStringToDateUTC(it.updated_at)} (UTC +7, 24h)</small>
                                            <span>{it?.description}</span>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
            {renderPagination()}

        </>
    )
};

export default Posts;