
import EasyMDE from "easymde";
import "easymde/dist/easymde.min.css";
import { useEffect, useRef } from "react";

interface EditorProps {
    value: string;
    onChange: (value: string) => void;
}

const EasyMDECustome = ({ value, onChange }: EditorProps) => {
    // Effect này chỉ chạy 1 lần để khởi tạo và dọn dẹp EasyMDE
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const easyMDERef = useRef<EasyMDE | null>(null);

    useEffect(() => {
        // Chỉ khởi tạo nếu textarea đã tồn tại và chưa có instance EasyMDE nào
        if (textareaRef.current && !easyMDERef.current) {
            // 1. Tạo instance mới và lưu vào biến cục bộ `instance`
            const instance = new EasyMDE({
                element: textareaRef.current,
                spellChecker: false,
                initialValue: value,
                // Các tùy chọn khác...
            });

            // 2. Cất instance vào "chiếc hộp" ref để lưu trữ lâu dài
            easyMDERef.current = instance;

            // 3. Lắng nghe sự kiện 'change' từ instance
            instance.codemirror.on('change', () => {
                if (easyMDERef.current) {
                    onChange(easyMDERef.current.value());
                }
            });
        }

        // Hàm dọn dẹp sẽ được gọi khi component bị unmount
        return () => {
            if (easyMDERef.current) {
                easyMDERef.current.toTextArea();
                easyMDERef.current = null;
            }
        };
    }, []);

    return (
        <textarea ref={textareaRef}></textarea>
    )
}

export default EasyMDECustome;
