# Bảo hiểm du lịch quốc tế PVI GoTrip

Trang giới thiệu sản phẩm **Bảo hiểm du lịch quốc tế PVI GoTrip** (ban hành kèm Quyết định số **491/QĐ-PVIBH ngày 27/06/2025** của Tổng giám đốc Tổng công ty Bảo hiểm PVI, phân phối qua Hồng Ngọc Hà Travel).

## Cấu trúc dự án

- `index.html`, `styles.css`, `data.js`, `app.js` — Trang giới thiệu sản phẩm PVI GoTrip (8 mục: Tổng quan + `01 / 07` đến `07 / 07`, bao gồm tóm tắt quyền lợi SOB tinh gọn, quy trình bồi thường hồ sơ offline, 48 định nghĩa có tìm kiếm, 19 điểm loại trừ chung & loại trừ bổ sung, xác nhận tham gia bảo hiểm, hỏi đáp và thông tin liên hệ).
- `assets/` — Logo chính thức trích từ Quy tắc Bảo hiểm PVI (`pvi-logo.png`, `hnh-logo.png`), ảnh máy bay dự phòng (`plane.svg`) và file Quy tắc bảo hiểm (`Quy-tac-bao-hiem-PVI-GoTrip.pdf`).

## Cấu hình nhanh trong `data.js`

Mở `data.js` và chỉnh đối tượng `window.GOTRIP_CONFIG` ở đầu file khi cần cập nhật:
- `hnhPrivacyUrl` — Đường dẫn Chính sách bảo mật khách hàng của Hồng Ngọc Hà Travel (tự động gắn link vào mục `05 / 07 · Xác nhận khi tham gia bảo hiểm`).
- `hotlines`, `policyEmail`, `claimEmail` — Thông tin tổng đài và email hỗ trợ.

## Triển khai trên Vercel

Đây là dự án static thuần (không cần bước build):
1. Import repository `migi0410/pvi_gotrip` trên Vercel.
2. Giữ nguyên **Framework Preset: Other**, **Build Command:** để trống, **Output Directory:** để trống.
3. Nhấn **Deploy**.
