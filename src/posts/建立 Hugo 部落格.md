---
title: 建立 Hugo 部落格
date: 2023-04-02
tags: ["Hugo"]
cover: "img-cover-hugo.png"
---
## 首先需要先安裝Homebrew
1. 按command+空白鍵打開搜尋，輸入terminal打開終端機
![圖片](./images/建立Hugo部落格/建立Hugo部落格-1.png)

-----------------------------------------------
2. 到[Homebrew](https://brew.sh/index_zh-tw)頁面複製指令
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```
![圖片](./images/建立Hugo部落格/建立Hugo部落格-2.png)

-----------------------------------------------
3. 將指令貼到終端機上，按enter
![圖片](./images/建立Hugo部落格/建立Hugo部落格-3.png)

-----------------------------------------------
4. 接著`盲打`mac密碼，按enter
![圖片](./images/建立Hugo部落格/建立Hugo部落格-4.png)

-----------------------------------------------
5. 按enter繼續執行
![圖片](./images/建立Hugo部落格/建立Hugo部落格-5.png)

-----------------------------------------------
6. 出現Installation successful!表示安裝成功
![圖片](./images/建立Hugo部落格/建立Hugo部落格-6.png)
`若要刪除套件在安裝指令後方將install加上un即可`
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/uninstall.sh)"
```

-----------------------------------------------
## 安裝Hugo
1. 到[Hugo](https://gohugo.io/)頁面複製指令($符號不用)
```bash
brew install hugo
```
![圖片](./images/建立Hugo部落格/建立Hugo部落格-7.png)

-----------------------------------------------
2. 將指令貼到終端機上，按enter
![圖片](./images/建立Hugo部落格/建立Hugo部落格-8.png)

-----------------------------------------------
3. 安裝成功
![圖片](./images/建立Hugo部落格/建立Hugo部落格-9.png)

-----------------------------------------------
## 下載主題並運行Hugo
1. 到[Hugo Themes](https://themes.gohugo.io/)挑選自己喜歡的主題(示範Stack)
![圖片](./images/建立Hugo部落格/建立Hugo部落格-10.png)

-----------------------------------------------
2. 點選Download進入下載頁面
![圖片](./images/建立Hugo部落格/建立Hugo部落格-11.png)

-----------------------------------------------
3. 按Code再選Download ZIP下載主題
![圖片](./images/建立Hugo部落格/建立Hugo部落格-12.png)

-----------------------------------------------
4. 下載後將主題壓縮打開
![圖片](./images/建立Hugo部落格/建立Hugo部落格-13.png)

-----------------------------------------------
5. exampleSite資料夾拉出
![圖片](./images/建立Hugo部落格/建立Hugo部落格-14.png)

-----------------------------------------------
6. 並在裡面建立`themes`資料夾
![圖片](./images/建立Hugo部落格/建立Hugo部落格-15.png)

-----------------------------------------------
7. 再把hugo-theme-stack-master放進themes
![圖片](./images/建立Hugo部落格/建立Hugo部落格-16.png)

-----------------------------------------------
8. 把hugo-theme-stack-master的master刪除
![圖片](./images/建立Hugo部落格/建立Hugo部落格-17.png)

-----------------------------------------------
9. 對exampleSite資料夾右鍵選擇終端機
![圖片](./images/建立Hugo部落格/建立Hugo部落格-18.png)

-----------------------------------------------
10. 輸入`hugo server`後按enter執行
![圖片](./images/建立Hugo部落格/建立Hugo部落格-19.png)

-----------------------------------------------
11. 複製http://localhost:52622/貼到瀏覽器上
![圖片](./images/建立Hugo部落格/建立Hugo部落格-20.png)

-----------------------------------------------
12. 按enter後即可看到網站成功運行
![圖片](./images/建立Hugo部落格/建立Hugo部落格-21.png)

-----------------------------------------------
13. 若要關閉可按ctrl+C或直接關閉終端機
![圖片](./images/建立Hugo部落格/建立Hugo部落格-22.png)

-----------------------------------------------
## window運行Hugo方式
1. 先到[gohugoio](https://github.com/gohugoio/hugo/releases)下載最新版本應用程式
2. 下載後解壓縮並開啟，將`hugo.exe`放進exampleSite資料夾裡
3. 接著將該資料夾路徑刪除，並輸入cmd開啟終端機
4. 接著輸入`hugo server`後按enter執行
5. 將運行成功網址，貼到瀏覽器即可看到網站成功運行