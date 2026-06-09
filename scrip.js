function animateValue(id,start,end,duration){

let obj=document.getElementById(id);

let range=end-start;

let current=start;

let increment=end>start?1:-1;

let stepTime=Math.abs(Math.floor(duration/range));

let timer=setInterval(function(){

current+=increment;

obj.textContent=current;

if(current==end){

clearInterval(timer);

}

},stepTime);

}

animateValue("clients",0,2500,2000);

animateValue("contrats",0,5800,2000);

animateValue("agences",0,25,2000);