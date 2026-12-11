# AI 智慧題庫 × Kahoot! × Wayground 教學評量實作工作坊

2026-12-26 10:00–12:00｜主辦：謙懿科技｜講師：陳賢宗（黑熊老師）。本專案為 Stage B 研習工作版；教師最終驗收及正式版簽核仍待完成。

## 本機開啟

在專案根目錄執行：

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory site
```

瀏覽 http://127.0.0.1:8765/ 。完整使用方式見 `使用說明.md`。網站無後端；學習單保存於目前瀏覽器，可匯出 JSON。不要輸入學生個資。

## 檢查與交付範圍

- `python verify.py` 檢查 Stage A 交付包 SHA256、頁數及時程，並不代表網站或平台測試通過。
- `site/` 為網站、36頁圖解簡報、素材、教師資源及官方範本；`content/`、`fixtures/` 為原始交付內容。
- `docs/QA_STAGE_B.md` 與 `docs/平台匯入實測紀錄.md` 區分 PASS、HOLD 及實際平台匯入範圍。
- 投影片為 HTML 圖解而非 AI 生圖；六學科例題為待教師審核的原創草稿。平台單選範例已進行五題草稿匯入，實體裝置、新手彩排與最終驗收仍待完成。
- 官方範本來源與版權標示見 `site/downloads/官方範本來源與版本.md`、`assets-manifest.json`。嵌入字型與教材的散布授權仍需確認。
