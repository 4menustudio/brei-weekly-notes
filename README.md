# 布蕾嚞周記

清爽版個人網誌，使用 GitHub Pages + Jekyll。文章在 Notion 撰寫，先手動匯出 Markdown，再提交到 GitHub；目前不是 Notion API 自動同步。

## 文章發布流程

1. 在 Notion 的「布蕾嚞周記｜Notion 文章工作區」建立一篇文章頁。
2. 完成標題、日期、分類、摘要和正文。分類請使用：日常隨記、周記、食記、編織、讀書筆記、民防資訊彙整。
3. Notion 頁面右上角選單 → Export → Markdown & CSV，下載 ZIP 並解壓縮。
4. 將文章 `.md` 檔放入 `_posts`，檔名格式 `YYYY-MM-DD-short-title.md`。
5. 在文章最前面加入 Jekyll front matter：

```yaml
---
layout: post
title: "文章標題"
date: 2027-01-04 09:00:00 +0800
category: 日常隨記
excerpt: "文章摘要"
---
```

6. 檢查 Notion 匯出圖片/附件是否一起放進 repository，並修正 Markdown 中圖片連結。
7. 將檔案提交到 GitHub Pages 使用的分支；部署完成後檢查文章、分類、日期、搜尋和手機版。

Notion 草稿不會自行公開；推送到公開 repository 後，文章內容會公開。不要上傳私人附件、密碼、Notion token 或復原碼。圖片若連到 Notion 私人檔案，訪客可能看不到，需確認公開可用的資產路徑。

## 目前狀態

GitHub repository `4menustudio/brei-weekly-notes` 已公開，GitHub Pages 使用 main/(root)。網站自訂網域設定為 `https://bruleeluck3.com`；需在網域註冊商 DNS 設定 apex A records（185.199.108.153、185.199.109.153、185.199.110.153、185.199.111.153），建議另設 `www` CNAME 指向 `4menustudio.github.io`，並在 Pages 設定啟用 Enforce HTTPS。DNS 生效後可用 `https://bruleeluck3.com` 瀏覽。留言尚未啟用；giscus 需要 GitHub Discussions 設定。Notion 測試文是草稿，不會放入公開網站。

更多步驟與注意事項請看更新簡報「布蕾嚞周記｜Notion + GitHub 架站指南」。
