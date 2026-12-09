# DEPLOY.md: website V World Group trên VPS

File này không chứa bí mật. Mật khẩu CSDL và `PAYLOAD_SECRET` chỉ nằm trên VPS, trong `/home/vworld/config/app.env` (quyền 600).

## Tổng quan
- VPS: `103.180.134.181`, Ubuntu 24.04 LTS, 1 CPU, RAM 1GB, swap 2GB (`/swapfile`, swappiness 10).
- Địa chỉ hiện tại: **http://103.180.134.181** (chưa có tên miền, chưa có HTTPS).
- Ai có link đều xem được giao diện. Website **chưa cho Google lập chỉ mục**:
  - thẻ meta robots `noindex`;
  - `robots.txt` có `Disallow: /`;
  - Nginx gửi header `X-Robots-Tag: noindex, nofollow`.
- `/admin` và `/api` bị Nginx chặn từ Internet (trả 404). Chỉ vào được qua đường hầm SSH (xem bên dưới).

## Thành phần trên VPS
| Thành phần | Chi tiết |
|---|---|
| Node.js | 24.22.3, bản chính thức từ nodejs.org (đã kiểm SHA256), cài ở `/opt/node`, liên kết vào `/usr/local/bin` |
| PostgreSQL | 16 (gói Ubuntu), chỉ nghe `127.0.0.1:5432`; DB `vworld`, role `vworld` |
| Code | `/home/vworld/app` (clone từ GitHub, nhánh `main`), chạy bằng user `vworld` (không có sudo) |
| Biến môi trường | `/home/vworld/config/app.env`: `DATABASE_URI`, `PAYLOAD_SECRET`, `NODE_ENV`, `SITE_URL`, `SITE_INDEXING`; sau này thêm `GOOGLE_SCRIPT_URL`, `GOOGLE_SCRIPT_SECRET` khi kích hoạt form đăng ký |
| Dịch vụ | systemd `vworld.service`: `next start` tại `127.0.0.1:3000`, `Restart=always`, tự bật khi khởi động máy |
| Nginx | `/etc/nginx/sites-available/vworld`: cổng 80 → 127.0.0.1:3000, gzip, cache `/_next/static`, chặn `/admin` `/api`, upload tối đa 20MB |
| Tường lửa | ufw: chỉ mở 22, 80, 443 |
| fail2ban | jail `sshd`: sai 5 lần trong 10 phút thì chặn 1 giờ |
| Sao lưu | `/usr/local/bin/vworld-backup` chạy 02:30 mỗi ngày (`/etc/cron.d/vworld-backup`), lưu `/var/backups/vworld/*.sql.gz`, giữ 7 bản |
| Cập nhật | `/usr/local/bin/vworld-deploy` |

Đăng nhập root bằng mật khẩu **vẫn bật** theo yêu cầu, được fail2ban bảo vệ.

## Cập nhật website khi có code mới trên GitHub
Đẩy code lên `main`, rồi chạy trên VPS (bằng root):
```bash
vworld-deploy
```
Lệnh này lần lượt chạy `git pull`, `npm ci`, `payload migrate`, `npm run build` (khoảng 5–15 phút trên VPS yếu), khởi động lại dịch vụ, rồi kiểm tra HTTP 200.

## Xem log và trạng thái
```bash
systemctl status vworld nginx postgresql fail2ban
journalctl -u vworld -n 100 --no-pager      # log website
tail -n 50 /var/log/nginx/error.log
fail2ban-client status sshd
ufw status
```

## Vào trang quản trị /admin (qua đường hầm SSH)
Trên máy tính của bạn:
```bash
ssh -L 3001:127.0.0.1:3000 root@103.180.134.181
```
Giữ cửa sổ đó mở, rồi mở http://localhost:3001/admin. Lần đầu vào, trang sẽ yêu cầu tạo tài khoản quản trị: bạn tự đặt email và mật khẩu.

Muốn tạm mở `/admin` ra Internet: xóa khối `location ~ ^/(admin|api)` trong `/etc/nginx/sites-available/vworld`, rồi chạy `nginx -t && systemctl reload nginx`. Chỉ làm vậy khi **đã tạo tài khoản quản trị** và đã có HTTPS. Nếu chưa có tài khoản, ai vào trước sẽ tạo được tài khoản quản trị đầu tiên.

## Gắn tên miền và HTTPS
1. Tại nhà cung cấp tên miền, tạo bản ghi A: `@` (và `www`) trỏ về `103.180.134.181`.
2. Trong `/etc/nginx/sites-available/vworld`, đổi `server_name _;` thành `server_name ten-mien.vn www.ten-mien.vn;`, rồi chạy `nginx -t && systemctl reload nginx`.
3. Bật HTTPS:
   ```bash
   apt-get install -y certbot python3-certbot-nginx
   certbot --nginx -d ten-mien.vn -d www.ten-mien.vn --redirect
   ```
   Certbot tự gia hạn chứng chỉ.
