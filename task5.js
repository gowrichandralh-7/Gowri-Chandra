let a=document.getElementById("heading");
a.innerHTML="jimmy";
a.classList.add ("change");
a.addEventListener("mouseover", function(){
    a.innerHTML="Event: jimmy";
});
a.addEventListener("mousedown", function(){
    a.innerHTML="Event: dog";})