let img = document.createElement("img")
let div = document.querySelector("div")
let btn = document.querySelector("button")

img.setAttribute("src", "https://images.unsplash.com/photo-1779226347533-a2cab3d7ef9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8 height=250")
div.appendChild(img)

console.log(img);
let toggle=true;
btn.addEventListener("click", function(){
    
    if(toggle)
    {
        img.body.style.color="black";
        toggle=false;
    }
    else{
        img.body.style.backgroundcolor="transparent";
        toggle=true;
    }
} )

btn.addEventListener("click", function(){
    let div= document.querySelector
})