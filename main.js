//1. onclick

window.onload = function(){
let btn = document.querySelector('.btn');
btn.style.width= '100px';
btn.style.height= '50px';
btn.style.backgroundColor= 'red';
btn.style.margin= '50px';
btn.style.borderRadius= '50px';
btn.textContent = 'next'
btn.style.fontSize = '30px'
console.log(btn);


let text = document.querySelector('p');

btn.onclick = function(){
   text.style.color = colorRandom()
}


    function colorRandom(){
    let r = Math.floor(Math.random()* 256);
    let g = Math.floor(Math.random()* 256);
    let b = Math.floor(Math.random()* 256);
      return `rgb(${r}, ${g},${b})`;
}

//2. ondblclick

btn.ondblclick = function(){
    text.style.fontSize = '30px'
}


//3. addEventListener і removeEventListener

let btnel = document.getElementById('btn');
btnel.style.width= '100px';
btnel.style.height= '50px';
btnel.style.backgroundColor= 'red';
btnel.style.margin= '50px';
btnel.style.borderRadius= '50px';
btnel.style.fontSize = '30px'
let conteinerEl = document.getElementById('span');
let conteiner = 0;

function cliсk(){
    conteiner++;
    conteinerEl.textContent = conteiner;
if(conteiner > 10 ){
    btnel.removeEventListener('click', cliсk);
} 
}
btnel.addEventListener('click', cliсk)
 
//

let elBtn = document.getElementById('btnEl');
let elSpan = document.getElementById('span_el');

let summaCont = 0;

function clickEl(){
    summaCont++ ;
        elSpan.textContent = summaCont*2;
if(summaCont > 10 ){
    elBtn.removeEventListener('click', clickEl);
} 
}
elBtn.addEventListener('click', clickEl);

//3. addEventListener і removeEventListener

let numberList = document.getElementsByClassName('divList');
for (const item of numberList) {
    item.addEventListener('click', function(){
          this.remove()
    })
}

//5.event.target   



let conteinerBtn = document.querySelector('.blockContainer');
conteinerBtn.addEventListener('click', function(e){
   if(e.target.classList.contains('button_first')){
        alert('button.first');
    }
    else if(e.target.classList.contains('button_second')){
 alert('button.second')
    }else if(e.target.classList.contains('button_third')){
        alert('button.third')

    }
})

}








