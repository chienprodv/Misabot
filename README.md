# MISA Order Bot (React GUI + Puppeteer connect 9222)

## Mục tiêu
- GUI React (đẹp, dễ nhập) để tạo đơn hàng.
- Import danh sách khách hàng từ XLSX và gợi ý chọn nhanh.
- Tự động thao tác trình duyệt đã mở sẵn Remote Debugging Port `9222` (Chrome/Edge).
- Workflow theo các bước bạn mô tả, có log tiến trình.

> Lưu ý: Đây là skeleton chạy local. Bạn chỉ cần chỉnh lại **selector** (nếu MISA đổi UI) trong mục “Nâng cao / Selectors”.

---

## 1) Yêu cầu môi trường
- Node.js >= 18
- Chrome/Edge mở sẵn với `--remote-debugging-port=9222`

Ví dụ (Windows):
```bat
"C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222 --user-data-dir="C:\chrome_9222_profile"
```

---

## 2) Chạy dự án

### Cài đặt
```bash
npm run install:all
```

### Chạy server + client
Mở 2 terminal:

Terminal A:
```bash
npm -w server run dev
```

Terminal B:
```bash
npm -w client run dev
```

Mở GUI:
- http://localhost:5173

Server:
- http://localhost:8787

---

## 3) Dữ liệu khách hàng (XLSX)
- Import file XLSX (sheet đầu tiên).
- Các cột khuyến nghị: `Mã khách hàng`, `Tên khách hàng`, `Điện thoại` (hoặc tương đương).

---

## 4) Ảnh chứng từ
- Mặc định tool sẽ lấy ảnh từ thư mục:
  - `server/images/`
- Tick checkbox “Upload ảnh chứng từ” để upload.

---

## 5) Selector & Workflow
Selector mặc định đã có cho:
- Mã khách hàng (step 1)
- Nhân viên bán hàng (step 2) (nhập cố định “13”)

Các bước bảng hàng hóa (mã hàng / số lượng / đơn giá / quy cách) đang dùng **heuristic theo tiêu đề cột**.
Nếu bạn cung cấp selector chính xác, chỉ cần paste vào mục “Selectors JSON” trong GUI là chạy chuẩn.

---

## 6) Gỡ lỗi
- Log realtime ngay trong GUI.
- Nếu lỗi, server sẽ chụp screenshot lưu theo runId trong `server/runs/<runId>/`.



---

## 5) Chạy từ xa (điện thoại / máy khác)

Server có thêm API để kích hoạt workflow từ xa:

- **POST** `/api/run`
- Header: `Authorization: Bearer <BOT_TOKEN>`
- Body: `{ payload: { ... } }` hoặc gửi trực tiếp payload.

### Bật token
Windows (PowerShell):
```powershell
setx BOT_TOKEN "your-strong-token"
```

Linux/macOS:
```bash
export BOT_TOKEN="your-strong-token"
```

### Ví dụ gọi (curl)
```bash
curl -X POST http://<IP_HOME>:5175/api/run \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-strong-token" \
  -d '{
    "payload": {
      "customerCode": "KH000006",
      "salesmanCode": "13",
      "rows": [
        {"itemCode":"000004","itemName":"Vỏ Cây PC mini FPT cũ","stock":"", "qty":"1", "unitPrice":"100000", "serialText":""}
      ]
    }
  }'
```

> **Khuyến nghị**: Không mở cổng public trực tiếp. Dùng VPN kiểu Tailscale hoặc Cloudflare Tunnel để truy cập an toàn từ điện thoại.

