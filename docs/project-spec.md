# THẠCH LOAN HOA TÍCH – INTERACTIVE WEBSITE DEMO (SPECIFICATION)

## 1. Tổng quan dự án

- **Tên dự án:** Thạch Loan Hoa Tích
- **Loại hình:** Website front-end trình bày & bảo vệ đồ án thiết kế đồ họa (Interactive Website Demo).
- **Cảm hứng:** Nghệ thuật tiểu tượng gốm trang trí trên các hội quán cổ kính của người Hoa tại Nam Bộ, kết hợp giữa giá trị di sản văn hóa, sách minh họa Pop-up và công nghệ trải nghiệm tương tác AR.
- **Lưu ý phạm vi:** KHÔNG phải hệ thống thương mại điện tử triển khai thực tế. Mục tiêu trọng tâm là chất lượng giao diện, tính thẩm mỹ, trải nghiệm người dùng, hiệu ứng chuyển động và khả năng tương tác trực quan.

---

## 2. Yêu cầu công nghệ & Kiến trúc

- **Core:** React, Vite, JavaScript.
- **Styling:** CSS hoặc Tailwind CSS.
- **Animation:** Framer Motion (khuyến nghị).
- **Routing:** React Router.
- **Icons:** Lucide Icons hoặc thư viện icon đồng nhất.
- **State & Data:**
  - `LocalStorage` lưu trạng thái giỏ hàng và dữ liệu demo cần thiết.
  - Dữ liệu sản phẩm, nội dung dự án và đường dẫn hình ảnh tách thành các file mock data / JSON cục bộ riêng để dễ chỉnh sửa.
- **Giới hạn kỹ thuật:**
  - TUYỆT ĐỐI KHÔNG xây dựng backend, API server, database, Firebase, hệ thống xác thực tài khoản thật hoặc cổng thanh toán thật.
  - Tất cả chức năng mô phỏng ở phía client nhưng phải hoạt động mượt mà khi tương tác.
  - Chạy được trực tiếp bằng `npm install` và `npm run dev`.

---

## 3. Bộ nhận diện thương hiệu (Design System)

### Bảng màu

**Primary colors:**
- `#007889` – Ceramic Teal
- `#CA431C` – Terracotta Red
- `#1B3F8D` – Heritage Blue

**Secondary colors:**
- `#F4EBCE` – Cream
- `#FB9E75` – Peach Orange
- `#EABC64` – Golden Yellow
- `#2FAF8E` – Jade Green

### Quy tắc sử dụng màu

- **Màu nền chính:** `#F4EBCE` và các sắc độ kem sáng.
- **Header:** `#CA431C`.
- **Tiêu đề chính:** `#CA431C`.
- **Primary button:** nền `#CA431C`, chữ trắng hoặc kem sáng.
- **Secondary button:** viền và chữ `#007889`.
- **Icon và các thành phần tương tác:** `#007889`.
- **Các màu còn lại:** dùng làm điểm nhấn, họa tiết và chi tiết trang trí.

### Logo & Tài nguyên gốc

- Sử dụng trực tiếp logo chính, logo trắng và hình ảnh tham khảo do tác giả cung cấp.
- Không tự ý thiết kế lại logo, thay đổi tỷ lệ, màu sắc hoặc cấu trúc của logo.

---

## 4. Phong cách thiết kế & Tham chiếu giao diện

- **Định hướng thẩm mỹ:** Vietnamese Cultural Heritage, Oriental Ceramic Art, Contemporary Editorial Design, Premium Art Book, Traditional meets Modern, Cultural Storytelling.
- **Yếu tố thị giác:**
  - Texture giấy mỹ thuật.
  - Họa tiết gốm truyền thống, hoa văn kiến trúc hội quán.
  - Đường cong lấy cảm hứng từ mái ngói.
  - Bóng đổ mềm, hiệu ứng ánh sáng nhẹ, các lớp hình ảnh tạo chiều sâu.
  - Khoảng trắng hợp lý, hình ảnh sản phẩm kích thước lớn.
- **Typography:** Hỗ trợ đầy đủ dấu tiếng Việt; ưu tiên font tiêu đề có nét văn hóa, nghệ thuật kết hợp font nội dung dễ đọc.
- **Tránh:** Phong cách SaaS dashboard, website công nghệ đại trà hoặc template thương mại điện tử phổ thông.
- **Bám sát thiết kế tham khảo (ảnh giao diện trang chủ):** Giữ lại bố cục tổng thể, thứ tự section, tỷ lệ hình ảnh, phong cách typography, hệ thống màu sắc, vị trí nút bấm, phong cách card sản phẩm, Header, Footer và tinh thần bộ nhận diện. Có thể cải thiện spacing, responsive, animation và tính tương tác.

---

