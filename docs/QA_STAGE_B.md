# Stage B 工程驗收紀錄｜2026-12-11

本紀錄以 PASS（已完成指定驗證）、FAIL（測試失敗）、HOLD（未完成／無充分證據）區分。測試為本機 Chrome 自動化，不等同實體平板、手機或新手彩排。教師最終驗收尚未進行；網站發布狀態以 GitHub Pages 為準。

|項目|狀態|實際證據與限制|
|---|---|---|
|A01 參考站|HOLD|已讀 commit fe4f5cb1d3a131124e0fd93cc3febe67b58be29c 與 CC BY-NC-SA 4.0，對照 tests/reference-desktop.png、reference-mobile.png 與新版截圖：共同採米白底、深藍字、青綠點綴、導覽與首頁封面；本站使用自製文字圖解，無複製原站圖片。尚待教師視覺簽核。|
|A02 共同頁序|PASS|verify.py 檢查36個ID；PDF為36頁且逐頁文字比對通過，PNG ZIP有36張，均由 slides.json 生成；tests/pdf-content-results.json。|
|A03 中文及裁切|HOLD|36張 tests/slides/P01–P36.png 已產生，容器溢出檢測為零；尚未逐頁人工簽核文字、PDF實際版面。|
|A04 時程|PASS|verify.py 檢查總和120分鐘；實作25+20、輔導10、休息5分鐘。|
|A05 播放器|PASS|Chrome 已測跳頁、搜尋、縮圖、左右鍵、Home/End、全螢幕及 Esc、30秒播放與停止；tests/continued-results.json、autoplay.cjs。|
|A06 響應式|HOLD|Chrome 320/390/768/1440寬，首頁、驗證頁、獨立簡報無水平溢出；新播放器圖片、縮圖與文字稿已測，tests/unified-player-results.json。尚未實體裝置及完整畫面人工檢視。|
|A07 提示詞|PASS|localhost 真實剪貼簿逐一複製8組，均非空且無 Markdown 標題行；tests/clipboard-workbook-results.json。|
|A08 JSON結構|PASS|錯誤 JSON、空陣列、重複ID、越界標答均拒絕；tests/functional-results.json。|
|A09 錯誤題庫|HOLD|重複題、越界與部分原文／選項疑點可提示；尚需人工完整核對全部五項及修正流程。|
|A10 核可重置|PASS|核可後修改文字轉為 REVIEW；tests/functional-results.json。狀態只在頁面工作階段有效。|
|A11 官方範本|PASS|兩份實檔與來源、日期及 SHA256 保存在 site/downloads/官方範本來源與版本.md；課前需重新核對。|
|A12 Kahoot!匯入|HOLD|已登入實際匯入五題，逐題比對題幹、選項、正解與時間均一致；草稿保留。尚未保存驗收截圖，詳見平台匯入實測紀錄。|
|A13 Wayground匯入|HOLD|已登入實際匯入五題，逐題比對題幹、選項、正解、解析與時間均一致；平台顯示草稿。尚未保存驗收截圖，詳見平台匯入實測紀錄。|
|A14 安全|HOLD|測試惡意HTML未產生元素，公式開頭內容被存成 xlsx 文字；仍需更完整安全測試。|
|A15 學習單|PASS|本機輸入、重載、匯出、清除及匯入往返已測；錯誤備份被拒且原資料不變，列印PDF包含學習單內容而不含其他頁面；tests/continued-results.json、worksheet-print.pdf。|
|A16 形成性檢核|HOLD|12題及答案解析已載入；尚未完成獨立人工答案審核。|
|A17 下載資源|HOLD|36頁 PDF、HTML、36張PNG ZIP、手冊、學習單、提示詞、範本已產生；PDF全頁字型嵌入及逐頁文字比對通過；靜態資源連結及播放器圖片與輸出一致已測；尚未實體手機閱讀測試。|
|A18 新手彩排|HOLD|尚未由新手進行25／20分鐘兩次實作彩排。|
|A19 隱私與發布|HOLD|網路流量與所有功能尚未完整稽核，未取得教師最終核可；網站發布狀態以 GitHub Pages 為準。|
|A20 誠實狀態|HOLD|本紀錄標示可證明與未驗證項目，待全部工作完成及教師審核。|

補充：所有投影片使用HTML文字圖解，並非生成影像。六學科短文及各五題為原創人工草稿，需教師核對。平台實測截圖不存在，因此只提供文字指引。來源與授權請見官方範本紀錄及 SheetJS-LICENSE.txt。

2026-12-11 後續修正：網站播放器改用與下載 PNG 相同的 36 頁圖片，提供真實縮圖與頁面文字稿；命題提示詞會依題數調整；A–F 列印改為僅列印學習單。六學科教材可帶入命題工作站，六組各五題；可列印內容與題數參數測試見 tests。

2026-12-11 生圖版更新：36頁以內建 image_gen 逐頁生成，P01、P07、P16、P21選用修正版；目前為 REVIEW。PDF文字層與頁序可自動核對，並不代表圖片內中文字及教學內容已人工核可；A03 仍為 HOLD。原圖解版PDF、PNG已留存於下載中心 archive。

2026-12-12 修訂：助理逐張目視 36 張生圖，P09、P18 已修訂並更新播放器、獨立 HTML、PNG ZIP 與 PDF；逐頁記錄見「逐頁生圖檢查.md」。教師簽核與實體裝置、完整彩排仍為 HOLD。本次在 Chrome 模擬 1440×900、768×1024、390×844、320×568，檢查畫面分頁與主要互動；不等同實體裝置測試。前文自製圖解是生圖版前的歷史紀錄，現行版本為生圖校對稿。
