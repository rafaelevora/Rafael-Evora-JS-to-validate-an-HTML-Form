import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  document.getElementById("myForm").addEventListener("submit", function (event) {

    event.preventDefault();

    // if input is empty, then error message appears. 

    let input = document.getElementById("nameBox")

    const errorMessage = document.getElementById("error");
    if (input.value == "") {
      errorMessage.innerHTML = "Error: rewrite name";
      input.style.backgroundColor="rgb(255, 146, 146)";
    } else {
      errorMessage.innerHTML = ""
      input.style.backgroundColor="";
    }

    // after sending(clicking), message should be reset
    

    // errorMessage.textContent = "";
    // nameInput.style.backgroundColor = "";




  }
  )

};


