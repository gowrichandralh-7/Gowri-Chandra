let a=document.getElementById("java");
a.innerHTML= "welcome to cse";
a.classList.add ("change");
setTimeout(function()
{
    a.innerHTML="rrrrr";
},4000);
a.addEventListener("mouseover", function(){
    a.innerHTML="Event: mouse over";
});
a
a.addEventListener("mousedown", function(){
    a.innerHTML="Event: mouse down";})

