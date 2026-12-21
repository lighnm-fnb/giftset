/* ===== 여기만 고치면 됩니다 =====
   BUY_URL      : '전체 구매하기'(화면 아래 고정 버튼 · 카톡 카드) 주소. LIG홈앤밀 세트 목록 주소로 바꿀 예정
   BUY_HANWADAM : '한와담 선물세트 구매하기' 주소
   BUY_WOODAUM  : '우다움 선물세트 구매하기' 주소
   한와담 · 우다움 칸이 비어 있으면 BUY_URL 로 연결됩니다. BUY_URL 까지 비면 '준비 중'으로 잠깁니다. */
var BUY_URL = 'https://smartstore.naver.com/hnmstore/products/10602231796';
var BUY_HANWADAM = '';
var BUY_WOODAUM = '';

/* KAKAO_KEY: 선물세트 전용 카카오 앱의 JavaScript 키. 카톡 카드 맨 아래 이름은 그 앱 이름으로 나옵니다.
   그 앱의 [플랫폼 > Web] 사이트 도메인에 https://lighnm-fnb.github.io 를 꼭 등록해야 카드 버튼이 열립니다.
   비어 있으면 휴대폰 기본 공유(링크 미리보기)로 보냅니다. 아회정 초대장 앱 키는 넣지 마세요. */
var KAKAO_KEY = '4e68182c02e922a918b8aa51a6de209b'; // 카카오 앱 'LIG홈앤밀'(ID 1703151) JavaScript 키 · 도메인 등록됨
