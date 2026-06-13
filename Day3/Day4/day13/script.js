let button= document.querySelector("button")
let main= document.querySelector("main")

let arr=["charas", "ganja", "afeem", "heroin", "vape"]

let colors=["red", "blue", "green", "yellow", "black"]

let add= addEventListener("click", ()=>{

    let random= Math.random()* arr.length;
    let number= Math.ceil(random)

 const p = document.createElement("p")
 p.textContent = arr[number]
 main.style.color=colors[number]
 main.append(p)


})