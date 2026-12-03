---
title: 【Gulp】將css樣式加上前綴增加瀏覽器兼容性
date: 2023-08-14
cover: "img-cover-gulp.png"
tags: ["Gulp"]
---
## gulp-postcss
1. 在專案中打開終端機安裝`gulp-postcss`、`autoprefixer`、`cssnano`、`gulp-sass`、`sass`套件(版本@1.62.0)
```bash
$ npm install gulp-postcss autoprefixer cssnano gulp-sass sass@1.62.0
```

-----------------------------------------------
2. 在gulpfile.js新增程式碼
```js
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');

gulp.task('sass', function(){
  return gulp
    .src('src/scss/*.*')
    .pipe(sass()
    .on('error',sass.logError))
    .pipe(
      postcss([ 
        autoprefixer(), //使用autoprefixer套件，將編譯完成的CSS做PostCSS處理，確保你的CSS在不同瀏覽器中正確顯示
        cssnano() //使用cssnano套件，去除不必要的空格、注釋從而壓縮和最小化CSS
      ])
    )
    .pipe(gulp.dest('dist/css'));
});
```

-----------------------------------------------
3. 在終端機執行指令
```bash
$ gulp sass
```

-----------------------------------------------
4. 執行結果會將css樣式加上前綴詞`-webkit-`讓瀏覽器兼容性更好
```markdown
you project
├─── node_modules/        
├─── dist/
│     │
│     └─── css/
│           │
│           └─── all.css    #加上前綴詞的css檔
│   
├─── src/
│     └─── scss/
│           │
│           └─── all.scss   #未加上前綴詞的檔
│     
├─── gulpfile.js          
├─── package-lock.json    
└─── package.json  
```

-----------------------------------------------
5. 回到index.html引入css
```html
<head>
    <link rel="stylesheet" href="css/all.css">
</head>
```

-----------------------------------------------
6. 回到gulpfile.js啟用`cssnano`高級轉換組件
```bash
$ npm install cssnano-preset-advanced
```
```js
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');

gulp.task('sass', function(){
  return gulp
    .src('src/scss/*.*')
    .pipe(sass()
    .on('error',sass.logError))
    .pipe(
      postcss([ 
        autoprefixer(),
        cssnano({
          preset: "advanced" //更改cssnano變成進階模式
        })
      ])
    )
    .pipe(gulp.dest('dist/css'));
});
```

-----------------------------------------------
7. 啟用`postcss-preset-env`套件
```bash
npm install postcss-preset-env
```
```js
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');
const postcssPresetEnv = require('postcss-preset-env');

gulp.task('sass', function(){
  return gulp
    .src('src/scss/*.*')
    .pipe(sass()
    .on('error',sass.logError))
    .pipe(
      postcss(
        [ 
          postcssPresetEnv(), //兼容性自動選擇插件
          autoprefixer(),
          cssnano({
            preset: "advanced"
          })
        ]
      )
    )
    .pipe(gulp.dest('dist/css'));
});
```

-----------------------------------------------
8. 啟用`postcss-flexbugs-fixes`套件
```bash
$ npm install postcss-flexbugs-fixes
```
```js
const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');
const postcssPresetEnv = require('postcss-preset-env');
const postcssFlexbugsFixes = require('postcss-flexbugs-fixes');

gulp.task('sass', function(){
  return gulp
    .src('src/scss/**/*.*')
    .pipe(
      sass().on('error',sass.logError)
    )
    .pipe(
      postcss([ 
        postcssFlexbugsFixes(), //修復Flexbox在不同瀏覽器中的一些兼容性問題
        postcssPresetEnv(), 
        autoprefixer(),
        cssnano({
          preset: "advanced" 
        })
      ])
    )
    .pipe(gulp.dest('dist/css'));
});

gulp.task('default', gulp.series('sass'));
```

-----------------------------------------------
9. 最後，在終端機執行`gulp`即可完成任務
```bash
$ gulp
```