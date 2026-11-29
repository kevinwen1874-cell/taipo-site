/* 會員登入彈層：全站「會員登入」入口共用，不跳頁 */
(function(){
  'use strict';
  if(document.getElementById('lgMask')) return;

  var EYE_ON  = '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.8"/></svg>';
  var EYE_OFF = '<svg viewBox="0 0 24 24"><path d="M3.5 3.5l17 17"/><path d="M10.4 6.2A10.6 10.6 0 0112 6c6.4 0 10 6 10 6a17.4 17.4 0 01-3.3 3.7"/><path d="M6.6 8.2A16.8 16.8 0 002 12s3.6 6 10 6a10 10 0 003.3-.6"/><path d="M9.9 9.9a3 3 0 004.2 4.2"/></svg>';

  var mask = document.createElement('div');
  mask.className = 'lgm';
  mask.id = 'lgMask';
  mask.setAttribute('aria-hidden', 'true');
  mask.innerHTML =
    '<div class="lgb" role="dialog" aria-modal="true" aria-labelledby="lgTitle">' +
      '<button type="button" class="lgx" id="lgClose" aria-label="關閉">' +
        '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
      '</button>' +
      '<div class="lghead">' +
        '<img class="lglogo" src="assets/logo_official.png" alt="大埔振興丸">' +
        '<span class="lgt">MEMBER</span>' +
      '</div>' +
      '<h2 id="lgTitle">會員登入</h2>' +
      '<p class="lgp">登入後可查看積分、訂單與會員價。</p>' +
      '<form class="lgf" id="lgForm" novalidate>' +
        '<div class="lgtabs" role="tablist">' +
          '<button type="button" class="on" data-mode="pw" role="tab" aria-selected="true">密碼登入</button>' +
          '<button type="button" data-mode="sms" role="tab" aria-selected="false">驗證碼登入</button>' +
        '</div>' +
        '<div class="lgpane" id="lgPanePw">' +
          '<div class="field">' +
            '<label for="lgAcc">手機號碼 / 電郵</label>' +
            '<input id="lgAcc" name="acc" type="text" autocomplete="username" placeholder="8 位手機號碼或電郵">' +
            '<em class="err"></em>' +
          '</div>' +
          '<div class="field">' +
            '<label for="lgPw">密碼</label>' +
            '<div class="lgpw">' +
              '<input id="lgPw" name="pw" type="password" autocomplete="current-password" placeholder="請輸入密碼">' +
              '<button type="button" class="lgeye" id="lgEye" aria-label="顯示密碼">' + EYE_ON + '</button>' +
            '</div>' +
            '<em class="err"></em>' +
          '</div>' +
        '</div>' +
        '<div class="lgpane" id="lgPaneSms" hidden>' +
          '<div class="field">' +
            '<label for="lgTel">手機號碼</label>' +
            '<input id="lgTel" name="tel" type="tel" inputmode="numeric" maxlength="8" autocomplete="tel" placeholder="8 位香港手機號碼">' +
            '<em class="err"></em>' +
          '</div>' +
          '<div class="field">' +
            '<label for="lgCode">短訊驗證碼</label>' +
            '<div class="vrow">' +
              '<input id="lgCode" name="code" type="text" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="6 位數字">' +
              '<button type="button" class="vbtn" id="lgSendCode">發送驗證碼</button>' +
            '</div>' +
            '<em class="err"></em>' +
          '</div>' +
        '</div>' +
        '<div class="lgrow">' +
          '<label class="lgchk"><input type="checkbox" id="lgRem">記住我</label>' +
          '<a href="#" class="lgforgot" id="lgForgot">忘記密碼？</a>' +
        '</div>' +
        '<button type="submit" class="btn btn-solid lgsend" id="lgSend">登入</button>' +
      '</form>' +
      '<div class="lgfoot">還沒有帳號？<a href="register.html">立即註冊</a></div>' +
    '</div>';
  document.body.appendChild(mask);

  var form   = document.getElementById('lgForm');
  var tabs   = mask.querySelectorAll('.lgtabs button');
  var panePw = document.getElementById('lgPanePw');
  var paneSms= document.getElementById('lgPaneSms');
  var acc    = document.getElementById('lgAcc');
  var pw     = document.getElementById('lgPw');
  var tel    = document.getElementById('lgTel');
  var code   = document.getElementById('lgCode');
  var sendC  = document.getElementById('lgSendCode');
  var forgot = document.getElementById('lgForgot');
  var send   = document.getElementById('lgSend');
  var eye    = document.getElementById('lgEye');
  var mode   = 'pw';
  var last   = null;
  var timer  = null;

  function errOf(el){ return el.closest('.field').querySelector('.err'); }
  function setErr(el, msg){
    errOf(el).textContent = msg || '';
    el.classList.toggle('bad', !!msg);
  }
  function clearErr(pane){
    pane.querySelectorAll('.err').forEach(function(e){ e.textContent = ''; });
    pane.querySelectorAll('input').forEach(function(i){ i.classList.remove('bad'); });
  }

  function setMode(m){
    mode = m;
    tabs.forEach(function(b){
      var on = b.getAttribute('data-mode') === m;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panePw.hidden  = m !== 'pw';
    paneSms.hidden = m !== 'sms';
    forgot.style.visibility = m === 'pw' ? 'visible' : 'hidden';
    clearErr(panePw); clearErr(paneSms);
    setTimeout(function(){
      if(!mask.classList.contains('on')) return;
      (m === 'pw' ? acc : tel).focus();
    }, 20);
  }

  function open(){
    last = document.activeElement;
    mask.classList.add('on');
    mask.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lgopen');
    setTimeout(function(){ (mode === 'pw' ? acc : tel).focus(); }, 60);
  }
  function close(){
    mask.classList.remove('on');
    mask.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lgopen');
    if(timer){ clearInterval(timer); timer = null; }
    if(last && last.focus){ try{ last.focus(); }catch(e){} }
  }

  /* 攔截所有「會員登入」入口 */
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('a') : null;
    if(!a) return;
    var href = a.getAttribute('href') || '';
    var hit = a.classList.contains('btn-member') ||
              href.indexOf('#member') > -1 ||
              (a.textContent || '').replace(/\s/g, '') === '會員登入';
    if(!hit) return;
    e.preventDefault();
    open();
  }, true);

  document.getElementById('lgClose').addEventListener('click', close);
  mask.addEventListener('click', function(e){ if(e.target === mask) close(); });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && mask.classList.contains('on')) close();
  });

  /* 模式切換 */
  tabs.forEach(function(b){
    b.addEventListener('click', function(){ setMode(b.getAttribute('data-mode')); });
  });

  /* 密碼顯隱 */
  eye.addEventListener('click', function(){
    var show = pw.type === 'password';
    pw.type = show ? 'text' : 'password';
    eye.innerHTML = show ? EYE_OFF : EYE_ON;
    eye.setAttribute('aria-label', show ? '隱藏密碼' : '顯示密碼');
  });

  /* 發送驗證碼 */
  sendC.addEventListener('click', function(){
    if(!/^\d{8}$/.test(tel.value.trim())){
      setErr(tel, '請先填寫 8 位手機號碼');
      tel.focus();
      return;
    }
    setErr(tel, '');
    var left = 60;
    sendC.disabled = true;
    sendC.textContent = left + 's 後重發';
    timer = setInterval(function(){
      left--;
      if(left <= 0){
        clearInterval(timer); timer = null;
        sendC.disabled = false;
        sendC.textContent = '發送驗證碼';
      } else {
        sendC.textContent = left + 's 後重發';
      }
    }, 1000);
  });

  document.getElementById('lgForgot').addEventListener('click', function(e){ e.preventDefault(); });

  [acc, pw, tel, code].forEach(function(el){
    el.addEventListener('input', function(){
      if(el.classList.contains('bad')) setErr(el, '');
    });
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var ok = true;

    if(mode === 'pw'){
      var a = acc.value.trim();
      if(!a){ setErr(acc, '請填寫手機號碼或電郵'); ok = false; }
      else if(!/^\d{8}$/.test(a) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a)){
        setErr(acc, '請填寫 8 位手機號碼或有效電郵'); ok = false;
      } else setErr(acc, '');
      if(!pw.value.trim()){ setErr(pw, '請填寫密碼'); ok = false; } else setErr(pw, '');
    } else {
      var t = tel.value.trim();
      if(!/^\d{8}$/.test(t)){ setErr(tel, '請填寫 8 位手機號碼'); ok = false; } else setErr(tel, '');
      if(!/^\d{6}$/.test(code.value.trim())){ setErr(code, '請填寫 6 位驗證碼'); ok = false; } else setErr(code, '');
    }

    if(!ok){
      var first = form.querySelector('input.bad');
      if(first) first.focus();
      return;
    }

    send.disabled = true;
    send.textContent = '登入中…';
    setTimeout(function(){
      send.disabled = false;
      send.textContent = '登入';
      close();
      form.reset();
      pw.type = 'password';
      eye.innerHTML = EYE_ON;
      if(timer){ clearInterval(timer); timer = null; }
      sendC.disabled = false;
      sendC.textContent = '發送驗證碼';
      setMode('pw');
    }, 700);
  });
})();
