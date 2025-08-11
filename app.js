console.log(document)
var count = 0;
var countDiv = document.querySelector('.count');

 function increase() {
    count++;
    countDiv.innerText = count;  
  }

  function decrease() {
    count--;
    countDiv.innerText = count;
  }

  function reset() {
    count = 0;
    countDiv.innerText = count;
  }
