# Bing Rewards Smart Assistant

Chrome Extension (Manifest V3) giúp lưu chủ đề tìm kiếm, mở Bing theo thao tác chủ động của người dùng và theo dõi danh sách việc cần làm trên thiết bị.

## Tính năng

- Công tắc **Chế độ hỗ trợ ON/OFF** đồng bộ dữ liệu qua `chrome.storage.local`.
- Thêm, đánh dấu hoàn thành và xóa chủ đề.
- Nút **Tìm** mở một trang Bing Search cho đúng chủ đề người dùng đã chọn.
- Dashboard có nhật ký hoạt động và thống kê chủ đề.
- Dữ liệu lưu cục bộ trong trình duyệt.

## Giới hạn quan trọng

Tiện ích **không tự động tạo lượt tìm kiếm**, không chạy vòng lặp truy vấn, không giả lập tương tác, không tự động thu thập điểm Rewards và không can thiệp CAPTCHA, cơ chế chống gian lận, API nội bộ hoặc phiên đăng nhập. Công tắc ON chỉ bật chế độ hỗ trợ/nhắc việc; nó không phải công tắc tự cày điểm. Hãy sử dụng Microsoft Rewards theo điều khoản và hướng dẫn hiện hành của Microsoft.

Tiện ích không đọc mật khẩu, cookie, token, số dư hoặc dữ liệu tài khoản Microsoft.

## Cài đặt trên Chrome

1. Tải repository về máy bằng **Code → Download ZIP**, sau đó giải nén.
2. Mở `chrome://extensions`.
3. Bật **Developer mode**.
4. Chọn **Load unpacked** và chọn thư mục chứa `manifest.json`.
5. Bấm biểu tượng tiện ích để mở popup. Dùng nút **Mở bảng điều khiển đầy đủ** để mở dashboard.

## Kiểm thử nhanh

- Bật/tắt công tắc và kiểm tra nhãn trạng thái.
- Thêm một chủ đề, bấm **Tìm** để mở một trang Bing Search.
- Đánh dấu chủ đề hoàn thành, sau đó tải lại popup/dashboard để kiểm tra dữ liệu vẫn còn.
- Xóa chủ đề và kiểm tra nhật ký hoạt động.

## Quyền được sử dụng

- `storage`: lưu danh sách và trạng thái cục bộ.
- `alarms`, `notifications`: được khai báo để mở rộng nhắc việc ở phiên bản sau; bản hiện tại chưa tạo lịch nhắc tự động.

Không cần API key hoặc quyền truy cập tài khoản Microsoft.