## 5. Sitemap

Tất cả các trang sử dụng chung hệ thống thiết kế, Header và Footer:

1. **Trang chủ** – `/`
2. **Đọc thử ấn phẩm** – `/preview`
3. **Cửa hàng** – `/shop`
4. **Chi tiết sản phẩm** – `/product/:id`
5. **Về dự án** – `/about`
6. **Giỏ hàng** – `/cart`
7. **Đặt hàng** – `/checkout`

---

## 6. Chi tiết các trang & Chức năng

### 6.1. Header & Footer (Dùng chung)

**Header:**
- Sticky khi cuộn trang.
- Logo trắng của Thạch Loan Hoa Tích.
- Menu điều hướng (có hover animation & trạng thái active theo trang hiện tại):
  - Trang chủ (`/`)
  - Đọc thử ấn phẩm (`/preview`)
  - Cửa hàng (`/shop`)
  - Về dự án (`/about`)
- Nút **Đặt sách ngay**.
- Icon giỏ hàng có badge số lượng sản phẩm.
- Icon tài khoản.

**Footer:**
- Trang trí bằng họa tiết gốm truyền thống.
- Logo thương hiệu & giới thiệu ngắn về dự án.
- Liên kết khám phá.
- Đối tác văn hóa và hội quán.
- Form đăng ký nhận bản tin di sản.
- Copyright, điều khoản và chính sách.

---

### 6.2. Trang chủ (`/`)

1. **Hero Section:**
   - **Eyebrow:** `KỲ QUAN GỐM CỔ NAM BỘ TÁI KHỞI SẮC`
   - **Tiêu đề:** `Thạch Loan Hoa Tích`
   - **Mô tả:** `Đánh thức linh hồn tiểu tượng gốm trên nóc các hội quán cổ kính của người Hoa Nam Bộ qua từng lớp giấy Pop-up thủ công đa tầng và không gian AR sống động.`
   - **2 nút CTA:**
     - `Đặt sách trước – Giảm 20%`
     - `Đọc thử sách minh họa`
   - **Hình ảnh:** Sách Pop-up khổ lớn bên dưới.
   - **Floating cards** (chuyển động nhẹ + parallax theo chuột):
     - `Minh họa thủ công`
     - `Kỹ thuật cắt giấy`
     - `AR Mode tương tác`

2. **Statistics Section** (Count-up khi cuộn đến):
   - `4` chương di sản
   - `300+` giờ minh họa
   - `20+` ảnh minh họa
   - `100%` giấy mỹ thuật

3. **Event Section:**
   - **Tiêu đề:** `Ra mắt sách minh họa`
   - Hiển thị ngày tổ chức, địa điểm và đồng hồ đếm ngược (ngày, giờ, phút, giây).
   - Ngày tổ chức lưu bằng biến cấu hình để dễ thay đổi.
   - Form đăng ký tham dự triển lãm miễn phí: nhập email + nút `Nhận vé`, validate email hợp lệ và hiển thị toast/modal thông báo thành công (không gửi email thật).

4. **Product Section:**
   - **Tiêu đề:** `Lựa chọn phiên bản trải nghiệm`
   - **Sản phẩm 1:**
     - Tên: `Bản giới hạn`
     - Phiên bản: `Collector's Boxset`
     - Giá: `1.755.000 VNĐ`
     - Đặc điểm: Giới hạn `500 bản`, Hộp nam châm cao cấp, Bộ quà tặng đi kèm, Trải nghiệm AR 3D.
     - Nút đặt trước.
   - **Sản phẩm 2:**
     - Tên: `Bản tiêu chuẩn`
     - Phiên bản: `Standard Hardcover`
     - Giá: `345.000 VNĐ`
     - Đặc điểm: Sách minh họa, Tích hợp mã kích hoạt trải nghiệm AR 3D.
     - Nút đặt trước.
   - Hiệu ứng hover card: nâng nhẹ card, phóng to ảnh, thay đổi bóng đổ.

---

### 6.3. Trang đọc thử ấn phẩm (`/preview`)

- Mở hai trang trên desktop, từng trang trên mobile.
- Nút `Previous` / `Next` kèm hiệu ứng **Page Flip** và điều hướng bằng phím mũi tên.
- Hiển thị số trang hiện tại, danh sách chương, thumbnail preview.
- Phóng to hình ảnh & chế độ toàn màn hình.
- Nút trải nghiệm **AR Demo** (mô phỏng bằng hình ảnh, animation hoặc modal giới thiệu).
- Dùng ảnh minh họa placeholder nếu chưa có đủ trang sách.

---

### 6.4. Trang cửa hàng (`/shop`)

