# CHANGELOG v6 - Fixes & Features

## 1. Fix lỗi z-index dropdown "Mã khách hàng"
- **Vấn đề**: Dropdown gợi ý khách hàng bị Card "Bảng hàng hóa" che khuất
- **Giải pháp**: 
  - Card "Import dữ liệu Excel" nâng lên `z-50`
  - Card "Bảng hàng hóa" hạ xuống `z-30`
  - CustomerCombobox dropdown giữ nguyên `z-[9999]`

## 2. Fallback Kho hết hàng
- **Tính năng mới**: Khi nhập số lượng, bot sẽ kiểm tra popup cảnh báo kho hết hàng
- **Workflow**:
  1. Phát hiện popup chứa text: "hết hàng", "không đủ", "tồn kho", "số lượng vượt"
  2. Tự động click "Đóng" popup
  3. Gửi event `pause` về UI với thông báo
  4. Bot tạm dừng chờ người dùng sửa kho
  5. Người dùng ấn "Tiếp tục" để resume workflow
- **UI**: Thêm nút "Tiếp tục" (màu vàng) khi bot bị pause

## 3. Gắp thông tin phiếu thu sau Ghi sổ
- **Tính năng mới**: Sau khi lưu thành công, bot gắp từ DOM:
  - Ngày hạch toán
  - Ngày phiếu thu  
  - Số phiếu thu
- **Hiển thị**: Thêm cột "Số phiếu" vào bảng "Bảng theo dõi & tính toán lợi nhuận"
- **Event**: `voucherInfo` gửi về UI chứa thông tin phiếu

## 4. Chụp màn hình sau Ghi sổ
- **Tính năng mới**: Bot tự động chụp screenshot sau khi lưu thành công
- **Lưu trữ**: File `success.png` trong thư mục `runs/<runId>/`
- **Event**: `screenshot` gửi base64 về UI để hiển thị trong log

## 5. Tối ưu delay bước Thanh toán
- **Vấn đề**: Delay quá lâu khi chọn hình thức thanh toán
- **Giải pháp**:
  - Giảm `sleep(300)` → `sleep(150)` sau click radio
  - Thay `sleep(250)` bằng `waitForSelector('.combo-dropdown')` với timeout 2s
  - Giảm delay retry từ 200+300ms → 100+150ms
  - Sử dụng smart waiting thay vì fixed timeout

## 6. Upload ảnh chứng từ từ điện thoại (MỚI)
- **Tính năng mới**: Upload ảnh chứng từ trực tiếp từ điện thoại lên server
- **API endpoints**:
  - `GET /api/voucher-images` - Danh sách ảnh đã upload
  - `POST /api/voucher-images` - Upload ảnh (base64 hoặc raw)
  - `DELETE /api/voucher-images/:filename` - Xóa 1 ảnh
  - `DELETE /api/voucher-images` - Xóa tất cả ảnh
- **UI**:
  - Nút "Chụp ảnh" - mở camera điện thoại
  - Nút "Thư viện" - chọn ảnh từ gallery
  - Preview ảnh đã upload với nút xóa
  - Hiển thị số lượng ảnh
- **Server**: Ảnh được lưu vào `server/images/` và bot sẽ upload vào MISA

## Server Changes
- `server/index.js`: 
  - Thêm socket events: `pause`, `resume`, `voucherInfo`, `screenshot`
  - Thêm API endpoints cho voucher images
  - Serve static files từ `/images`

## UI Changes (App.jsx)
- Thêm states: `isPaused`, `pauseReason`, `voucherImages`, `uploadingImage`
- Thêm socket listeners: `pause`, `voucherInfo`, `screenshot`
- Thêm hàm: `handleResume()`, `fetchVoucherImages()`, `uploadVoucherImage()`, `deleteVoucherImage()`
- Cập nhật bảng theo dõi với cột "Số phiếu"
- Hiển thị nút "Tiếp tục" khi isPaused=true
- Thêm UI upload ảnh chứng từ với camera/gallery support
