# English A1 Fun 🌈

Website tĩnh giúp học sinh tiểu học (6–11 tuổi) tự ôn tiếng Anh A1: **Listening, Speaking, Reading, Writing**.
Không cần đăng nhập, không thu thập thông tin cá nhân. Tiến độ (sao) chỉ lưu trong trình duyệt của em (localStorage).

## Chạy thử trên máy
Mở file `index.html` bằng trình duyệt (khuyến nghị Chrome hoặc Edge).
Âm thanh dùng giọng đọc của trình duyệt; nhận diện giọng nói cần Chrome/Edge và cho phép micro. Nếu không hỗ trợ, em vẫn nghe mẫu và tự đọc rồi bấm “I said it!”.

## Đưa lên GitHub và bật GitHub Pages
1. Đăng nhập github.com → **New repository** → đặt tên `english-a1-kids` → chọn **Public** → **Create repository**.
2. Bấm **uploading an existing file**, kéo thả `index.html`, `README.md`, thư mục `css` và `js` → **Commit changes**.
3. Vào **Settings → Pages**. Ở mục *Build and deployment*, chọn **Deploy from a branch**, branch **main**, thư mục **/ (root)** → **Save**.
4. Đợi 1–2 phút. Website có địa chỉ: `https://TEN-GITHUB-CUA-BAN.github.io/english-a1-kids/`

(Dùng dòng lệnh: `git init && git add . && git commit -m "First version" && git branch -M main && git remote add origin https://github.com/TEN-GITHUB/english-a1-kids.git && git push -u origin main`)

## Chỉnh sửa nội dung
Mọi bài học nằm trong `js/data.js`. Kiểu câu hỏi: `pic` (nghe chọn tranh), `type` (nghe gõ từ), `mc` (trắc nghiệm / True-False / điền từ), `speak` (đọc to), `order` (sắp xếp từ), `free` (viết 2–4 câu). Chỉ cần sao chép một mẫu có sẵn rồi sửa.
Không đưa mật khẩu hoặc khóa truy cập vào mã nguồn.
