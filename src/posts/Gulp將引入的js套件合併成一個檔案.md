---
title: 【Gulp】將引入的js套件合併成一個檔案
date: 2023-08-16
cover: "img-cover-gulp.png"
tags: ["Gulp"]
---
## gulp-concat
1. 在專案中打開終端機安裝`gulp-concat`、`jquery`、`bootstrap`套件(版本@4.6.2)
```bash
$ npm install gulp-concat jquery bootstrap@4.6.2
```

-----------------------------------------------
2. 在gulpfile.js新增程式碼
```js
const gulp = require('gulp');
const concat = require('gulp-concat');

gulp.task('concat', function(){
  return gulp
    .src([
      'node_modules/jquery/dist/jquery.slim.min.js', //引入jQuery
      'node_modules/bootstrap/dist/js/bootstrap.bundle.min.js', //引入bootstrap
      'src/js/*.js' //引入自定義js
    ])
    .pipe(concat('all.js')) // 合併檔案，名稱為：all.js
    .pipe(gulp.dest('dist/css'));
});
```

-----------------------------------------------
3. 在終端機執行指令
```bash
$ gulp concat
```

-----------------------------------------------
4. 執行結果會在src裡新增一個`all.js`檔
```markdown
you project
├─── node_modules/        
├─── dist/
│     │
│     └─── js/
│           │
│           └─── all.js  #合併的js檔
│  
├─── src/
│     └─── js/
│           │
│           └─── all.js     
│
├─── gulpfile.js          
├─── package-lock.json    
└─── package.json  
```

-----------------------------------------------
5. 回到gulpfile.js添加任務清單
```js
gulp.task('default', gulp.series('concat'));
```

-----------------------------------------------
6. 最後，在終端機執行`gulp`即可完成任務
```bash
$ gulp
```