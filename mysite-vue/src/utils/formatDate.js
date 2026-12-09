export default function(timetamp, showTime = false){
    const date = new Date(+timetamp);

    const year = date.getFullYear();

    const month = String(date.getMonth() +1 ).padStart(2, "0");

    // 注意：getDay() 返回的是星期几(0-6)，取“日”必须用 getDate()
    const day = String(date.getDate()).padStart(2, "0");

    if(showTime){
        const hour = date.getHours().toString().padStart(2,"0");
        const minute = date.getMinutes().toString().padStart(2, "0");
        const second = date.getSeconds().toString().padStart(2,"0");

        return `${year}-${month}-${day} ${hour}:${minute}:${second}`
    }
    return `${year}-${month}-${day}`
}