- Danh sách sản phẩm thuộc dự án (không thêm sản phẩm không liên quan).
- Tìm kiếm sản phẩm, lọc theo danh mục, sắp xếp theo giá.
- Hover card hiển thị mượt mà các nút tương tác.
- Xem nhanh bằng modal, xem chi tiết sản phẩm, thêm vào giỏ hàng.

---

### 6.5. Trang chi tiết sản phẩm (`/product/:id`)

- Bộ sưu tập hình ảnh sản phẩm, thumbnail, phóng to ảnh.
- Tên sản phẩm, giá bán, mô tả, thông tin phiên bản, các thành phần trong bộ sản phẩm.
- Bộ chọn số lượng, nút thêm vào giỏ hàng, nút mua ngay.
- Sản phẩm liên quan.
- Thêm vào giỏ hàng hiển thị toast thành công và cập nhật badge trên header ngay lập tức.

---

### 6.6. Giỏ hàng (Cart Drawer & `/cart`)

- **Cart Drawer:** trượt từ cạnh phải màn hình khi bấm icon giỏ hàng.
- **Trang giỏ hàng riêng (`/cart`):** đầy đủ chức năng tương tác.
- Chức năng client-side (lưu bằng `LocalStorage`):
  - Thêm sản phẩm, tăng/giảm số lượng, xóa sản phẩm.
  - Cập nhật tổng tiền và badge số lượng trên header.
  - Trạng thái giỏ hàng trống, nút tiếp tục mua sắm, nút chuyển đến trang đặt hàng.

---

### 6.7. Trang đặt hàng (`/checkout`)

- Form thông tin: Họ và tên, Số điện thoại, Email, Địa chỉ nhận hàng, Ghi chú, Phương thức thanh toán giả lập.
- Tóm tắt đơn hàng & tổng tiền.
- Kiểm tra các trường bắt buộc.
- Bấm xác nhận: hiển thị giao diện đặt hàng thành công với mã đơn hàng mô phỏng (không giao dịch hay gửi dữ liệu ra ngoài).

---

### 6.8. Trang về dự án (`/about`)

- Phong cách editorial storytelling với hình ảnh lớn, typography nghệ thuật và scroll reveal.
- Các section:
  - Câu chuyện Thạch Loan Hoa Tích
  - Nguồn cảm hứng từ nghệ thuật gốm Nam Bộ
  - Giá trị văn hóa và di sản
  - Quá trình nghiên cứu
  - Quá trình thiết kế minh họa
  - Kỹ thuật chế tác sách Pop-up
  - Sự kết hợp giữa truyền thống và công nghệ
  - Bộ nhận diện thương hiệu
  - Hình ảnh quá trình thực hiện
- **Nguyên tắc nội dung:** Không tự bịa thông tin lịch sử, tên nghệ nhân, đối tác hoặc dữ liệu nghiên cứu chưa được cung cấp.

---

## 7. Animation & Micro-interactions

Hiệu ứng phải mượt mà, tinh tế, có chủ đích, phù hợp phong cách di sản văn hóa (không quá mạnh hay nhấp nháy) và hỗ trợ `prefers-reduced-motion`:

- Button hover animation
- Image hover zoom
- Product card hover
- Navigation underline animation
- Smooth scrolling & Scroll reveal (Fade-in, Slide-up, Stagger animation)
- Page transition & Loading transition nhẹ
- Parallax nhẹ & Floating elements
- Count-up animation & Countdown timer
- Cart drawer animation, Modal animation, Toast notification
- Page flip animation
- Back to top button

---

## 8. Responsive Design

Hiển thị tốt trên các kích thước màn hình:
- Desktop `1920px` (ưu tiên hàng đầu cho buổi bảo vệ đồ án)
- Desktop `1440px`
- Laptop `1280px`
- Tablet `768px`
- Mobile `390px` (không tràn ngang, vỡ bố cục hay chồng lấn nội dung)

---

## 9. Tổ chức tài nguyên & Checklist chất lượng

### Cấu trúc thư mục hình ảnh

- `/public/assets/logo/`
- `/public/assets/products/`
- `/public/assets/illustrations/`
- `/public/assets/patterns/`
- `/public/assets/book/`
- `/public/assets/backgrounds/`

*(Ưu tiên hình ảnh cung cấp; dùng placeholder đúng tỷ lệ và phù hợp chủ đề nếu thiếu, không dùng ảnh ngẫu nhiên.)*

### Checklist hoàn thiện

- Chạy trực tiếp trên localhost (`npm install` & `npm run dev`).
- Không có dead buttons, broken links, lỗi console hay ảnh bị vỡ.
- Không có Lorem Ipsum; 100% nội dung tiếng Việt hiển thị đúng dấu.
- Component rõ ràng, tái sử dụng được.
- Có `README.md` hướng dẫn chạy dự án và cách thay thế hình ảnh.
