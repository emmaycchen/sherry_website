@AGENTS.md

# 專案：Sherry 個人網站
整合三項服務：Food Tour、Day Tour、Healing

## 技術
- Next.js（App Router）、TypeScript、Tailwind CSS 4
- 不使用 any；元件的屬性一律定義型別
- 預設用伺服器元件，需要互動時才加 "use client"

## 元件
- 檔名與元件名用大駝峰：Navbar.tsx、Hero.tsx
- 通用元件放 components/ui/，首頁區塊放 components/home/
- 一個檔案一個元件，重複的樣式抽成元件

## 色彩
- primary：#465C69
- accent：#FC6471（上面的文字用黑色）
- background：#FFFFFF（頁面主背景）
- background-warm：#F3ECE3（區塊交替背景）
- foreground：#000000（文字）
- surface：#E8E8E8（卡片、容器）
- border：#C4A69D（邊框、分隔線）
- overlay：#494949，54% 不透明度（照片上的遮罩）
- overlay-dark：#494949，70% 不透明度（Food Tour Intro 頁、各行程頁和 FAQ 頁的 Hero 遮罩）
- 色票定義在 app/globals.css 的 @theme，元件內不要直接寫色碼

## 字體
- 標題（Hero 主標、Contact 大標、FAQ 頁的「FAQs」）：Playfair Display Regular，手機 40px、桌機 64px
- 區塊標題：Playfair Display Regular，手機 32px、桌機 40px
- Day Tour 頁區塊標題：Playfair Display Regular，手機 24px、桌機 36px
- 副標題：Playfair Medium，手機 18px、桌機 24px
- 內文：Playfair Display Regular，18px
- 按鈕：Open Sans Regular 18px，手機 15px、桌機 18px
- 一律用 next/font 載入

## 版面
- 手機優先，斷點用 Tailwind 預設值
- 圖片用 next/image，並填寫替代文字

## 工作方式
- 依照 Figma 設計稿，不自行新增區塊或文案
- 一次做一個區塊，做完讓我確認再繼續
- Figma 與本檔案的規則衝突時，先問我