# Bảo hiểm du lịch quốc tế PVI GoTrip

Trang giới thiệu sản phẩm và Cổng bồi thường trực tuyến (demo static) cho chương trình **Bảo hiểm du lịch quốc tế PVI GoTrip** (ban hành kèm Quyết định số **491/QĐ-PVIBH ngày 27/06/2025** của Tổng công ty Bảo hiểm PVI, phân phối qua Hồng Ngọc Hà Travel).

## Cấu trúc dự án

- `index.html`, `styles.css`, `data.js`, `app.js` — Trang giới thiệu sản phẩm PVI GoTrip (8 mục: Tổng quan + `01 / 07` đến `07 / 07`).
- `claim-portal.html`, `claim-portal.css`, `claim-portal.js` — Cổng bồi thường trực tuyến (luồng 6 bước: đăng nhập Email & OTP demo `482916`, Bảo hiểm của tôi, Chi tiết hợp đồng, 01 Chọn quyền lợi, 02 Hồ sơ & tải chứng từ, Các yêu cầu bồi thường; lưu tạm trong `localStorage`).
- `assets/` — Bộ logo SVG (`pvi-logo.svg`, `hnh-logo.svg`), ảnh máy bay dự phòng (`plane.svg`), mã QR cổng bồi thường (`gotrip-claims-qr.svg`) và file Quy tắc bảo hiểm (`Quy-tac-bao-hiem-PVI-GoTrip.pdf`).

## Cấu hình nhanh thông tin thương mại

Mở `data.js` và chỉnh đối tượng `window.GOTRIP_CONFIG` ở đầu file khi cần cập nhật:
- Đường dẫn file PDF Quy tắc bảo hiểm (`pdfUrl`, `pdfReady: true` — đã gắn sẵn bản 25 trang).
- Đường dẫn Cổng bồi thường, mã QR, ảnh chụp 6 bước thật (`claimPortalUrl`, `claimQrUrl`, `claimStepImages`).
- Số hotline, email hỗ trợ (`hotlines`, `policyEmail`, `claimEmail`).

## Triển khai trên Vercel

Đây là dự án static thuần (không cần bước build):
1. Import repository `migi0410/pvi_gotrip` trên Vercel.
2. Giữ nguyên **Framework Preset: Other**, **Build Command:** để trống, **Output Directory:** để trống (`.` — thư mục gốc).
3. Nhấn **Deploy** — trang sản phẩm chạy tại `/` và cổng bồi thường chạy tại `/claim-portal.html`.
