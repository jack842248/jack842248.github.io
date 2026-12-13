---
title: React 課程(11)：拆分元件
date: 2026-06-11
tags: ["React"]
cover: "img-cover-react.png"
---
## 天氣預報範例
* 前置：先利用axios取得location資料。
```js
const App = () => {
    return (
        <>
            <h2 className="my-3">三十六小時天氣預報</h2>
            <div className="row row-cols-2 g-4">
                {
                    location.map((city)=>{
                        return (
                            <div className="col" key={city.locationName}>
                                <Card
                                    title={city.locationName}
                                    wx={city.weatherElement[0]}
                                    pop={city.weatherElement[4]}/>  
                            </div>
                        )
                    })
                }
            </div>
        </>
    );
};

const Card = ({title, wx, pop})=> {
    return(
        <div className="card text-center">
            <div className="card-header">
                <h4 className="h4 my-0">
                    {title}
                </h4>
            </div>
            <div className="card-body">
                <div className="row row-cols-3">
                    {
                        wx.time.map((time,index)=>{
                            return(
                                <div className="col" key={index}>
                                    <Time time={time}></Time>
                                    <img src={`./weatherIcon/${time.parameter.parameterName}.svg`} alt={time.parameter.parameterName}/>
                                    <div className="mt-2">{time.parameter.parameterName}</div>
                                    <div className="mt-2">
                                        <i className="bi bi-umbrella-fill"></i>
                                        {pop.time[index].parameter.parameterName}
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

const Time = ({time})=> {
    return(
        <>
            {/* 23日 */}
            <div className="h4 my-2">{ new Date(time.startTime).toLocaleDateString(undefined,{day: 'numeric'}) }</div>

            {/* 上午6:00 */}
            { new Date(time.startTime).toLocaleString(undefined,{hour: 'numeric', minute: 'numeric'}) } <br/> 

             ~ <br/> 

             {/* 下午6:00 */}
            { new Date(time.endTime).toLocaleString(undefined,{hour: 'numeric', minute: 'numeric'}) }
        </>
    )
}
```