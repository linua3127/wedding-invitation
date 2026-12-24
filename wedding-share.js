/* 청첩장과 홍콩 웨딩 필름 공통 공유 설정
 * 카카오디벨로퍼스의 JavaScript 키만 입력합니다.
 * JavaScript SDK 도메인과 제품 링크 관리의 웹 도메인: https://linua3127.github.io
 */
(() => {
  'use strict';
  const kakaoJavaScriptKey = '';
  const meta = name => document.querySelector('meta[property="og:' + name + '"]').content;
  const card = {title:meta('title'),text:meta('description'),url:meta('url')};
  const movie = card.url.endsWith('/hongkong.html');
  let ready = false;

  function initKakao() {
    try {
      if (!window.Kakao.isInitialized()) window.Kakao.init(kakaoJavaScriptKey);
      ready = !!window.Kakao.Share && window.Kakao.isInitialized();
    } catch (_) {}
  }
  if (kakaoJavaScriptKey && location.protocol === 'https:') {
    if (window.Kakao) initKakao();
    else {
      const sdk = document.createElement('script');
      sdk.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.9/kakao.min.js';
      sdk.integrity = 'sha384-JpLApTkB8lPskhVMhT+m5Ln8aHlnS0bsIexhaak0jOhAkMYedQoVghPfSpjNi9K1';
      sdk.crossOrigin = 'anonymous';
      sdk.onload = initKakao;
      document.head.append(sdk);
    }
  }

  function linkDialog() {
    const sheet = document.createElement('dialog');
    sheet.setAttribute('aria-label','링크 공유');
    sheet.style.cssText = 'position:fixed;inset:0;margin:auto;padding:24px 20px;border:1px solid #8884;width:min(90vw,360px);border-radius:18px;box-sizing:border-box;font:15px/1.5 system-ui,sans-serif;text-align:left;background:' + (movie?'#191919;color:white':'#fffdf8;color:#423932');
    sheet.innerHTML = '<strong style="font-size:19px">링크 공유</strong><p style="margin:12px 0 14px">이 기기에서는 공유창을 열 수 없어요. 링크를 복사해 카카오톡에 붙여 넣어 주세요.</p><input aria-label="공유할 주소" readonly style="font:14px system-ui;width:100%;box-sizing:border-box;border:1px solid #8886;padding:12px;border-radius:9px;background:transparent;color:inherit"><div style="display:flex;gap:10px;margin-top:16px"><button type="button" style="flex:1;min-height:46px;background:#8883;color:inherit;border:0;border-radius:24px">닫기</button><button type="button" style="flex:2;min-height:46px;background:#ffe14b;color:#201807;border:0;border-radius:24px">링크 복사</button></div>';
    const input = sheet.querySelector('input');
    const [dismiss,copy] = sheet.querySelectorAll('button');
    input.value = card.url;
    input.onclick = () => input.select();
    dismiss.onclick = () => sheet.close();
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(card.url);
        copy.textContent = '복사 완료';
      } catch (_) {
        input.focus(); input.select();
        copy.textContent = document.execCommand('copy') ? '복사 완료' : '주소를 길게 눌러 복사';
      }
    };
    sheet.onclose = () => sheet.remove();
    document.body.append(sheet);
    sheet.showModal();
  }

  async function share() {
    if (ready) {
      const link = {webUrl:card.url,mobileWebUrl:card.url};
      try {
        window.Kakao.Share.sendDefault({
          objectType:'feed',
          content:{title:card.title,description:card.text,imageUrl:meta('image'),link},
          buttons:[{title:movie?'웨딩 필름 보기':'청첩장 보기',link}]
        });
        return;
      } catch (_) {}
    }
    if (navigator.share) {
      try { await navigator.share(card); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    linkDialog();
  }
  document.getElementById('shareKakao').addEventListener('click',share);
})();
