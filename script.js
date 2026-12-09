
//selecting popup (books), overlay, button


var popup = document.querySelector(".overlay");
var mbook = document.querySelector(".books");
var buttons = document.querySelector("#btn");

buttons.addEventListener("click", function(){
    popup.style.display ="block";
    mbook.style.display ="block";
})

// select cancel buttom

var cancelbtn = document.querySelector("#minus");

cancelbtn.addEventListener("click", function(event){
    event.preventDefault();
    popup.style.display ="none";
    mbook.style.display ="none";
})

//select main content, add btn, title, author, description

var mains = document.querySelector(".main_content");
var addbtn = document.querySelector("#plus");
var titles = document.querySelector("#title");
var authors = document.querySelector("#author");
var descs = document.querySelector("#desc");

addbtn.addEventListener("click", function(event){
    event.preventDefault();
    var div = document.createElement("div");
    div.setAttribute("class", "container");
    div.innerHTML=` <h4>${titles.value}</h4>
        <h6>${authors.value}</h6>
        <p>${descs.value}</p>
        <button onclick="del(event)" class="can_btn" >Cancel</button>`
    mains.append(div);
    popup.style.display ="none";
    mbook.style.display ="none";
})


function del(event){
    event.target.parentElement.remove();
}