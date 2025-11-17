var nameEl=document.getElementById('name');
var heightEl=document.getElementById('height');
var weightEl=document.getElementById('weight');
var calcBtn=document.getElementById('calc');
var saveBtn=document.getElementById('save');
var result=document.getElementById('result');

try{
  var last=localStorage.getItem('mini_fd_last');
  if(last){
    var o=JSON.parse(last);
    nameEl.value=o.name||'';
    heightEl.value=o.height||'';
    weightEl.value=o.weight||'';
  }
}catch(e){}

calcBtn.addEventListener('click',function(){
  var n=nameEl.value.trim();
  var h=parseFloat(heightEl.value);
  var w=parseFloat(weightEl.value);
  if(!h||!w){alert('Enter height and weight');return;}
  var bmi=w/((h/100)*(h/100));
  var bmr=10*w+6.25*h-5*30+5;
  var m=Math.round(bmr*1.2);
  var s='';
  if(bmi>=25)s='To lose weight: ~'+(m-500)+' kcal/day.';
  else if(bmi<18.5)s='To gain weight: ~'+(m+500)+' kcal/day.';
  else s='To maintain weight: ~'+m+' kcal/day.';
  result.style.display='block';
  result.innerHTML='<strong>'+(n||'User')+'</strong><br>BMI: '+bmi.toFixed(2)+'<br>Maintenance: '+m+' kcal/day<br><em>'+s+'</em>';
});

saveBtn.addEventListener('click',function(){
  var obj={name:nameEl.value.trim(),height:heightEl.value,weight:weightEl.value};
  try{
    localStorage.setItem('mini_fd_last',JSON.stringify(obj));
    alert('Saved.');
  }catch(e){alert('Could not save');}
});
