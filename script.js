let text=document.getElementById("text")
let letters=document.getElementById("letters");
let words=document.getElementById("words")
function clickBtn(){
    letters.textContent="No. of Letters="+text.value.length;
    words.textContent="No.of words="+(text.value.trim()===""?0:text.value.trim().split(/\s+/).length);
}
function clickReset(){
    text.value="";
    letters.textContent="";
    words.textContent="";
}