4. Trong `/home/vworld/config/app.env`, đổi `SITE_URL=https://ten-mien.vn`, rồi chạy `vworld-deploy` để build lại.

## Bật hoặc tắt cho Google lập chỉ mục
Nên gắn tên miền và HTTPS trước, rồi mới bật Google. Nếu Google lưu địa chỉ IP, sau này phải chuyển lại.

Để bật:
1. Trong `/home/vworld/config/app.env`, đặt `SITE_INDEXING=on` và `SITE_URL=https://ten-mien.vn`.
2. Trong `/etc/nginx/sites-available/vworld`, xóa **cả hai** dòng `add_header X-Robots-Tag "noindex, nofollow" always;`, rồi chạy `nginx -t && systemctl reload nginx`.
3. Chạy `vworld-deploy`. Biến này được đọc lúc build, nên phải build lại.

Sau khi bật:
- `robots.txt` có `Allow: /`, chặn `/admin` và `/api`, và có dòng `Sitemap: <SITE_URL>/sitemap.xml`.
- Thẻ meta robots chuyển sang `index, follow`.

Để tắt: làm ngược lại (`SITE_INDEXING=off`, thêm lại header, `vworld-deploy`).

Trên máy dev, nếu không đặt `SITE_INDEXING` thì website luôn ở chế độ `noindex`.

## Form đăng ký → Google Sheet
- Form "Đăng ký tham gia" ở `/lien-he` gửi tới `POST /dang-ky/gui`. Máy chủ chuyển dữ liệu sang Google Apps Script, Apps Script ghi vào Google Sheet của công ty. Website không gửi email, không lưu dữ liệu.
- `/dang-ky/gui` nằm ngoài `/api` và `/admin`, nên Nginx không chặn và không cần sửa Nginx. Khối `location /` đã chuyển tiếp `X-Real-IP`, dùng để giới hạn 5 lần/giờ theo IP.
- **Khi cập nhật VPS lần tới:**
  1. Thêm `GOOGLE_SCRIPT_URL=<link /exec chủ dự án gửi>` vào `/home/vworld/config/app.env`. Không ghi link vào Git.
  2. Chạy `vworld-deploy` (hoặc `systemctl restart vworld` nếu code đã mới).
  3. Thử gửi một đăng ký, rồi xóa dòng thử trong Sheet.
- Chưa đặt biến thì form báo "Chức năng gửi đăng ký đang được kích hoạt, vui lòng gọi 0972 669 883".
- Lỗi chỉ ghi mã lỗi vào `journalctl -u vworld`, không ghi dữ liệu người đăng ký. Hướng dẫn Apps Script ở `docs/google-sheet/README.md`.
- Phần "Hợp tác" vẫn mở ứng dụng email (mailto).

## Sao lưu và khôi phục
Sao lưu thủ công:
```bash
sudo -u postgres vworld-backup
```
Khôi phục (sẽ ghi đè dữ liệu hiện tại):
```bash
systemctl stop vworld
gunzip -c /var/backups/vworld/vworld-YYYYMMDD-HHMMSS.sql.gz | sudo -u postgres psql -d vworld
systemctl start vworld
```
Nên tải bản sao lưu về máy khác định kỳ. Bản sao lưu nằm trên cùng VPS sẽ mất nếu VPS hỏng.

## Quyền truy cập của Claude
Máy dev kết nối bằng khóa `vworld-deploy` (ed25519). Để thu hồi quyền này, xóa dòng có chữ `vworld-deploy` trong `/root/.ssh/authorized_keys` trên VPS.

## Lịch sử
- 08/12/2026: cài lần đầu.
  - Đã chạy: cập nhật Ubuntu và khởi động lại, swap, ufw, fail2ban, Node 24.22.3, PostgreSQL 16, Nginx, systemd, sao lưu.
  - Payload dùng migration (`src/migrations`) thay cho chế độ push của môi trường dev.
- 08/12/2026 (đợt 6, chưa deploy): thêm giao diện form đăng ký (chưa gửi) và mục Tin tức (`/tin-tuc`, dữ liệu mẫu).

## Trạng thái index (09/12/2026)
Đã mở index: `SITE_URL=https://vworldgroup.vn`, `SITE_INDEXING=on` trong `/home/vworld/config/app.env`, đã bỏ hai dòng `X-Robots-Tag` trong Nginx. Mục Tin tức vẫn `noindex` (dữ liệu mẫu), bật bằng `NEWS_INDEXING=on` rồi `vworld-deploy`. Sau khi mở: thêm website vào Google Search Console và gửi `https://vworldgroup.vn/sitemap.xml`.
