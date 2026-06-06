let money = 0
const c = document.getElementById("count")
const button = document.getElementById("A")

function Ari() {
money++
const randomcolor = Math.floor(Math.random() * 16777215).toString(16);
button.style.backgroundColor = "#" + randomcolor;

count.textContent = money
}

