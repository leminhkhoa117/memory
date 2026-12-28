# Dãy số thất lạc

Trò chơi ghép đồ vật và cuốn sổ tương tác, viết bằng React 18 và Vite.
Người chơi đọc từng manh mối, chạm hoặc kéo hai món đồ lên giấy rồi dùng
bàn quay số để mở khóa sổ.

## Chạy trên máy

Dùng Node.js 22.12 trở lên. Cài thư viện và chạy máy chủ phát triển:

```bash
npm ci
npm run dev
```

Mở URL Vite in ra, mặc định là `http://localhost:5173/memory/`.
Khi chạy bản phát triển, có thể thêm `?stage=puzzle` hoặc `?stage=notebook`
để kiểm tra từng phần riêng.

```bash
npm run lint
npm run build
npm run preview
```

## Chỉnh nội dung

- `src/data/keepsakes.js`: các cặp đồ vật, manh mối, vị trí và thứ tự ghép.
- `src/components/puzzle/KeepsakeShape.jsx`: hình SVG cho từng món đồ.
- `src/data/puzzleContent.js`: lời mở đầu, hướng dẫn và nội dung sau khi mở khóa.
- `src/content.js`: lời trong sổ, thư, ảnh, video và nhạc nền.
- `src/data/notebookContent.js`: cách xếp trang cho màn hình rộng và sổ dọc.

Ảnh và video nằm trong `image/`, nhạc nền trong `music/`. Bản phát hành
chứa nội dung và tệp phương tiện được dùng trên trang. Trò chơi chỉ tạo
bất ngờ khi xem, không kiểm soát quyền truy cập các tệp này.

## Lưu cuốn sổ

Chọn **Lưu cả cuốn sổ** ở phía trên cuốn sổ để tải `so-ky-niem.html`.
Mở tệp này bằng trình duyệt để lật trang, phóng to ảnh, xem video, bật nhạc
và đọc thư khi không có mạng. `npm run build` tạo bản độc lập trong
`dist/so-ky-niem.html`, mở thẳng vào sổ.
