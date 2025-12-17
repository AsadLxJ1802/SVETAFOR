
// Traffic Light document
let elRed = document.querySelector(".sw-red")
let elYellow = document.querySelector(".sw-yellow")
let elGreen = document.querySelector(".sw-green")
// Traffic Light document


// Count document 
let elCountRed = document.querySelector(".count-red")
let elCountGreen = document.querySelector(".count-green")
let elCountYellow = document.querySelector(".count-yellow")
// Count document 



// Loop Part Start
function onOff(off, on) {
  off.classList.remove("opacity-40");
  off.classList.add("opacity-100");

  setTimeout(() => {
    off.classList.remove("opacity-100");
    off.classList.add("opacity-40");
  }, on);
}
// Loop Part End



// Count Part Start
function startCount(el, tim) {
   let count1 = tim / 1000;
    el.textContent = count1
    
    let interval = setInterval(() => {
        count1--;
        el.textContent = count1;
        
        if (count1 === 0) clearInterval(interval);
      }, 1000);
  
}
function startCount2(el, tim) {
    let count2 = tim / 1000;
     el.textContent = count2
     
     let intervall= setInterval(() => {
         count2--;
         el.textContent = count2;
     
         if (count2 === 0) clearInterval(intervall);
       }, 1000);
   
}
function startCount2(el, tim) {
    let count3 = tim / 1000;
     el.textContent = count3
     
     let intervall= setInterval(() => {
         count3--;
         el.textContent = count3;
     
         if (count3 === 0) clearInterval(intervall);
       }, 1000);
   
}
// Count Part end


// Traffic Light Part Start
function traff() {
 setTimeout(() => {
    onOff(elRed, 20000);
    startCount(elCountRed , 20000)
  }, 0);

  setTimeout(() => {
    onOff(elYellow, 2000);
    startCount2(elCountYellow , 2000)
  }, 20000);

  setTimeout(() => {
    onOff(elGreen, 20000);
    startCount2(elCountGreen , 20000)
  }, 22000);

  setTimeout(() => {
    traff();
  }, 42000);
}
traff();
// Traffic Light Part end
