/**
 * WorkSmart Lab 공통 쿠팡 파트너스 다이내믹 배너 로더 (안 2: 실용 도구 맞춤 + 게임/운세 관심 기반)
 *
 * [사용 방법] 각 HTML 페이지의 </main> 직전에 아래 2줄을 그대로 추가하세요.
 *   <script src="https://ads-partners.coupang.com/g.js"></script>
 *   <script src="./coupang_banner.js" data-category="default"></script>
 *
 * [주의] 쿠팡 파트너스 g.js는 내부적으로 document.write()를 사용하므로
 *       async 또는 defer 속성을 붙이지 말고 동기 방식으로 로드해야 합니다.
 */
(function () {
  var TRACKING_CODE = 'AF8928669';

  // 카테고리별 쿠팡 파트너스 다이내믹 배너 ID 설정
  // - 새 카테고리 배너를 발급받으면 null 대신 숫자 ID만 입력하면 해당 카테고리의 모든 페이지에 일괄 반영됩니다.
  // - null로 두면 자동으로 default(고객 관심 기반: 1074115) 배너가 노출됩니다.
  var BANNER_IDS = {
    default: 1074115, // 고객 관심 기반 (메인, 게임 12종, 로또, 사주, 운세)
    work:    null,    // 업무·IT (PDF, 증명사진, TCO, Diff, SQL)
    finance: null,    // 금융·계산 (연봉, 퇴직금, 대출, 가계부, 적금·복리·커버드콜, 더치페이)
    life:    null,    // 일상·재미 (오늘 뭐 먹지, 점심 룰렛·사다리, D-day·만 나이)
    study:   null     // 학습·언어 (히라가나·가타카나, 알파벳·파닉스)
  };

  // 광고 차단기 등으로 g.js 로드가 막힌 경우 빈 영역을 그리지 않고 종료
  if (typeof PartnersCoupang === 'undefined' || !PartnersCoupang.G) {
    return;
  }

  var currentScript = document.currentScript;
  var category = (currentScript && currentScript.getAttribute('data-category')) || 'default';
  var bannerId = BANNER_IDS[category] || BANNER_IDS.default;

  if (!bannerId) {
    return;
  }

  var isMobile = window.innerWidth < 720;
  var bannerW = isMobile ? Math.min(340, Math.max(260, window.innerWidth - 48)) : 680;
  var bannerH = isMobile ? 100 : 140;

  try {
    document.write(
      '<section class="mt-6 bg-white/85 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-xs p-4 text-center space-y-2.5 overflow-hidden" aria-label="추천 상품 배너">' +
      '<div style="width:' + bannerW + 'px; max-width:100%; margin:0 auto; overflow:hidden; display:flex; justify-content:center;">'
    );

    new PartnersCoupang.G({
      id: bannerId,
      template: 'carousel',
      trackingCode: TRACKING_CODE,
      width: String(bannerW),
      height: String(bannerH),
      tsource: ''
    });

    document.write(
      '</div>' +
      '<p class="text-[11px] text-slate-400">이 배너는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>' +
      '</section>'
    );
  } catch (e) {
    // 배너 렌더링 오류 시 페이지 기능에 영향을 주지 않도록 무시
  }
})();
