# CHANGELOG v12-v13 - Sync, Edit & Improvements

## v13 - Sửa đơn hàng trên MISA

### Nút Sửa trên MISA (⚙️)
- Hiển thị cho **TẤT CẢ** đơn hàng (không chỉ đơn có URL)
- Nếu không có URL → prompt user nhập URL
- Click sẽ hiện dialog hỏi:
  1. Số lượng mới
  2. Đơn giá mới  
  3. Xác nhận trước khi chạy

### Workflow Edit trên MISA:
```
1. Mở voucherUrl
2. Click "Bỏ ghi" (shortkey-target="UnPost")
3. Xác nhận dialog nếu có
4. Click "Sửa" (shortkey-target="Edit")  
5. Sửa Số lượng và Đơn giá trong bảng
6. Click "Cất" để lưu
7. Return success
```

### Automation.js - Edit Mode hoàn chỉnh:
- Không chạy lại workflow tạo mới
- Chỉ sửa các fields được chỉ định (quantity, unitPrice)
- Click trực tiếp vào cell và nhập giá trị mới
- Return ngay sau khi save, không chụp screenshot

### UI Improvements:
- Icon ⚙️ (Settings) thay vì 🔄 (RefreshCw) cho nút Edit MISA
- Prompt nhập giá trị mới trước khi chạy
- Confirm dialog hiển thị rõ thay đổi
- Update local record ngay khi run (optimistic update)

---

## v12 - Sync & Basic Edit

## 1. Đồng bộ dữ liệu giữa các thiết bị (Cross-device Sync)

### Server-side:
- **Lưu trữ tập trung**: Sales history được lưu vào `server/data/sales-history.json`
- **API mới**:
  - `GET /api/sales-history` - Lấy danh sách bán hàng
  - `POST /api/sales-history` - Thêm records mới
  - `PUT /api/sales-history/:id` - Cập nhật record
  - `DELETE /api/sales-history/:id` - Xóa record
  - `DELETE /api/sales-history` - Xóa tất cả

### Socket Events:
- `salesHistorySync` - Server gửi khi có thay đổi
  - `action: "init"` - Gửi toàn bộ data khi client connect
  - `action: "add"` - Thêm records mới
  - `action: "update"` - Cập nhật record
  - `action: "delete"` - Xóa record
  - `action: "clear"` - Xóa tất cả
- `salesHistoryUpdate` - Client gửi khi thay đổi local

### Client-side:
- Tự động sync khi kết nối server
- Broadcast thay đổi tới các thiết bị khác real-time

## 2. Chỉnh sửa đơn hàng

### Edit local (sửa số liệu theo dõi):
- Click icon ✏️ để sửa số lượng và giá bán
- Tự động tính lại lợi nhuận và %
- Sync thay đổi lên server

### Edit trên MISA (sửa đơn đã ghi sổ):
- Click icon 🔄 để chạy bot sửa trên MISA
- Workflow: Mở URL → Bỏ ghi → Sửa → Cất

### Automation Flow cho Edit Mode:
```
1. Navigate to voucherUrl
2. Click "Bỏ ghi" button (shortkey-target="UnPost")
3. Confirm dialog if appears
4. Click "Sửa" button (shortkey-target="Edit")
5. Update fields as specified
6. Click "Cất" to save
```

## 3. Theo dõi URL sau ghi sổ

### Kiểm tra thành công:
- Sau khi click "Cất", kiểm tra URL có chứa UUID
- URL dạng: `https://actapp.misa.vn/app/popup/SAVoucherDetail/{uuid}`
- Nếu có UUID = ghi sổ thành công

### Lưu trữ:
- URL được lưu vào `voucherUrl` trong sales record
- Hiển thị link 🔗 trong bảng theo dõi
- Click để mở đơn hàng trực tiếp trên MISA

## 4. Screenshots được lưu trên server

### Server-side:
- Screenshots lưu vào `server/screenshots/`
- API mới:
  - `POST /api/screenshots` - Upload screenshot
  - `GET /api/screenshots` - Danh sách screenshots
- Static serve: `/screenshots/:filename`

### Client-side:
- Có thể xem screenshot từ bất kỳ thiết bị nào
- URL được gửi kèm trong socket event

## 5. Fix tính % lợi nhuận

### Trước:
- Nếu giá gốc = 0 → % lợi nhuận = 0.0% (SAI)

### Sau:
- Nếu giá gốc = 0 và giá bán > 0 → % lợi nhuận = 100%
- Logic: Toàn bộ doanh thu là lợi nhuận

```javascript
const profitPercent = importPrice > 0 
  ? ((actualPrice - importPrice) / importPrice * 100) 
  : (actualPrice > 0 ? 100 : 0);
```

## 6. UI Improvements

### Bảng theo dõi:
- Thêm cột "Actions" với các nút:
  - ✏️ Edit - Sửa số liệu local
  - 🔄 Refresh - Chạy bot sửa trên MISA (nếu có URL)
  - 🗑️ Delete - Xóa record
- Link 🔗 để mở đơn trên MISA
- Inline editing cho SL và Giá bán

### Export Excel:
- Thêm cột "Số phiếu" và "URL" vào file export

## Files Changed

### Server:
- `server/index.js` - Thêm Sales History API, Screenshots API, Socket sync
- `server/automation.js` - Thêm edit mode, URL capture, screenshot upload

### Client:
- `src/App.jsx`:
  - Thêm states: editingSaleId, editingSale
  - Thêm socket listeners: salesHistorySync, voucherUrl
  - Thêm functions: startEditSale, saveEditSale, deleteSale, runEditVoucher
  - Update bảng với Actions column và inline editing
  - Fix profit calculation

## Usage

### Đồng bộ:
1. Mở app trên điện thoại - tự động nhận data từ server
2. Chạy bot trên điện thoại - kết quả sync sang máy tính
3. Sửa trên máy tính - thay đổi sync sang điện thoại

### Sửa đơn hàng:
1. Tìm đơn cần sửa trong bảng theo dõi
2. Click ✏️ để sửa số liệu local (chỉ theo dõi)
3. Click 🔄 để chạy bot sửa trên MISA (cập nhật thực tế)

### Xem đơn hàng:
1. Click 🔗 bên cạnh số phiếu
2. Mở tab mới với URL đơn hàng trên MISA
