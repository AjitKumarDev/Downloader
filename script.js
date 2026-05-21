// 3000ms ---> 100%
// setInterval ---> 30ms ---> 1%

let count = 0;
let int = setInterval(() => {
  if (count <= 99) {
    count++;
    document.querySelector("#progressBar").style.width = count + "%";
    document.querySelector("#percentText").textContent = count + "%"

  } else {
    document.querySelector("h2").textContent = "Downloaded";
    clearInterval(int)
  }
  
}, 3000/100);