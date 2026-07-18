# Hệ thống Thiết kế (Design System Master) - HTX Quế Thiên An

Tài liệu này xác định các quy chuẩn thiết kế, bảng màu, kiểu chữ và các thành phần giao diện cho dự án Website **Hợp tác xã Quế Thiên An**. Hệ thống hướng tới phong cách **Luxury Dark & Organic (Sang trọng, Huyền bí và Hữu cơ)**.

---

## 1. Bảng màu (Color Tokens)

Hệ thống màu sắc được thiết kế để mang lại cảm giác cao cấp, tự nhiên của thảo mộc quế Trà Bồng Quảng Ngãi trên nền đen huyền bí.

```css
:root {
  /* Nền và Bề mặt */
  --bg-main: #0a0a0a;          /* Màu đen tuyền làm nền chính */
  --bg-surface: #121212;       /* Màu đen xám cho các thẻ thông tin (cards) */
  --bg-surface-glass: rgba(22, 22, 22, 0.65); /* Kính mờ (glassmorphism) */
  
  /* Màu thương hiệu chính */
  --color-primary: #8C5A3C;     /* Nâu quế ấm (Cinnamon Brown) */
  --color-primary-rgb: 140, 90, 60;
  
  --color-secondary: #164A38;   /* Xanh lá thảo mộc sẫm (Forest Green) */
  --color-secondary-rgb: 22, 74, 56;
  
  /* Màu điểm nhấn (Accent) */
  --color-accent: #D4AF37;      /* Vàng đồng hoàng gia (Metallic Gold) */
  --color-accent-rgb: 212, 175, 55;
  --color-accent-hover: #F3E5AB;/* Vàng cát sáng khi hover */
  
  /* Văn bản */
  --text-primary: #F5F5F7;      /* Trắng bạc cao cấp (95% độ sáng) */
  --text-secondary: #A1A1A6;    /* Xám ấm nhạt (tối ưu độ tương phản đọc) */
  --text-muted: #6E6E73;        /* Xám tối cho chú thích phụ */
  
  /* Đường viền & Phân chia */
  --border-color: rgba(255, 255, 255, 0.08); /* Viền kính siêu mỏng */
  --border-gold: rgba(212, 175, 55, 0.2);     /* Viền vàng đồng mờ */
  
  /* Hiệu ứng bóng */
  --shadow-gold: 0 10px 30px rgba(212, 175, 55, 0.15);
  --shadow-glow: 0 0 20px rgba(212, 175, 55, 0.25);
  --shadow-glass: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
}
```

---

## 2. Kiểu chữ (Typography)

Tập trung vào sự kết hợp giữa **Serif sang trọng (Tiêu đề)** và **Sans-serif hiện đại (Nội dung)** qua Google Fonts.

*   **Tiêu đề lớn (Headings):** **Playfair Display** (hoặc **Cinzel**) - Tạo sự trang trọng, uy tín, truyền cảm hứng về bề dày lịch sử của đặc sản quế Trà Bồng.
*   **Văn bản nội dung (Body):** **Plus Jakarta Sans** (hoặc **Inter**) - Font chữ không chân hình học hiện đại, sắc nét trên màn hình võng mạc, tối ưu hóa trải nghiệm đọc trên di động.

### Thang đo kích thước (Typography Scale)

*   `h1` (Hero Headline): `3.5rem` (56px) / Line-height: `1.2` (trên mobile co về `2.2rem` / 35px)
*   `h2` (Section Title): `2.25rem` (36px) / Line-height: `1.3` (trên mobile `1.75rem` / 28px)
*   `h3` (Card Title): `1.5rem` (24px) / Line-height: `1.4`
*   `body` (Main text): `1rem` (16px) / Line-height: `1.6` / Font-weight: `400` (Regular)
*   `body-sm` (Subtext): `0.875rem` (14px) / Line-height: `1.5`

---

## 3. Quy chuẩn khoảng cách & Bố cục (Spacing & Layout)

Dự án áp dụng hệ thống lưới khoảng cách dựa trên **bội số của 8px** để duy trì nhịp điệu thị giác nhất quán.

*   `space-xs`: `4px`
*   `space-sm`: `8px`
*   `space-md`: `16px`
*   `space-lg`: `24px`
*   `space-xl`: `32px`
*   `space-xxl`: `48px`
*   `space-section`: `96px` (Khoảng cách giữa các phân đoạn lớn)

### Điểm ngắt Responsive (Breakpoints)
*   Mobile: `< 576px`
*   Tablet: `576px - 992px`
*   Desktop: `992px - 1400px`
*   Large Desktop: `> 1400px` (Chiều rộng nội dung tối đa giới hạn ở `1280px` để tránh dãn chữ quá dài).

---

## 4. Thành phần Giao diện Chuẩn (UI Components)

### Nút bấm (Buttons)
*   **Primary Button (Golden Glow):** Nền vàng đồng `--color-accent`, chữ đen `#0a0a0a` đậm, bo tròn dạng pill (`30px`), hiệu ứng bóng mờ vàng đồng phát sáng khi hover.
*   **Secondary Button (Outline):** Viền mỏng màu quế hoặc trắng bạc, không nền, hiệu ứng nền mờ dần từ dưới lên khi hover.

### Thẻ nội dung (Cards)
*   Nền kính mờ `--bg-surface-glass` với `backdrop-filter: blur(12px)`.
*   Đường viền siêu mỏng `1px solid var(--border-color)`.
*   Độ bo góc `16px`.
*   Hiệu ứng Hover: Dịch chuyển nhẹ lên trên `-5px` và tăng độ sáng đường viền vàng đồng `--border-gold`.

### Trường nhập liệu (Inputs)
*   Nền tối màu kết hợp viền mỏng.
*   Khi Focus: Viền chuyển sang màu vàng đồng `--color-accent`, bóng đổ nhẹ xung quanh và nhãn (label) dịch chuyển lên trên dạng floating label.

---

## 5. Quy tắc Chuyển động (Animations & Transitions)

*   **Thời gian chuyển dịch:**
    *   Tương tác di chuột (Hover/Focus): `0.3s` với hiệu ứng `cubic-bezier(0.25, 0.8, 0.25, 1)` giúp phản hồi nhanh và mượt mà.
    *   Hiệu ứng chuyển trang / Cuộn xuất hiện (Reveal on scroll): `0.8s` sử dụng `cubic-bezier(0.16, 1, 0.3, 1)` (easeOutQuart).
*   **Quy chuẩn giảm chuyển động (Reduced Motion):**
    *   Tuân thủ truy vấn `@media (prefers-reduced-motion: reduce)` để tắt hoàn toàn các hiệu ứng dịch chuyển phức tạp đối với người dùng nhạy cảm với chuyển động.
