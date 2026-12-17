# 📱 iPhone 15 Plus 安裝「好孕攻略」App 教學

本資料夾內的 `app/` 已為您的 **iPhone 15 Plus** 做好 iOS Safari PWA 最佳化（支援動態島安全邊距、桌面專屬圖示、全螢幕開啟、離線快取、打卡與備註全部存於手機本機）。

## 方法一：最推薦（30 秒免寫程式，免費上架成自己的私密網址）

使用 **Netlify Drop**（免費、支援 HTTPS，iPhone 加入主畫面最穩定且支援離線快取）：
1. 用電腦開啟瀏覽器前往 <https://app.netlify.com/drop>（免費註冊或免註冊體驗）。
2. 直接把這個資料夾裡的 **`app` 資料夾** 拖曳到網頁上的虛線框中。
3. 約 10 秒鐘就會產生一個專屬的 `https://xxxx.netlify.app` 網址。
4. 用 **iPhone 15 Plus 的 Safari** 開啟這個網址：
   - 點螢幕最下方正中央的 **「分享按鈕」（方框＋向上箭頭）**
   - 往下滑點 **「加入主畫面」** → 右上角點 **「新增」**
   - 桌面就會出現「**好孕攻略**」App 圖示，以後沒網路也能隨時打開查門市、看避雷、勾已領取！

> 💡 也可用 **GitHub Pages** 或 **Cloudflare Pages** 免費託管，步驟同樣只要上傳 `app/` 資料夾即可。

## 方法二：先在電腦或同一個家裡 Wi-Fi 搶先試用

在電腦打開 PowerShell，切到 `app` 資料夾執行：
```powershell
python -m http.server 8080
```
- 電腦直接開：`http://localhost:8080`
- 同 Wi-Fi 的 iPhone 打開：`http://<您電腦的區網IP>:8080`（可先測試介面，正式加入主畫面並啟用離線快取仍建議用方法一的 HTTPS 網址）。
