(function(){
var forms=document.querySelectorAll('form.reqform');
for(var i=0;i<forms.length;i++){(function(f){
var s=f.querySelector('.status');
f.addEventListener('submit',function(e){
e.preventDefault();
s.textContent='جارٍ الإرسال...';
fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}})
.then(function(r){return r.json()})
.then(function(j){
if(j.success){s.textContent='تم استلام طلبك. سنتواصل معك على الرقم الذي كتبته عند توفر فني في منطقتك.';f.reset();}
else{s.textContent='تعذّر الإرسال، حاول مرة أخرى بعد قليل.';}
})
.catch(function(){s.textContent='تعذّر الإرسال، حاول مرة أخرى بعد قليل.';});
});
})(forms[i]);}
})();
