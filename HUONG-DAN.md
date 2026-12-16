# KÊNH PHẢN HỒI - TRƯỜNG TH&THCS VĨNH GIA 2 (bản Google, miễn phí)
Dữ liệu lưu trong **Google Sheet**, hình ảnh lưu trong **Google Drive** của nhà trường. Giao diện đăng lên Vercel hoặc Netlify. Không tạm dừng, không mất phí.

## Cách làm
1. **Tài khoản Google**: nên dùng một tài khoản riêng của nhà trường (không dùng tài khoản cá nhân), bật xác thực 2 bước, ghi lại mật khẩu ở nơi an toàn.
2. **Tạo Google Sheet**: vào sheets.new, đặt tên "Kênh phản hồi Vĩnh Gia 2".
3. **Dán mã**: menu **Tiện ích mở rộng > Apps Script**, xóa mã mẫu, dán toàn bộ file `Code.gs`, sửa `NOTIFY_EMAIL` thành email nhận thông báo, bấm Lưu.
4. **Cài đặt lần đầu**: chọn hàm `setup` ở thanh trên, bấm Chạy. Google hỏi quyền thì chọn Xem lại quyền > chọn tài khoản > Nâng cao > Đi tới (không an toàn) > Cho phép (cảnh báo này là bình thường với mã tự viết).
5. **Tạo mật khẩu cán bộ**: quay lại Google Sheet, tải lại trang (F5), mở trang **Cán bộ**. Dòng Hiệu trưởng có sẵn (tên đăng nhập `hieutruong`, vai trò `admin`). Gõ mật khẩu vào cột `new_pass`, rồi chọn menu **Kênh phản hồi > 2. Áp dụng mật khẩu mới**. Mật khẩu được mã hóa và ô `new_pass` tự xóa. Thêm cán bộ khác bằng dòng mới (họ tên, tên đăng nhập, vai trò, tick active, mật khẩu). Vai trò: `admin` (toàn quyền), `leader` (lãnh đạo, xem tất cả, duyệt), `handler` (người phụ trách, chỉ thấy hồ sơ được giao).
6. **Triển khai**: trong Apps Script bấm **Triển khai > Tùy chọn triển khai mới > Ứng dụng web**. Thực thi với tư cách: **Tôi**. Người có quyền truy cập: **Bất kỳ ai**. Bấm Triển khai, sao chép **URL ứng dụng web** (kết thúc bằng /exec).
   Mỗi lần sửa `Code.gs` về sau: Triển khai > Quản lý bản triển khai > biểu tượng bút > Phiên bản mới > Triển khai.
7. **Giao diện**: mở `config.js`, dán URL vào `api`. Tải toàn bộ file lên GitHub, rồi Vercel (Add New > Project > Import > Framework Other > Deploy) hoặc kéo thả thư mục vào Netlify.
8. **Chạy thử**: gửi một phản hồi (kèm ảnh), ghi mã, tra cứu; đăng nhập cán bộ, phân công, đổi trạng thái, duyệt kết quả. Sau khi thử xong, xóa các dòng thử trong trang Hồ sơ và Lịch sử của Google Sheet (giữ dòng tiêu đề).

## Bảo mật
- **Không chia sẻ** Google Sheet và thư mục Drive "Kênh phản hồi - Hình ảnh" cho ai ngoài người quản trị. Cán bộ dùng tài khoản trong app, không cần tài khoản Google.
- Mật khẩu được mã hóa; sai 5 lần khóa 15 phút; phiên đăng nhập 6 giờ.
- Người ngoài chỉ gửi được thông tin và tra cứu bằng mã (có 5 ký tự ngẫu nhiên). Chỉ kết quả đã được duyệt mới hiện cho người gửi.
- Hồ sơ bạo lực học đường, tâm lý, an toàn hoặc mức Khẩn cấp tự động cảnh báo, hạn xử lý 2 ngày, gửi email ngay.
- Lịch sử xử lý nằm ở trang Lịch sử do hệ thống ghi. Không ai trong app sửa hoặc xóa được. Vì chủ Sheet có thể sửa tay nên hãy giữ quyền chủ Sheet trong phạm vi hẹp.

## Sao lưu và nhắc việc (tự động)
- Mỗi Chủ nhật, hệ thống tạo một bản sao Google Sheet vào thư mục "Kênh phản hồi - Sao lưu", giữ 8 bản gần nhất. Có thể sao lưu ngay bằng menu Kênh phản hồi > Sao lưu ngay. Sheet còn có Lịch sử phiên bản (Tệp > Lịch sử phiên bản).
- Mỗi sáng 7 giờ, hệ thống gửi email nhắc hồ sơ quá hạn, sắp đến hạn (24 giờ) và khẩn cấp.

## Giới hạn cần biết
- Mỗi thao tác mất khoảng 1 đến 3 giây (Google xử lý chậm hơn máy chủ riêng).
- Tài khoản Gmail thường gửi được khoảng 100 email mỗi ngày (Google Workspace nhiều hơn).
- Drive miễn phí 15 GB dùng chung với Gmail; ảnh được nén còn khoảng 300 KB nên đủ cho hàng chục nghìn ảnh.
- Phù hợp quy mô một trường (vài nghìn hồ sơ). Cuối mỗi năm học nên tạo bản Sheet mới và lưu trữ bản cũ.
- Chưa có: video đính kèm, OTP người gửi, thông báo qua kênh khác ngoài email.

## Cập nhật bản mới (OTP, email, nhóm nội dung)
1. Apps Script: ghi lại dòng `NOTIFY_EMAIL` đang dùng, dán toàn bộ `Code.gs` mới, điền lại email đó, bấm Lưu.
2. Chọn hàm `boSungNhom`, bấm Chạy (cấp quyền nếu được hỏi).
3. Triển khai > Quản lý bản triển khai > biểu tượng bút > Phiên bản mới > Triển khai (giữ nguyên URL).
4. Đưa `index.html` mới lên GitHub; Vercel tự cập nhật.
5. Chạy thử: gửi OTP, gửi phản hồi, phê duyệt kết quả, kiểm tra hộp thư.
