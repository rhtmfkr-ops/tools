/**
 * WorkSmart Lab 공통 쿠팡 파트너스 다이내믹 배너 로더 (안 2: 실용 도구 맞춤 + 게임/운세 관심 기반)
 *
 * [사용 방법] 각 HTML 페이지의 </main> 직전에 아래 2줄을 그대로 추가하세요.
 *   <script src="https://ads-partners.coupang.com/g.js"></script>
 *   <script src="./coupang_banner.js" data-category="default"></script>
 *
 * [주의] async 또는 defer 속성을 붙이지 말고 동기 방식으로 로드해야 합니다.
 */
(function () {
  var TRACKING_CODE = 'AF8928669';

  // 카테고리별 쿠팡 파트너스 다이내믹 배너 ID 설정
  // - 새 카테고리 배너를 발급받으면 null 대신 숫자 ID만 입력하면 해당 카테고리의 모든 페이지에 일괄 반영됩니다.
  // - null로 두면 자동으로 default(고객 관심 기반: 1074115) 배너가 노출됩니다.
  var BANNER_IDS = {
    default: 1074450, // 고객 관심 기반 (메인, 게임 12종, 로또, 사주, 운세)
    work:    1074115,    // 업무·IT (PDF, 증명사진, TCO, Diff, SQL)
    finance: null,    // 금융·계산 (연봉, 퇴직금, 대출, 가계부, 적금·복리·커버드콜, 더치페이)
    life:    null,    // 일상·재미 (오늘 뭐 먹지, 점심 룰렛·사다리, D-day·만 나이)
    study:   null     // 학습·언어 (히라가나·가타카나, 알파벳·파닉스)
  };

  // 광고 차단기 등으로 g.js 로드가 막힌 경우 빈 영역을 그리지 않고 종료
  if (typeof PartnersCoupang === 'undefined' || !PartnersCoupang.G) {
    return;
  }

  var currentScript = document.currentScript;
  var parent = currentScript && currentScript.parentNode;
  if (!parent) {
    return;
  }

  var category = currentScript.getAttribute('data-category') || 'default';
  var bannerId = BANNER_IDS[category] || BANNER_IDS.default;
  if (!bannerId) {
    return;
  }

  var isMobile = window.innerWidth < 720;
  var bannerW = isMobile ? Math.min(340, Math.max(260, window.innerWidth - 48)) : 680;
  var bannerH = isMobile ? 100 : 140;

  // 배너 카드 컨테이너를 DOM으로 직접 생성 (상단 여백 32px + 중앙 정렬 보장)
  var section = document.createElement('section');
  section.setAttribute('aria-label', '추천 상품 배너');
  section.style.marginTop = '32px';
  section.style.marginBottom = '8px';
  section.style.padding = '20px 16px 16px 16px';
  section.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
  section.style.border = '1px solid rgba(226, 232, 240, 0.95)';
  section.style.borderRadius = '16px';
  section.style.textAlign = 'center';
  section.style.overflow = 'hidden';
  section.style.boxShadow = '0 1px 2px rgba(15, 23, 42, 0.04)';

  var inner = document.createElement('div');
  inner.style.display = 'flex';
  inner.style.justifyContent = 'center';
  inner.style.alignItems = 'center';
  inner.style.width = '100%';
  inner.style.overflow = 'hidden';

  var notice = document.createElement('p');
  notice.textContent = '이 배너는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
  notice.style.marginTop = '12px';
  notice.style.marginBottom = '0';
  notice.style.fontSize = '11px';
  notice.style.color = '#94a3b8';

  section.appendChild(inner);
  section.appendChild(notice);
  parent.insertBefore(section, currentScript);

  function isCoupangNode(node) {
    if (!node || node.nodeType !== 1) return false;
    if (node === section || node === currentScript) return false;
    if (node.tagName === 'IFRAME') {
      var src = (node.getAttribute('src') || '').toLowerCase();
      var w = node.getAttribute('width');
      return src.indexOf('coupang') !== -1 || w === String(bannerW);
    }
    if (node.querySelector) {
      var ifr = node.querySelector('iframe');
      if (ifr) {
        var isrc = (ifr.getAttribute('src') || '').toLowerCase();
        if (isrc.indexOf('coupang') !== -1 || ifr.getAttribute('width') === String(bannerW)) {
          return true;
        }
      }
    }
    var idCls = ((node.id || '') + ' ' + (node.className || '')).toLowerCase();
    return idCls.indexOf('coupang') !== -1;
  }

  function centerAndMove(node) {
    if (node.tagName === 'IFRAME') {
      node.style.display = 'block';
      node.style.margin = '0 auto';
      node.style.maxWidth = '100%';
      node.style.border = '0';
    } else if (node.querySelector) {
      node.style.margin = '0 auto';
      var ifr = node.querySelector('iframe');
      if (ifr) {
        ifr.style.display = 'block';
        ifr.style.margin = '0 auto';
        ifr.style.maxWidth = '100%';
        ifr.style.border = '0';
      }
    }
    inner.appendChild(node);
  }

  function collectBannerNodes() {
    var moved = false;
    var children = Array.prototype.slice.call(parent.children);
    for (var i = 0; i < children.length; i++) {
      if (isCoupangNode(children[i])) {
        centerAndMove(children[i]);
        moved = true;
      }
    }
    return moved;
  }

  // 비동기·document.write 삽입 모두 포착해 중앙 래퍼로 이동
  var observer = null;
  if (typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(function () {
      if (collectBannerNodes() && observer) {
        observer.disconnect();
      }
    });
    observer.observe(parent, { childList: true });
    setTimeout(function () {
      if (observer) observer.disconnect();
    }, 5000);
  }

  try {
    new PartnersCoupang.G({
      id: bannerId,
      template: 'carousel',
      trackingCode: TRACKING_CODE,
      width: String(bannerW),
      height: String(bannerH),
      tsource: ''
    });
  } catch (e) {
    section.style.display = 'none';
    if (observer) observer.disconnect();
    return;
  }

  if (collectBannerNodes() && observer) {
    observer.disconnect();
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      if (collectBannerNodes() && observer) {
        observer.disconnect();
      }
    });
  }
})();
