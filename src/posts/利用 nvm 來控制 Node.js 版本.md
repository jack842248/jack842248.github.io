---
title: 利用 nvm 來控制 Node.js 版本
date: 2024-04-30
tags: ['Web']
cover: 'img-cover-node.png'
---

## 安裝nvm

```bash
$ curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
```

| 指令                        | 一般                      | 縮寫            |
| --------------------------- | ------------------------- | --------------- |
| 安裝最新穩定版Node.js       | nvm install node          | nvm i node      |
| 安裝指定版本Node.js         | nvm install 18.20.4       | nvm i 18.20.4   |
| 使令指定Node.js版本         | nvm use 18.20.4           |                 |
| 查看已安裝的Node.js清單     | nvm list                  | nvm ls          |
| 列出可安裝的Node.js LTS版本 | nvm ls-remote --lts       |                 |
| 設定Node.js預設使用版本     | nvm alias default 18.20.4 |                 |
| 移除已安裝版本              | nvm uninstall 18.20.4     | nvm uni 18.20.4 |
