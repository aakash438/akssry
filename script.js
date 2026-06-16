```javascript
const stars = document.querySelector(".stars");

for(let i=0;i<50;i++){

let star = document.createElement("div");

star.classList.add("star");

star.innerHTML = "❤️";

star.style.left = Math.random()*100 + "%";

star.style.fontSize = (10 + Math.random()*25) + "px";

star.style.animationDuration = (4 + Math.random()*8) + "s";

stars.appendChild(star);

}
```
