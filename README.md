# Bảo hiểm du lịch quốc tế PVI GoTrip (Standalone HTML)

Trang giới thiệu sản phẩm **Bảo hiểm du lịch quốc tế PVI GoTrip** (Tổng công ty Bảo hiểm PVI — Quyết định số `491/QĐ-PVIBH` ngày `27/06/2025`, phân phối qua Hồng Ngọc Hà Travel) được đóng gói hoàn chỉnh thành **một tệp HTML duy nhất** (`index.html`).

## Cấu trúc dự án

```text
pvi-gotrip/
├── index.html   # Tệp HTML standalone duy nhất (đã nhúng toàn bộ CSS, JS, logo, biểu mẫu & Quy tắc PDF)
└── README.md
```

## Tài nguyên đã nhúng sẵn trong `index.html`

- Toàn bộ giao diện CSS, logic tương tác Vanilla JS (7 tab chính, tìm kiếm 48 định nghĩa, checklist 15 chứng từ, accordion Hỏi đáp).
- Logo chính thức **Bảo hiểm PVI** (`pvi-logo.png`), **Hồng Ngọc Hà Travel** (`hnh-logo.png`), đồ họa máy bay (`plane.svg`) và favicon SVG.
- **04 tệp tài liệu tải trực tiếp** (tự động giải mã sang Blob khi bấm tải, hoạt động cả online lẫn offline):
  1. `Quy-tac-bao-hiem-PVI-GoTrip.pdf` — Quy tắc bảo hiểm du lịch quốc tế PVI GoTrip.
  2. `Giay-yeu-cau-tra-tien-bao-hiem-VN.docx` — Giấy yêu cầu trả tiền bảo hiểm (Tiếng Việt).
  3. `Claim-Form-EN.docx` — Claim Form (Tiếng Anh).
  4. `Bien-ban-tuong-trinh-tai-nan.docx` — Biên bản / Bản tường trình tai nạn (Song ngữ Việt–Anh).

## Cách sử dụng

- **Mở trực tiếp:** Nhấp đúp `index.html` trên bất kỳ trình duyệt nào (không cần cài đặt hay chạy server).
- **Triển khai web tĩnh:** Đẩy trực tiếp `index.html` lên Vercel, Netlify, GitHub Pages hoặc CMS doanh nghiệp.
- **Chỉnh sửa cấu hình liên hệ / chính sách bảo mật:** Tìm khối `window.GOTRIP_CONFIG` trong `<script id="gotrip-data">` bên trong `index.html`.
