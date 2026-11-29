/* 全站購物車數量角標：讀 localStorage 的 tp_cart */
(function(){
  try{
    var c = JSON.parse(localStorage.getItem('tp_cart') || '{}') || {};
    var n = 0;
    for(var k in c){
      if(!Object.prototype.hasOwnProperty.call(c, k)) continue;
      n += Number(c[k]) || 0;
    }
    var el = document.querySelector('.cart .n');
    if(el) el.textContent = n;
  }catch(e){}
})();
