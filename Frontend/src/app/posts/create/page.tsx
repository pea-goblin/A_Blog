'use client';

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import axios from "@/utils/axios";
import Modal from 'react-modal';
import s from './page.module.css';

const Editor = dynamic(() => import('@/components/EasyMDECustome'), { ssr: false, });

interface IServerImage {
    id: number,
    url: string
};

const generateSlug = (str: string): string => {
    let slug = str.toLowerCase();

    // Chuyển đổi ký tự có dấu tiếng Việt
    slug = slug.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
    slug = slug.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
    slug = slug.replace(/ì|í|ị|ỉ|ĩ/g, "i");
    slug = slug.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
    slug = slug.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
    slug = slug.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
    slug = slug.replace(/đ/g, "d");

    // Xóa các ký tự đặc biệt
    slug = slug.replace(/[^a-z0-9\s-]/g, '');

    // Thay thế khoảng trắng bằng dấu gạch ngang
    slug = slug.replace(/\s+/g, '-');

    // Loại bỏ các dấu gạch ngang lặp lại
    slug = slug.replace(/-+/g, '-');

    // Xóa dấu gạch ngang ở đầu và cuối
    slug = slug.trim().replace(/^-+|-+$/g, '');

    return slug;
};

const CreatePost = () => {
    const [modalIsOpen, setIsOpen] = useState<boolean>(false);
    const [serverImages, setServerImages] = useState<IServerImage[]>([]);
    const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);

    const openModal = () => {
        // Lấy danh sách ảnh mới nhất mỗi khi mở modal
        getImagesFromServer();
        setIsOpen(true);
    };
    const closeModal = () => {
        setIsOpen(false);
    }

    // Dùng state để quản lý dữ liệu của form
    const [formData, setFormData] = useState({
        title: '',
        category: 'mix', // Gán giá trị mặc định
        content: '',
        slug: '',
        // imageCover sẽ lưu URL của ảnh được chọn
        imageCover: ''
    });
    // Hợp lệ: bai-viet-dau-tien-cua-toi, huong-dan-react-hooks-2024, 10-meo-nau-an-ngon
    // Không hợp lệ: Slug-Co-Chu-Hoa, slug_co_gach_duoi, slug kết thúc-
    // Thêm state để quản lý lỗi của trường slug
    const [slugError, setSlugError] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name === 'title') {
            const newSlug = isSlugManuallyEdited ? formData.slug : generateSlug(value);
            setFormData(prevData => ({
                ...prevData,
                title: value,
                slug: newSlug
            }));
        } else if (name === 'slug') {
            if (value === '') {
                // Nếu người dùng xóa slug, bật lại chế độ tự động
                setIsSlugManuallyEdited(false);
                setFormData(prevData => ({
                    ...prevData,
                    slug: generateSlug(prevData.title)
                }));
            } else {
                // Người dùng đang tự sửa slug
                setIsSlugManuallyEdited(true);
                setFormData(prevData => ({ ...prevData, slug: value }));
            }
        } else {
            setFormData(prevData => ({ ...prevData, [name]: value }));
        }
    };

    // Hàm riêng để xử lý cập nhật nội dung từ Editor
    const handleContentChange = (newContent: string) => {
        setFormData(prevData => ({
            ...prevData,
            content: newContent
        }));
    };

    // Xử lý khi người dùng chọn file mới để upload
    const handleImageToUploadChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            const postData = new FormData();
            postData.append('imageCover', file);

            const response = await axios.post('/upload/stream', postData);
            console.log("Upload success: ", response);

            // Sau khi upload thành công, làm mới danh sách ảnh từ server
            getImagesFromServer();

        } catch (error) {
            console.error("Lỗi khi up img:", error);
        }
    };

    // Xử lý khi người dùng chọn một ảnh có sẵn trong modal
    const handleSelectImage = (image: IServerImage) => {
        // Cập nhật URL ảnh bìa trong form và đóng modal
        setFormData(prev => ({ ...prev, imageCover: image.url }));
        closeModal();
    };

    const handleSubmit = async () => {
        console.log('Dữ liệu form để gửi đi: ', formData);

        // Regex để kiểm tra slug hợp lệ
        const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

        // Kiểm tra slug trước khi gửi
        if (!formData.slug || !slugRegex.test(formData.slug)) {
            setSlugError('Slug không hợp lệ. Chỉ dùng chữ thường, số, và dấu gạch ngang (không ở đầu/cuối, không lặp lại).');
            return; // Dừng lại nếu không hợp lệ
        }

        // Nếu hợp lệ, xóa thông báo lỗi và tiếp tục
        setSlugError('');

        try {
            const postData = { ...formData };

            const response = await axios.post('/posts/create', postData);
            console.log("res: ", response);
            // Xử lý khi thành công, ví dụ: thông báo hoặc chuyển hướng
        } catch (error) {
            console.error("Lỗi khi tạo bài viết:", error);
            // Xử lý khi có lỗi từ server, ví dụ: hiển thị thông báo lỗi chung
        }
    };

    const getImagesFromServer = async () => {
        try {
            const response = await axios.get('/images');
            // API trả về { message: [...] }, nên cần lấy data.message
            setServerImages(response.data.data);
        } catch (e) {
            console.error("Failed to fetch images", e);
            setServerImages([]);
        }
    };

    useEffect(() => {
        getImagesFromServer();
    }, []);
    //   authorId: 1,
    //   imageCover: 'image_cover_test',
    return (
        <div>
            <h1>create post form</h1>
            <div>
                <label htmlFor="title">Title: </label>
                <input type="text" name="title" onChange={handleInputChange} value={formData.title} />
            </div>
            <div>
                <label htmlFor="slug">slug:</label>
                <input type="text" name="slug" onChange={handleInputChange} value={formData.slug} required />
                {slugError && <p style={{ color: 'red', fontSize: '0.9em', margin: '5px 0 0' }}>{slugError}</p>}
            </div>

            <div>
                <label htmlFor="image_cover">image post cover:</label>
                <button onClick={openModal}>Select IMG</button>
                {/* Hiển thị ảnh đã chọn để có trải nghiệm tốt hơn */}
                {formData.imageCover && (
                    <img src={formData.imageCover} alt="Selected cover" style={{ width: '100px', height: 'auto', marginLeft: '10px', verticalAlign: 'middle' }} />
                )}
            </div>


            <div>
                <label htmlFor="category" >category:</label>
                <select name="category" onChange={handleInputChange} value={formData.category}>
                    <option value="mix"> Tong hop</option>
                    <option value="it"> CNTT</option>
                    <option value="skill"> Ky nang song</option>
                    <option value="psychology"> Tam ly</option>
                </select>
            </div>


            <div>
                <label htmlFor="content">Content:</label>
                <Editor value={formData.content} onChange={handleContentChange} />
            </div>

            <Modal
                isOpen={modalIsOpen}
                contentLabel="select an image for cover"
                ariaHideApp={false}
            >
                <button onClick={closeModal}>close</button>

                <div className={`${s.imgContainerSection}`}>
                    {
                        serverImages?.map((image) => {
                            // Kiểm tra xem ảnh này có phải là ảnh đang được chọn không
                            const isActive = formData.imageCover === image.url;
                            return (
                                <div
                                    key={image.id}
                                    className={`${s.imgContainer} ${isActive ? s.active : ''}`}
                                    onClick={() => handleSelectImage(image)}>
                                    <img className={s.img} src={image.url} alt={`Image ${image.id}`} />
                                </div>
                            );
                        })
                    }
                    <input type="file" name="imageCover" onChange={handleImageToUploadChange} />
                </div>
            </Modal >

            <button onClick={handleSubmit}>Create Post</button>
        </div >
    );
};

export default CreatePost;