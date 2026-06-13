// const button = document.querySelector("button")
// button.addEventListener("click",function()
// {
//     a=false
//     if(a==true)
//     {
//         document.body.style.backgroundColor="white"
//     }
//     else
//     {
//          document.body.style.backgroundColor="black"
        
//          a=false;
         
//     }

// })

let h1=document.querySelector("h1")

let btn=document.querySelector("button")

let toggle=true

btn.addEventListener("click",()=>{
    if(toggle)
    {
        document.body.style.backgroundColor="black";
        // document.body.style.color="white";
        h1.style.color="white";
        toggle=false;
    }
    else{
        document.body.style.backgroundColor="white";
        // document.body.style.color="black";
        h1.style.color="black";
        toggle=true;
    }
    })