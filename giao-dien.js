// Sửa tệp này để đổi logo, ảnh, màu, chữ, thẻ. hidden:true để ẩn một thẻ.
window.UI={
 school:"TRƯỜNG TH&THCS VĨNH GIA 2", label:"KÊNH TIẾP NHẬN THÔNG TIN CHÍNH THỨC", logo:"logo.jpg",
 heroImage:"", // tên tệp ảnh thật của trường, ví dụ "truong.jpg"; để trống sẽ dùng hình vẽ
 title:"KÊNH TIẾP NHẬN THÔNG TIN", slogan:"Lắng nghe ý kiến – Tiếp nhận trách nhiệm – Đồng hành giải quyết.",
 desc:"Nhà trường thiết lập kênh thông tin chính thức nhằm tiếp nhận phản ánh, góp ý, kiến nghị và những vấn đề cần được hỗ trợ từ viên chức, người lao động, học sinh, cha mẹ học sinh và các tổ chức, cá nhân có liên quan.",
 colors:{b:"#102C49",b2:"#174F83",t:"#168C88",bg:"#F7F9FC",y:"#D9B66F",mu:"#64748B"},
 // [icon, tiêu đề, mô tả, vị trí đối tượng trong biểu mẫu]
 people:[["users","Viên chức, người lao động","Công tác, chế độ, điều kiện làm việc",0],["cap","Học sinh","Học tập, tâm lý, an toàn học đường",1],["home","Cha mẹ học sinh","Phối hợp giáo dục, quyền lợi của con",2],["school","Tổ chức, cá nhân","Ý kiến từ cộng đồng, địa phương",3]],
 // [icon, tiêu đề, mô tả, loại biểu mẫu]
 topics:[["msg","Phản ánh, kiến nghị","Vấn đề cần nhà trường xem xét","phananh"],["clip","Góp ý, đề xuất, sáng kiến","Xây dựng và phát triển nhà trường","gopy"],["head","Đăng ký hỗ trợ, tư vấn","Học tập, tâm lý, hoàn cảnh","hotro"],["file","Thông tin giáo dục","Hỏi đáp về hoạt động dạy và học","hoidap"],["check","Khen ngợi, biểu dương","Người tốt, việc tốt","khen"],["msg","Vấn đề khác","Thuộc phạm vi tiếp nhận của trường","phananh"]],
 faq:[["Có bắt buộc ghi họ tên không?","Không. Người gửi có thể chọn gửi ẩn danh."],["Làm sao biết kết quả?","Dùng mã tiếp nhận, hoặc email đã xác thực OTP, tại mục Tra cứu."],["Bao lâu được phản hồi?","Thời hạn dự kiến theo từng nhóm nội dung, xem tại mục Quy trình."]],
 show:{steps:true,faq:true}
};
