# 建照筆記

[開啟建照送件清單](https://annie86516.github.io/tw-building-permit/) · [法規圖解](https://annie86516.github.io/tw-building-permit/#rules) · [地方來源](https://annie86516.github.io/tw-building-permit/#sources)

臺灣 22 縣市一般新建建造執照的送件前檢核工具。請先選基地所在縣市，再依實際案件加列條件。可分別勾選文件、圖說，展開項目查看說明及法規，並列印完整清單或存成 PDF。

- 收錄 53 個地方政府、建管單位及建築師公會來源。地方資料為部分重點及書表索引，並非各機關完整收件規定。
- 整理 19 個常見法規主題，包含建蔽率與容積率、避難步行距離、住宅採光三個互動圖解。
- 「地方」與「依案」等項目應確認適用性，確認免附才標為不適用。不同檢核點可能對應同一份書圖。頁籤數字為全部項目數，進度分母排除已標記不適用項目。
- 進度僅存於瀏覽器 localStorage，每個縣市一組，沒有跨裝置同步。列印包含兩個頁籤與全部狀態。更換案件前請先留存舊案紀錄，再重設進度與案件條件。

## 資料範圍

整理日期為 2026 年 12 月 27 日。本站不會自動更新。歷年表單及公會協檢文件僅供比對，請查最新公告、核定計畫、法令生效日與補件時點。特殊轄區、農舍、工廠、增改修建、變更設計、雜項或拆除執照，均需另查。圖解限於說明原理，實際案件由建築師與專業技師依權責檢討，並以主管機關認定為準。

主要中央來源為[建築法](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070109)、[總則編](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070114)、[建築設計施工編](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070115)、[建築構造編](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070116)、[建築設備編](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070117)與[國土管理署書表](https://www.nlma.gov.tw/ch/titlelist/adminguidance/14800)。

## 使用與維護

靜態 HTML、CSS 與 JavaScript，無須安裝依賴。下載專案並完整解壓，直接在瀏覽器開啟 `index.html`。部分瀏覽器對本機檔案限制儲存，長期使用請開啟線上版。對外法規和表單連結需要網路。

| 檔案 | 內容 |
| --- | --- |
| `cities.js` | 地方來源、受理單位、注意事項、書表與圖說 |
| `items.js` | 通用檢核項目及八組案件條件 |
| `guide.js` | 法規主題、條次與資源 |
| `diagrams.js`、`art.js` | 互動教材與建築線稿 |
| `app.js` | 清單、搜尋、儲存及列印 |
| `style.css` | 桌面、手機與列印版面 |

GitHub Pages 從 `main` 根目錄發佈。更新資料時保留檢核識別碼。若改動地方書圖陣列順序，請一併遷移勾選資料或更新儲存版本，避免舊進度對應錯項。
