


// let interval= setInterval(()=>{
//     time+=1;
//     console.log(time);
// } , 5000);


// let timeout= setTimeout(()=>{
//     clearInterval(interval);
//     console.log("stop");
// }, 2000)


var time=0;
let interval= setInterval(()=>{
    time+=1;
    console.log(time);
} , 5000);

let time = setTimeout(()=>{
    clearInterval(interval);
    console.log("stop");
}, 2000)