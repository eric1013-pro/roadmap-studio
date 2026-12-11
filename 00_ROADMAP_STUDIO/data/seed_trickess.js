// TRICKESS 초기 데이터 — 2026-12-10 기준 THRE3RIC GAMES\TRICKESS 문서에서 정리.
// 앱에서 수정한 내용은 브라우저 저장소/JSON 파일에 저장되며 이 파일은 "초기값"으로만 쓰입니다.
window.RS_SEEDS = window.RS_SEEDS || {};
window.RS_SEEDS.trickess = {
  id: 'trickess',
  name: 'TRICKESS',
  kr: '트리케스',
  tagline: '테이블 위 장난감 체스판에서 펼치는 3v3 실시간 택티컬 배틀',
  accent: '#E8B04A',
  accent2: '#5CE1FF',
  icon: '♞',
  root: 'TRICKESS',
  cover: '../TRICKESS/02_References/images/akli_master_style_ref.jpg',
  status: '프리프로덕션 · 코어 5인 3D 제작',

  // ─────────────────────────────── 로드맵 마일스톤
  milestones: [
    {
      id: 'm0', code: 'M0', kind: 'pre', name: '프리프로덕션 · 코어 5인 3D',
      start: '2026-11-20', end: '2027-01-10', status: 'doing', color: '#E8B04A',
      summary: `**목표:** 게임의 심장인 **캐릭터 5인 + 규칙 정본**을 먼저 완성한다. 메타·과금·랭크는 전부 후순위.

- 규칙 정본: CORE_5 v3.1 + RULES_AND_GLOSSARY v1 (7×3 보드 · 10HP 눈금 · 거점 점령 · Bo3)
- 3D 규격: Contract v2.1 (영웅 1.28m · Z=0 · 발판 분리 0.12m · 13클립)
- 결과물: 5인 GLB + fx.json + 공용 발판, FX 뷰어(8765)에서 전원 재생`,
      checklist: [
        { t: '아클리 v4 Tripo + FX 완료', d: true },
        { t: '제트(구 볼트) v4 Tripo + FX 완료', d: true },
        { t: '한스 v4 완성 (청룡 3D VFX · 시그니처 감정표현)', d: true },
        { t: '그래퍼 v4 Tripo A-Pose 2D 정본 → 3D 리메이크', d: false },
        { t: '더키 블래스터 개편 2D 확정 → 3D', d: false },
        { t: '제트 v5 후드 정본으로 Tripo 리메이크', d: false },
        { t: 'MASTER_GDD v1.1 ↔ CORE_5 v3.1 충돌 정리 (문서 7장)', d: false },
      ],
    },
    {
      id: 'm1', code: 'M1', kind: 'pre', name: '전장 보드 & 맵 3종',
      start: '2027-01-04', end: '2027-02-07', status: 'todo', color: '#7ED6A5',
      summary: `**목표:** 7×3(21칸) 보드와 낙사 테마 디오라마 3종, 매직 타일 6종을 3D로 만든다.

- MAP-01 바람의 호수 광장 (물 낙사) → MAP-02 용광로 주철 도크 (용암) → MAP-03 하늘 성좌의 신전 (하늘 추락)
- 맵별 4단계: 01_2D_Concept → 02_Tripo_Props → 03_Blender_Scene → 04_Final_Export
- 검수: 58° 탑다운에서 "저채도 보드 vs 고채도 영웅" 명도 위계`,
      checklist: [
        { t: '보드 그리드 규격 확정 (타일 1.0m · 블록 0.94m · 베벨 0.06m)', d: false },
        { t: 'MAP-01 2D 컨셉 → 3D 보드', d: false },
        { t: 'MAP-02 2D 컨셉 → 3D 보드', d: false },
        { t: 'MAP-03 2D 컨셉 → 3D 보드', d: false },
        { t: '매직 타일 6종 (도약·과충전·치유·증폭·분신 거울·빙결 균열)', d: false },
        { t: '맵별 낙사 연출 (물보라 · 용암 · 구름 추락)', d: false },
      ],
    },
    {
      id: 'm2', code: 'M2', kind: 'proto', name: '버티컬 슬라이스 (코어 전투)',
      start: '2027-01-25', end: '2027-03-14', status: 'todo', color: '#5CE1FF',
      summary: `**목표:** "한 판이 재밌다"를 증명하는 플레이 가능한 빌드 1개.

- 맵 1종 · 영웅 5인 · 로컬 1v1 + AI 봇
- 클릭 무빙(타일 스냅) · 자동 스트라이크 · 트릭(라운드 1회) · 체크메이트(체크 게이지 6)
- 거점 점령(약 12초) · 링아웃 · Bo3 라운드 흐름 · 배치 단계 → 개전 → 전투 → 결과
- **Go/No-Go:** 내부 플레이 10판 중 7판 이상 "다시 하고 싶다"`,
      checklist: [
        { t: '엔진 결정 (웹 Three.js 유지 vs Unity vs Godot) — 결정 로그 참조', d: false },
        { t: '60Hz 결정론적 틱 시뮬레이터 (로직/뷰 분리)', d: false },
        { t: '클릭 무빙 + 예고(텔레그래프) 0.75~1.0초 회피 판정', d: false },
        { t: '넉백·밀치기·그랩 → 링아웃 판정', d: false },
        { t: '거점 점령 게이지 · 경합 · 시간 판정', d: false },
        { t: '체크 게이지 충전 규칙 구현', d: false },
        { t: '간단 AI 봇 (배치 + 타깃 우선순위)', d: false },
        { t: '전투 HUD (팀 바닥 링 · HP 눈금 · 트릭/체크메이트 버튼)', d: false },
      ],
    },
    {
      id: 'm3', code: 'M3', kind: 'alpha', name: '클로즈드 알파 테스트',
      start: '2027-03-15', end: '2027-04-25', status: 'todo', color: '#B48CFF',
      summary: `**목표:** 외부 사람 10~20명이 "조작 통제감"과 "라운드 길이"를 검증한다.

**어떻게 하나**
- 대상: 지인 · 학과 친구 · 디스코드 초대 10~20명 (NDA 없이 비공개 링크)
- 배포: 웹 빌드 비공개 링크 또는 itch.io 비공개 페이지
- 회차: 주 1회 **플레이 세션 60분** × 4주 (매주 빌드 갱신)
- 수집: 플레이 후 5분 설문 + 녹화 1판 + 자동 로그(라운드 시간·승률·스킬 사용률)

**통과 기준 (GDD Phase 1 기준)**
- "3인 동시 무빙에 통제감이 있다" **70% 이상**
- 라운드 평균 교전 **30~45초**
- 특정 영웅 픽률/승률 쏠림 없음 (승률 58% 미만)`,
      checklist: [
        { t: '테스터 모집 공지 & 디스코드 #alpha 채널', d: false },
        { t: '설문 문항 만들기 (프롬프트 라이브러리 "플레이테스트 설문")', d: false },
        { t: '자동 로그 (라운드 시간 · 픽/승률 · 트릭 사용 타이밍)', d: false },
        { t: '알파 1주차 세션', d: false },
        { t: '알파 2주차 세션 + 밸런스 패치', d: false },
        { t: '알파 3주차 세션', d: false },
        { t: '알파 4주차 세션 + Go/No-Go 회의', d: false },
      ],
    },
    {
      id: 'm4', code: 'M4', kind: 'beta', name: '베타 · 온라인 대전',
      start: '2027-04-26', end: '2027-07-04', status: 'todo', color: '#FF8A5C',
      summary: `**목표:** 실제 온라인 1v1과 신규 유저 온보딩을 검증. 테스터 100명+.

**어떻게 하나**
- 오픈 베타 전 **클로즈드 베타**(신청자 50명) → **오픈 플레이테스트**(Steam Playtest 또는 웹 공개)
- 넷코드: 서버 권위 or 롤백 — 100ms 핑에서 무체감 목표
- 튜토리얼/FTUE · 연습 모드(히트박스 H키 토글) · 리플레이
- 6번째 역할군 **인챈터** 첫 영웅 + 추가 영웅 1~2명

**통과 기준**
- D1 재방문 30%+, 평균 세션 3판 이상
- 크래시/디싱크 0.5% 미만
- 2v3 역전율 15~25%`,
      checklist: [
        { t: '온라인 매칭 (친선 코드 방 → 자동 매칭)', d: false },
        { t: '넷코드 (서버 권위 히트 판정)', d: false },
        { t: 'FTUE 튜토리얼 3단계', d: false },
        { t: '연습 모드 · 리플레이', d: false },
        { t: '인챈터 첫 영웅 (버블 인챈터 가칭)', d: false },
        { t: '텔레메트리 대시보드', d: false },
        { t: '클로즈드 베타 → 오픈 플레이테스트', d: false },
      ],
    },
    {
      id: 'm5', code: 'M5', kind: 'launch', name: '게임 공개 & 출시',
      start: '2027-05-17', end: '2027-09-30', status: 'todo', color: '#FF5C8A',
      summary: `**목표:** 출시 전에 **위시리스트와 커뮤니티**를 쌓고 얼리 액세스로 출시.

**공개 순서 (제안)**
1. **티저 공개** — 15초 숏폼: 피규어가 "탁!" 착지 → 링아웃 한 방 (베타 시작 즈음)
2. **스토어 페이지 오픈** — Steam 페이지 + 캡슐 아트 + 스크린샷 5장 + 트레일러 60초 → 위시리스트 수집 시작
3. **데브로그 주 1회** — 영웅 제작 과정 (2D → Tripo → Blender) 타임랩스가 가장 강한 콘텐츠
4. **커뮤니티** — 디스코드 서버 · X/인스타 · 유튜브 숏츠/틱톡
5. **페스티벌** — Steam Next Fest 데모 참가 (날짜는 Steam 공지 확인)
6. **출시** — 얼리 액세스, 출시 트레일러, 보도자료(프레스킷)

**지표 목표:** 출시 전 위시리스트 5,000+ (인디 기준 첫 목표)`,
      checklist: [
        { t: '게임 로고 · 키아트 · 캡슐 이미지', d: false },
        { t: '티저 15초 · 트레일러 60초', d: false },
        { t: '스토어 페이지 오픈', d: false },
        { t: '디스코드 서버 · SNS 계정', d: false },
        { t: '프레스킷 페이지', d: false },
        { t: '페스티벌 데모 빌드', d: false },
        { t: '얼리 액세스 출시', d: false },
      ],
    },
  ],

  // ─────────────────────────────── 기획 바이블
  docs: [
    {
      id: 'concept', group: '게임 구상', icon: '💡', title: '한 줄 정의 & 핵심 재미',
      source: 'TRICKESS/01_Docs_GDD/TRICKESS_RULES_AND_GLOSSARY_v1.md',
      body: `# TRICKESS = TRICK + CHESS

> 테이블 위 장난감 체스판에서 **3명의 토이 영웅**을 실시간으로 움직여, 상대를 **판 밖으로 밀어 떨어뜨리거나(링아웃) 쓰러뜨리고, 중앙 거점을 차지해** 라운드를 따내는 3v3 택티컬 배틀.

## 플레이어의 핵심 재미 4단계
1. **배치** — 체스처럼 수를 읽고 3×3 영토에 피규어를 놓는다
2. **무빙** — 실시간 클릭 무빙으로 적의 예고(텔레그래프)를 피한다
3. **트릭** — 라운드당 단 한 번, 타이밍을 바꾸는 한 수
4. **체크메이트** — 체크 게이지 6을 모아 판을 끝낸다

## 4대 설계 기둥
| 기둥 | 핵심 |
| :--- | :--- |
| 공간적 명료성 | 7×3 보드, 한눈에 읽히는 거점과 낙사 경계 |
| 저마찰 실시간 조작 | 클릭 무빙 + 100% 자동 스트라이크 |
| 단발성 필살 심리전 | 트릭 라운드 1회, 체크메이트 이월 |
| 토이 아트 | Supercell × Ocellus 테이블탑 피규어 감성 |

## 레퍼런스 감각
- **록맨 에그제** 분할 전장 · **LoL** 클릭 무빙 · **발로란트** 라운드 유틸 · **클래시 미니** 장난감 디오라마`,
    },
    {
      id: 'world', group: '세계관', icon: '🌍', title: '세계관 & 톤 (초안)',
      source: 'TRICKESS/01_Docs_GDD/TRICK_CHESS_MASTER_GDD.md §6',
      body: `> ⚑ **세계관 정본 문서가 아직 없습니다.** 아래는 기존 문서에서 모은 재료 + 제안 초안입니다. 자유롭게 고쳐 쓰세요.

## 무대: 햇살 드는 나무 테이블 위의 장난감 세계
- 모든 영웅은 **손에 잡히는 토이 피규어** — 배치 단계에서 발판(받침대) 위에 서 있다가, 개전 "탁!" 소리와 함께 보드에 내려선다.
- 판 밖은 맵마다 다른 "떨어지면 끝"인 공간: **호수 · 용암 · 구름 아래 하늘**.

## 옛 6대 진영 (게임 시너지는 삭제, 출신지·톤으로만 유지)
| 진영 | 톤 · 언어 질감 | 관련 영웅 |
| :--- | :--- | :--- |
| 태양 성채 | 당당한 성기사 · 왕실 공명음 | 아클리 |
| 강철 공방 | 기계 · 장비 · 파열음 | 그래퍼, 제트(구 볼트), 팔칸 |
| 공허 심연 | 변칙 · 차원 · 독 | 더키, 베놈 |
| 비취 유림 | 동양 무협 · 자연 | 한스 |
| 성좌 의회 | 천체 · 신비 | 미라주 |
| 서리 협곡 | 북방 설원 · 묵직함 | 라그나로크 |

## 정해야 할 것
- [ ] 왜 장난감들이 싸우는가 (토너먼트? 놀이방 대회?)
- [ ] 플레이어는 누구인가 (피규어를 움직이는 "플레이어 손"의 정체)
- [ ] 영웅별 한 줄 배경 스토리
- [ ] 맵 3종의 장소 설정`,
    },
    {
      id: 'rules', group: '규칙', icon: '📜', title: '게임 규칙 & 한 판의 흐름',
      source: 'TRICKESS/01_Docs_GDD/TRICKESS_RULES_AND_GLOSSARY_v1.md',
      body: `## 승리 조건
| 단위 | 목표 |
| :--- | :--- |
| **매치** | **3판 2선승** (랭크 결승 등은 Bo5 확장 가능) ⚑ |
| **라운드** | ① 중앙 거점 점령 100% ② 상대 3인 전원 KO/링아웃 ③ 시간 종료 시 점령률 → 남은 HP 합 |

## 한 판의 흐름
\`\`\`
매치 시작 ─ 영웅 3인 선택 (5인 중 3, 무진영 자유 편성)
 └ 라운드 N
    ① 배치 단계 (20~25초)  발판 위 피규어를 집어 내 영토 3×3에 놓는다
    ② 개전 (1.5초)         "탁!" 착지 → 발판은 녹아 사라지고 팀색 바닥 링만 남음
    ③ 전투 단계 (실시간)    클릭 무빙 · 자동 스트라이크 · 트릭 1회 · 체크메이트
    ④ 라운드 종료           점령 100% / 전멸 / 시간 판정 → 승리 포즈
    ⑤ 다음 라운드           HP·트릭 초기화, 체크 게이지는 이월
 └ 2승 선취 → 결과 화면 (발판 위 피규어로 승자 전시)
\`\`\`

## 보드
- **7열 × 3행 = 21칸** — 아군 영토 0~2열, **중앙 거점 3열(세로 3칸)**, 적 영토 4~6열
- 점령: 거점 위에 우리 팀만 있으면 0→100% (약 12초), 양 팀 동시면 **경합**

## 링아웃
- 일반 클릭 이동은 보드 끝에서 **안전 정지**
- 넉백 · 밀치기 · 그랩 · 미끄러짐으로 경계를 넘으면 체력과 무관하게 **즉시 KO**`,
    },
    {
      id: 'skills', group: '규칙', icon: '⚔️', title: '스킬 3단 구조 & 체크 게이지',
      source: 'TRICKESS/01_Docs_GDD/TRICKESS_SKILL_NAMING_v1.md',
      body: `| 슬롯 | 이름 | 쓰는 방법 | 횟수 | 위력 |
| :--- | :--- | :--- | :--- | :--- |
| 일반공격 | **스트라이크** | 자동 — 멈춰 있으면 사거리 안 적 공격, 이동 중 정지 | 무제한 | 역할별 TTK |
| 일회성 | **트릭** | 버튼 1개 (Q/W/E 또는 탭) | **라운드 1회**, 시작 2초 잠금 | 20~30 + 전술 효과 |
| 궁극기 | **체크메이트** | 게이지 6/6 → 황금 버튼 팝업 | 게이지 6, 라운드 이월 | 45~60 + 확정 CC |

## 체크 게이지 충전
- 라운드 시작/종료 **+1** · 스트라이크 누적 또는 트릭 적중 **+1** · 처치/어시스트 **+1** · 과충전 타일 **+1**
- → 보통 **2라운드 후반**에 첫 체크메이트, 3라운드에 결전

## 스킬 설계 규칙 (신규 영웅 공통)
1. 스트라이크 = 역할의 기본 리듬 (TTK 5~9방). 트릭 = 위치·타이밍을 바꾸는 한 수. 체크메이트 = 판을 끝내는 수 (링아웃·확정 CC·대형 방벽 중 하나 이상)
2. 4~5칸 이상 광역 또는 확정 CC는 반드시 **0.75~1.0초 예고**
3. 이름: 스트라이크 = 무기+동작, 트릭 = 짧은 술수, 체크메이트 = 4~6글자 결정타 (한/영 병기)`,
    },
    {
      id: 'roles', group: '전투 · 밸런스', icon: '⚖️', title: '6대 역할군 & 10HP 롱타임 밸런스',
      source: 'TRICKESS/01_Docs_GDD/TRICK_CHESS_CORE_5_DESIGN.md §1',
      body: `**1눈금(Pip) = 10 HP** · 진영 시너지 없음, 역할 상성과 스킬 콤보만으로 자유 편성.

| 역할군 | HP | 이동(칸당) | 사거리 | 스트라이크 | 특징 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| 수호자 | 160 | 0.65초 | 1칸 | 15 (9방) | 방벽 탱커, 투사체·CC·낙사 차단 |
| 컨트롤러 | 150 | 0.60초 | 1~2칸 | 20 (7방) | 그랩·속박·밀치기·둔화 |
| 택티션 | 140 | 0.55초 | 2~3칸 | 20 (7방) | 속임수·퍼즐·카드·트랩 |
| 블래스터 | 130 | 0.60초 | 3~4칸 / 1칸 | 30 (5방) / 난사 | 최고 화력 주포 |
| 어쌔신 | 110 | **0.45초** | 2~3칸 / 1칸 | 12+6 / 25 | 뒷라인 침투 & 거리 변형 |
| 인챈터 | 130 | 0.60초 | 2~3칸 | 18 | 힐·보호막·버프 + 마법 딜 |

- **트릭:** 직접 피해 20~30 (체력의 15~22%) + 전술 유틸
- **체크메이트:** 직접 피해 45~60 (35~45%) + 확정 CC/방벽/낙사 넉백
- → "한 번에 안 죽고, 후속 합과 낙사로 승부를 가르는 롱타임 교전"`,
    },
    {
      id: 'glossary', group: '규칙', icon: '📖', title: '용어집',
      source: 'TRICKESS/01_Docs_GDD/TRICKESS_RULES_AND_GLOSSARY_v1.md §4',
      body: `| 용어 | 뜻 | 영문 |
| :--- | :--- | :--- |
| 매치 | 3판 2선승 한 게임 | Match |
| 라운드 | 배치 → 전투 → 종료 한 사이클 (**"턴"은 쓰지 않음**) | Round |
| 배치 단계 | 영웅을 칸에 놓는 시간 (이때만 발판 보임) | Deploy Phase |
| 보드 / 칸 | 7×3 = 21칸 / 한 칸 1.0m | Board / Tile |
| 영토 | 각 팀 3×3 | Territory |
| 거점 | 중앙 3열 세로 3칸 | Point |
| 링아웃 | 강제 이동으로 판 밖 → 즉시 KO | Ring Out |
| HP 눈금 | 1눈금 = 10 HP | Pip |
| 스트라이크 / 트릭 / 체크메이트 | 일반공격 / 일회성 / 궁극기 | Strike / Trick / Checkmate |
| 체크 게이지 | 체크메이트 충전 6눈금 | Check Gauge |
| 예고 | 발동 전 바닥 경고 장판 0.75~1.0초 | Telegraph |
| 영웅 발판 | 피규어 받침 (배치·로비·결과에만) | Pedestal |
| 매직 타일 | 특수 칸 6종 | Magic Tile |
| 성급 | 강화 단계 ★1~3 | Star |`,
    },
    {
      id: 'maps', group: '맵', icon: '🗺️', title: '맵 & 보드 설계',
      source: 'TRICKESS/03_Maps/README.md · TRICKESS_COLOR_LANGUAGE_v1.md §7',
      body: `## 설계 원칙
1. **보드는 무대, 영웅이 주인공** — 칸 바닥은 저~중채도 · 밝은 명도
2. **거점은 판 한가운데서 가장 눈에 띄게** — 금빛 석재 + 시안 별 상감
3. **링아웃 경계는 한눈에** — 밝은 테두리, 그 밖은 물/용암/하늘
4. **소품은 보드 바깥에만** — 칸 위에는 아무것도 없음
5. **카메라** — FOV 28~34°, 피치 55~60°, 21칸과 낙사 구역이 한 화면에

## 맵 3종
| 맵 | 낙사 | 칸 바닥 | 포인트 |
| :--- | :--- | :--- | :--- |
| MAP-01 바람의 호수 광장 | 물 | 세이지 잔디 #B4D293 / #A2C383 | 풍차 · 나무 부두 |
| MAP-02 용광로 주철 도크 | 용암 (주황-노랑) | 블루그레이 강철 #7C8296 | 황동 톱니 · 증기 |
| MAP-03 하늘 성좌의 신전 | 구름 아래 추락 | 크림-라벤더 대리석 #ECE6F4 | 부유 크리스탈 · 혼천의 |

## 매직 타일 6종 (T1~T6)
도약 패드 · 과충전 · 치유의 샘 · 증폭 룬 · 분신 거울 · 빙결 균열

## 보드 3D 규격
- 타일 피치 1.0m, 블록 0.94m (0.06m 홈 · 0.06m 코너 베벨), 2톤 체커
- 보드 타일 상면 **Z = 0.0**, 외곽 프레임 0.4~0.6m`,
    },
    {
      id: 'uiux', group: 'UI · UX', icon: '🎛️', title: 'UI · UX 설계',
      source: 'TRICKESS/01_Docs_GDD/01_ui_ux_figma.md · RULES_AND_GLOSSARY §5',
      body: `## 전투 중 정보 표시 (발판 없음 규칙)
| 정보 | 표시 |
| :--- | :--- |
| 팀 | 발밑 **팀색 바닥 링** + HP 바 색 (아군 #2496FF / 적 #FF3B4E) |
| 성급 | HP 바 왼쪽 ★ |
| 선택 중 | 바닥 링이 두꺼워지고 흰 테두리 펄스 |
| KO | 링 회색 → 사라짐 |

## 전투 HUD
- 상단: 라운드 승점 깃발 · 라운드 번호 · 페이즈 타이머 · 거점 점령 게이지
- 하단: 영웅 3인 초상(1/2/3) · **트릭 버튼 1개** · 체크 게이지 6/6 시에만 **황금 체크메이트 버튼** (UI 피로 최소화)
- 인월드: HP 블록 분할 바 (1눈금 10HP), 쉴드는 흰-회색 오버레이

## 비주얼 시스템 — 장난감 상자 같은 입체 UI
- 목재 트레이 #9C5E2A → #5E3210, 크림 양피지 카드 #FFF8E6 + 짙은 외곽선
- 슈퍼셀식 6-Layer 베벨 버튼, 8방향 텍스트 아웃라인
- UI 네이비 패널 #1C1930

## 주스(Juice)
- 배치/착지: 스쿼시 앤 스트레치 + "탁!"
- 피격: 50ms 히트스톱 + 미세 흔들림 + 흰색 잔여 데미지 바
- **판정은 0ms** — 연출은 판정을 늦추지 않는다

## 메타 화면 (후순위 · 레거시 명세)
하단 5탭: 상점 · 유닛 · 전투(중앙) · 토이 머신 · 갤러리 — Phase B 백로그`,
    },
    {
      id: 'engine', group: '엔진 · 물리', icon: '⚙️', title: '엔진 · 물리 · 네트워크',
      source: 'TRICKESS/01_Docs_GDD/04_engine_json_schema.md · MASTER_GDD §10',
      body: `## 아키텍처: 로직과 뷰 분리
- **시뮬레이션 레이어:** 60Hz 고정 틱, 결정론적 (같은 입력 = 같은 결과) → 리플레이·넷코드·밸런스 로그가 공짜로 따라옴
- **뷰 레이어:** 피규어 포물선 점프(Hop) 보간, 애니메이션, VFX — 판정에 영향 없음

## 게임 "물리" 규칙 (실물리 엔진 대신 그리드 규칙)
| 항목 | 규칙 |
| :--- | :--- |
| 이동 | 타일 스냅, 칸당 0.45~0.65초 (역할별) |
| 충돌 | 한 칸 한 영웅, 이동 예약 충돌 시 먼저 예약한 쪽 우선 |
| 넉백 | N칸 강제 이동, 벽/적과 부딪히면 스턴(예: 제트 1.0초) |
| 링아웃 | 강제 이동 경로가 경계 밖이면 즉시 KO |
| 투사체 | 칸 단위 판정 + 몸빵(Body-Block) 가능 |
| 예고 | 0.75~1.0초 장판 후 판정 |

> 리지드바디 물리는 **연출용**(떨어지는 피규어, 파편)에만 사용. 판정은 전부 그리드 규칙.

## 엔진 선택 ⚑
| 옵션 | 장점 | 단점 |
| :--- | :--- | :--- |
| 웹 Three.js (현 프로토타입 v1/v2) | 이미 FX 뷰어·fxlib 보유, 즉시 공유 | 모바일 스토어 출시·넷코드 직접 구현 |
| Unity | 모바일/스팀 출시 표준, 에셋 풍부 | 런타임 재작성 |
| Godot | 무료·가벼움, GLB 친화 | 모바일 넷코드 생태계 작음 |

> FX 큐 시트(fx.json)와 anim_events는 **엔진 독립** 형식이라 어느 쪽이든 그대로 이식 가능.

## 성능 예산 (영웅 1명)
- 삼각형 12k~20k · 드로우콜 영웅 2 + 발판 3~4 · 텍스처 1024 × 4장 · 본 18 + Extra 4~6 · 클립 13개
- 출시 전: meshopt/Draco 압축, KTX2, LOD1(6k)

## 네트워크 (베타)
- 서버 권위 히트 판정 또는 경량 롤백, 목표 100ms 핑 무체감`,
    },
    {
      id: 'art', group: '아트', icon: '🎨', title: '아트 디렉션 & 컬러 언어',
      source: 'TRICKESS/01_Docs_GDD/TRICKESS_COLOR_LANGUAGE_v1.md',
      body: `## 스타일
Supercell × Ocellus 테이블탑 **토이 피규어** — 인간형 **2.7~3.0등신**, 단독 **1.28m**, 발판 장착 시 1.40m. 소형(더키) ~1.00m 예외.

## 컬러 5원칙
1. **명도 위계** — 보드(가장 밝고 낮은 채도) < 영웅(가장 높은 채도) < VFX 코어(흰색)
2. **팀색은 예약색** — 아군 #2496FF, 적 #FF3B4E 는 발판·UI 팀 표시에만
3. **영웅 60·30·10** — 주색 / 보조색 / 발광 포인트 (발광 = VFX 색)
4. **VFX는 흰 코어 #FFFBF0 + 영웅색 1개** — 무지개 금지
5. **톤매핑 고정** — PBR Neutral, 노출 1.1, 중립 IBL. ACES 금지

## 공용 스와치
| 용도 | 색 |
| :--- | :--- |
| VFX 코어 | #FFFBF0 |
| 금 | #E8B04A / #A8742E |
| 은 | #C9CED8 / #7F8796 |
| 발판 본체 | #2A2F52 |
| 발판 보석 | #FFC94A |
| UI 네이비 | #1C1930 |
| KO 회색 | #8A8FA3 |`,
    },
    {
      id: 'fx', group: 'FX · 사운드', icon: '✨', title: 'FX · 사운드 구조',
      source: 'TRICKESS/01_Docs_GDD/TRICKESS_FX_SOUND_VOICE_PLAN.md',
      body: `## 구조
\`\`\`
Blender 빌드 → <id>_v4_tripo.glb (13클립 30fps · 눈꺼풀 본 · 스킬 본)
              <id>_anim_events.json
              <id>_fx.json  ──►  fx.html → fxlib.js (VFX 19종) · sfxlib.js (효과음 합성)
\`\`\`
- **모션은 GLB 안에**, **연출(빛·파티클·소리)은 JSON 큐 시트에** — 코드 수정 없이 타이밍 조정
- 큐 시트는 엔진 독립 → Unity/Godot 이식 가능

## 규칙
- 효과음: 지금은 코드 합성 → 나중에 실제 음원으로 **같은 이름 그대로** 교체
- **대사 · TTS · 자막 사용 안 함** (2026-12-07 결정)
- 시그니처 감정표현 템플릿 (EmoteSP_*)
- 뷰어: 03_Characters/_viewer/start_fx_viewer.bat → http://127.0.0.1:8765/_viewer/fx.html`,
    },
    {
      id: 'contract', group: '아트', icon: '📐', title: '3D 규격 Contract v2.1 요약',
      source: 'TRICKESS/00_Prompt_Kit/02_Split_By_Step/03_3D_Blender_Claude/00_3D_CONTRACT_v2.txt',
      body: `| 항목 | 규격 |
| :--- | :--- |
| 영웅 GLB | **발판 없음**, 발바닥 **Z = 0.0**, 단독 높이 **1.28m ± 0.03** |
| 공용 발판 | _shared/pedestal/pedestal_<id>.glb, Socket_Hero Z = 0.12m → 총 1.40m |
| 본 | 18본 + Extra |
| 클립 | 13개 (전투 8 + 감정표현 5), 30fps |
| 전투 8 | Idle · Move_Hop · Attack_Basic · Skill_Trick · Skill_Ult · Hit_React · KO_RingOut · Victory_Pose |
| 감정 5 | Emote_Happy · Taunt · Angry · Panic · Wave |
| 마감 | PART C 마감 규칙 + validate_character.py 통과 필수 |
| 깜빡임 | Blink v2 — 런타임 자연 커브, 표면 맞춤 눈꺼풀 |
| 전투 중 | 발판 없이 보드 위에 직접 선다 |`,
    },
    {
      id: 'backlog', group: '비즈니스', icon: '🗃️', title: '후순위 백로그 (Phase B)',
      source: 'TRICKESS/01_Docs_GDD/ROADMAP_AND_BACKLOG.md',
      body: `> 캐릭터와 맵 3D가 충분히 갖춰진 뒤에 순차 구현합니다.

- [ ] **실시간 랭크전** — 매칭 큐, 트로피/티어, 시즌 리더보드, 드래프트/밴픽
- [ ] **배틀패스** — 4주 시즌 40~60티어, 무료/프리미엄, 일일·주간 퀘스트
- [ ] **전투카드 & 꾸미기** — 배경·프레임, 미니어처 스킨, 아이콘·뱃지, 이모트, 칭호
- [ ] **가챠 & 메타 경제** — 토이 머신, 돼지 저금통, 디오라마 건설, 조각 단일 업그레이드
- [ ] **상점·결제 및 라이브 서비스 백엔드**

## 수익화 철학 (GDD §8)
- 공정 수익화: 전투력은 과금으로 사지 않는다 — 꾸미기·편의 중심`,
    },
    {
      id: 'conflicts', group: '규칙', icon: '🧩', title: '문서 충돌 정리표',
      source: 'TRICKESS/01_Docs_GDD/TRICKESS_RULES_AND_GLOSSARY_v1.md §7',
      body: `| 항목 | MASTER_GDD v1.1 (구) | CORE_5 v3.1 (정본 제안) |
| :--- | :--- | :--- |
| 체력 단위 | 25 HP 눈금 | **10 HP 눈금** |
| 보드 | 6×3 = 18칸 | **7×3 = 21칸 (중앙 거점)** |
| 매치 | Bo5 | **Bo3** ⚑ |
| 기본 모드 | 섬멸 | **거점 점령전** |
| 진영 시너지 | 6진영 | **없음 (역할 상성만)** |
| 특수 칸 | 동적 타일 / 특수 발판 | **매직 타일** |
| 피규어 받침 | 전투 중 장착 | **배치·전투 밖에서만** |
| 역할군 | 5대 | **6대 (인챈터 신설)** |
| 비율 | 3등신 1.80 | **2.7~3.0등신 1.28m (+발판 1.40m)** |`,
    },
  ],

  // ─────────────────────────────── 캐릭터
  heroes: [
    {
      id: 'akli', name: '아클리', en: 'Akli', alias: '구 아클라스', role: '수호자', hp: 160, size: '1.28m',
      color: '#E8B04A', palette: ['#DC9E73', '#AE6D4D', '#2B2348', '#514584', '#F5CFCB', '#FFC94A'],
      img: '../TRICKESS/03_Characters/aklas/01_concept/akli_v3_reference.webp',
      folder: 'TRICKESS/03_Characters/aklas',
      look: '크림 베이지 머리 · 다이아 황금 서클릿과 날개 · 시안 눈 · 로열 네이비 튜닉/망토 · 거대 황금 건틀릿 · 육각 연 방패',
      strike: '황금 건틀릿 강타 — 근접 1칸 15',
      trick: '미니 아이기스 — 전방 1칸 방벽(내구 35, 2.5초) + 밀착 적 20 + 1칸 밀치기',
      ult: '불멸의 성벽 — 전열 3칸 방벽(내구 80, 4초) · 투사체 1회 반사 · 방벽 뒤 아군 CC·그랩·넉백 면역',
      version: 'v4 Tripo + FX',
      stages: { idea: 2, '2d': 2, tripo: 2, rig: 2, blender: 2, motion: 2, fx: 2, qa: 2, ingame: 0 },
      notes: '황금 표준 3인방 기준 영웅. akli_v4_tripo.glb · akli_fx.json · pedestal_akli.glb',
    },
    {
      id: 'hans', name: '한스', en: 'Hans', alias: '구 한성', role: '블래스터', hp: 130, size: '1.28m',
      color: '#2FA877', palette: ['#2FA877', '#E8B04A', '#F3E9D2', '#3DFFB0', '#12A882', '#55E6FF'],
      img: '../TRICKESS/03_Characters/hans/01_concept/hans_v4_2d_final.jpg',
      folder: 'TRICKESS/03_Characters/hans',
      look: '옥빛 대나무 삿갓 · 흑발 청록 눈 · 비취 천 마스크 · 매트 옥색 망토 · 황금·옥룡 장궁',
      strike: '만월 차징 활 — 장거리 3~4칸 30, 0.7초 차징',
      trick: '만발 일제사격 — 전방 모든 적 30',
      ult: '청룡파 — 0.8초 예고, 가로 1행 관통 60',
      version: 'v4 (청룡 3D VFX)',
      stages: { idea: 2, '2d': 1, tripo: 2, rig: 2, blender: 2, motion: 2, fx: 2, qa: 1, ingame: 0 },
      notes: '2D 직립 비율 개선(2.7~3.0등신) 프롬프트 준비됨 — I2I Option A-1 / Tripo A-Pose A-2',
    },
    {
      id: 'z', name: '제트', en: 'Z', alias: '구 볼트', role: '어쌔신', hp: 110, size: '1.28m',
      color: '#7FE3FF', palette: ['#1D2152', '#29357E', '#2540B2', '#D2753F', '#7FE3FF', '#E6F533'],
      img: '../TRICKESS/03_Characters/volt/01_concept/z_v5_2d_final.jpg',
      folder: 'TRICKESS/03_Characters/volt',
      look: '로열 네이비 후드·스카프(브러시드 골드) · 다크 바이저 속 옐로-시안 오드아이 · 쌍수 전격 단검',
      strike: '원거리 스파크 연쇄탄 12+6 / 근접 과전류 쌍검 연격 25',
      trick: '원거리: 제트 침투 점멸(다음 근접 +15) / 근접: 쇼크 펄스(3×3 25 + 0.5초 경직)',
      ult: '메가 제트 브레이커 — 55 + 1~2칸 넉백, 판 밖이면 링아웃, 충돌 시 1초 스턴',
      version: 'v4 완료 · v5 후드 정본 리메이크 예정',
      stages: { idea: 2, '2d': 2, tripo: 1, rig: 2, blender: 2, motion: 2, fx: 2, qa: 2, ingame: 0 },
      notes: '블루가 아군 팀색과 가까움 → 발판 테두리는 오렌지/골드 #E07A2F',
    },
    {
      id: 'grapher', name: '그래퍼', en: 'Grapher', alias: '', role: '컨트롤러', hp: 150, size: '1.28m',
      color: '#C99A4A', palette: ['#5A4A3A', '#C99A4A', '#7C8296', '#3A3F55', '#E8B04A', '#FF8A2A'],
      img: '../TRICKESS/03_Characters/grapher/01_concept/grapher_v4_2d_tripo_final.jpg',
      folder: 'TRICKESS/03_Characters/grapher',
      look: '로드호그 모티브 · 고철 산탄포 · 사슬 갈고리 — v4 2D Tripo A-Pose 정본',
      strike: '고철 산탄포 — 20, 밀착 22',
      trick: '고압 고철 충격파 — 25 + 1칸 밀치기 + 1.5초 둔화',
      ult: '데드락 로드 훅 — 0.75초 예고, 첫 적 견인 45 + 1.0초 속박',
      version: 'v2 Sculpt · v4 Tripo 대기',
      stages: { idea: 2, '2d': 2, tripo: 1, rig: 0, blender: 0, motion: 0, fx: 0, qa: 0, ingame: 0 },
      notes: '팔레트는 임시값 — 텍스처 실측 후 갱신. 궁 45 피해 + 1.0초 속박 확정',
    },
    {
      id: 'ducky', name: '더키', en: 'Ducky', alias: '구 덕키', role: '블래스터', hp: 130, size: '~1.00m (소형)',
      color: '#6B38C9', palette: ['#6B38C9', '#FFC83D', '#5CE1FF', '#FF8AD8', '#FFFFFF', '#2A2F52'],
      img: '../TRICKESS/02_References/images/ducky_base_ref.jpg',
      folder: 'TRICKESS/03_Characters/ducky',
      look: '통통한 보라 오리 · 흰 테 파일럿 고글 · 투명 볼풀공 돔 가방 + 고무오리 · 꽥 블래스터. 스킬 시 Eye_Cute → Eye_Fierce 갭모에',
      strike: '꽥 블래스터 — 볼풀공 근접 난사 + 1.5~1.8초 재장전',
      trick: '(개편 대기 · 기존: 깜짝 오리알 지뢰)',
      ult: '(개편 대기 · 기존: 미끼 오리 대행진)',
      version: '2D/컨셉 리뉴얼',
      stages: { idea: 1, '2d': 1, tripo: 0, rig: 0, blender: 0, motion: 0, fx: 0, qa: 0, ingame: 0 },
      notes: '스킨 1호 예약: 트릭 마술사 더키. 볼풀공(더키) vs 비눗방울(인챈터) 컨셉 분리',
    },
    {
      id: 'bubble', name: '버블 인챈터', en: 'Bubble Enchanter', alias: '가칭 · 예약', role: '인챈터', hp: 130, size: '1.28m',
      color: '#FF8AD8', palette: ['#FF8AD8', '#B48CFF', '#5CE1FF', '#FFFBF0'],
      img: '',
      folder: '',
      look: '마법 · 원소 · 비눗방울 지원가 (마법사 외형에 한정하지 않음)',
      strike: '마법 타격 18 (중거리 2~3칸)',
      trick: '(기획 예약)',
      ult: '(기획 예약)',
      version: '기획 예약',
      stages: { idea: 0, '2d': 0, tripo: 0, rig: 0, blender: 0, motion: 0, fx: 0, qa: 0, ingame: 0 },
      notes: '6번째 역할군 첫 영웅 — 베타(M4) 목표',
    },
  ],

  // ─────────────────────────────── 제작 파이프라인
  pipeline: [
    {
      id: 'p1', step: 1, title: '영웅 기획', tool: 'Gemini · Claude', icon: '🧠',
      body: `역할군 · HP · 3단 스킬 · 실루엣 랜드마크 · 60/30/10 팔레트를 정한다.
- 프롬프트: **새 캐릭터 아이디어 · 스킬 · 10HP 밸런스 기획**
- HERO_ROSTER_AND_KITS.md 5장 "아이디어 인박스" 양식에 저장`,
      checklist: ['역할군 & HP 정하기', '스트라이크/트릭/체크메이트 초안', '30px 탑다운 랜드마크 (모자·무기)', '팔레트 60·30·10 + 발광색 = VFX색', '팀색(#2496FF/#FF3B4E)과 충돌 확인'],
    },
    {
      id: 'p2', step: 2, title: '2D 이미지 뽑기', tool: 'Gemini 앱 · ChatGPT', icon: '🖼️',
      body: `**옵션 1 빠른 직행:** <영웅>_2d_prompt.txt 복붙 → 1:1 최종 1장
**옵션 2 풀코스 ★:** 3시안 A/B/C (16:9) → 고른 시안(또는 조합)으로 확정 2D

- 레퍼런스 첨부: shield_maiden_ocellus_ref.jpg / akli_master_style_ref.jpg (톤 통일)
- Gemini = 질감 좋음 (아클리·한스·제트), ChatGPT = 부품 위치 정확 (그래퍼·더키)
- Tripo용: **A-Pose**, 무기 분리본 + 맨손 본체 2D 따로
- 저장: 03_Characters/<id>/01_concept/01_main_illustration.png`,
      checklist: ['3시안 A/B/C 뽑기', '확정 2D 1장 (1:1)', 'A-Pose 버전', '분리 무기 2D', '맨손 본체 2D', '표정/감정표현 시트', '01_concept 폴더 저장'],
    },
    {
      id: 'p3', step: 3, title: 'Tripo3D 메쉬 생성', tool: 'Tripo3D Pro', icon: '🧊',
      body: `- **Pro 1개월(3,000 크레딧)만 결제 → 즉시 자동갱신 해지**. 2D를 다 모은 날 몰아서 생성
- 반드시 **Private** (상업 소유권 + 학습 제외)
- **Smart Mesh (P 시리즈)** — HD 단독 금지
- 세분화(사용자 지정)로 무기·모자·본체 분리
- 리깅/애니메이션에 크레딧 쓰지 않기 → 메쉬 + PBR 텍스처만
- 저장: models/<id>_tripo_raw.glb`,
      checklist: ['Private 켜기', 'Smart Mesh P 선택', '세분화 문구 입력', 'raw GLB 다운로드'],
    },
    {
      id: 'p4', step: 4, title: '리깅 (AccuRIG)', tool: 'ActorCore AccuRIG (무료)', icon: '🦴',
      body: `- raw GLB 불러오기 → 턱·어깨·팔꿈치·손목·무릎 가이드 맞추기 → **Rig Body**
- 2.5~3.3등신도 어깨/손 비율이 깨끗하게 나옴
- 머리카락·망토 2차 모션용 Extra 본은 Blender에서 추가`,
      checklist: ['가이드 포인트 정렬', 'Rig Body', 'FBX/GLB 내보내기'],
    },
    {
      id: 'p5', step: 5, title: 'Blender 5.3 마감', tool: 'Claude Code + Blender 5.3', icon: '🛠️',
      body: `Claude가 Contract v2.1로 게임용 모델을 만든다.
- 크기 **1.28m**, 발바닥 **Z = 0.0**, 발판 없음
- 12k~20k 삼각형, 1024 텍스처 4장, 18본 + Extra
- PBR Neutral 1.1 + 중립 IBL에서 색 확인
- 무기/팔 관통 방지, Blink v2 눈꺼풀
- 프롬프트: **Tripo3D + AccuRIG → Blender 5.3 마감**`,
      checklist: ['스케일 & 접지', '리토폴/데시메이트 20k 이하', '텍스처 베이크 1024', '눈꺼풀 & Blink v2', 'WeaponSocket 부착', 'PART C 마감 규칙'],
    },
    {
      id: 'p6', step: 6, title: '모션 13클립', tool: 'Claude Code + Blender', icon: '🎬',
      body: `전투 8 + 감정표현 5, 30fps. 스킬 이벤트 프레임은 <id>_anim_events.json.
- 전투: Idle · Move_Hop · Attack_Basic · Skill_Trick · Skill_Ult · Hit_React · KO_RingOut · Victory_Pose
- 감정: Happy · Taunt · Angry · Panic · Wave (+ 시그니처 EmoteSP_*)
- 타이밍 기준표: 모션 타이밍 · 프레임 규격 · 소켓 싱크 (30 fps)`,
      checklist: ['전투 8종', '감정표현 5종', 'anim_events 프레임 기록', '2차 모션 (머리카락·망토)'],
    },
    {
      id: 'p7', step: 7, title: 'FX · SFX', tool: 'fxlib.js · sfxlib.js', icon: '✨',
      body: `- <id>_fx.json 큐 시트에 "몇 프레임에 무엇을" 기록
- 흰 코어 #FFFBF0 + 영웅색 1개, 예고 0.75~1.0초
- 효과음은 코드 합성 → 나중에 같은 이름으로 실제 음원 교체
- 대사/TTS 없음`,
      checklist: ['트릭 FX', '체크메이트 FX (+예고 장판)', '스트라이크 FX', 'SFX 큐', 'ambient 상시 이펙트'],
    },
    {
      id: 'p8', step: 8, title: '검증 & 쇼케이스', tool: 'validate_character.py · FX 뷰어', icon: '✅',
      body: `- validate_character.py 통과
- FX 뷰어 (http://127.0.0.1:8765/_viewer/fx.html): 발판 장착/분리, 성급 1~3, 팀색, 스킬 재생
- 58° 탑다운에서 1초 안에 식별되는지
- 미리보기 이미지는 _previews/<작업명>/
- CHANGELOG_AI.md 기록 + .handoff/to_agy.md`,
      checklist: ['validate 통과', '뷰어 전 클립 재생', '탑다운 가독성', '쇼케이스 리포트', 'CHANGELOG 기록'],
    },
    {
      id: 'p9', step: 9, title: '엔진 통합', tool: '게임 엔진', icon: '🎮',
      body: `- units.json에 스탯 · 스킬 · 사거리 등록 (04_engine_json_schema.md)
- anim_events와 판정 프레임 연결
- LOD1 · 압축(meshopt/KTX2)은 출시 전`,
      checklist: ['units.json 등록', '스킬 판정 연결', '밸런스 로그 확인'],
    },
  ],

  // ─────────────────────────────── 일정
  daily: [
    { id: 'd1', time: '09:30', title: '스탠드업 5분', desc: 'CHANGELOG_AI 맨 위 확인 → 오늘 목표 3개를 칸반 "진행 중"으로', tag: '계획' },
    { id: 'd2', time: '10:00', title: '딥워크 ① 제작', desc: '2D 뽑기 / Tripo / Blender — 하루 한 단계만 끝까지', tag: '제작' },
    { id: 'd3', time: '13:00', title: '점심 & 산책', desc: '화면에서 떨어지기', tag: '휴식' },
    { id: 'd4', time: '14:00', title: '딥워크 ② 기획·코드', desc: '규칙·밸런스·프로토타입·프롬프트 정리', tag: '기획' },
    { id: 'd5', time: '16:30', title: '검수', desc: 'FX 뷰어 재생 · validate · 스크린샷 _previews 저장', tag: '검수' },
    { id: 'd6', time: '17:30', title: '기록', desc: 'CHANGELOG_AI · handoff · 로드맵 체크리스트 갱신', tag: '기록' },
    { id: 'd7', time: '21:00', title: '콘텐츠 1컷 (선택)', desc: '오늘 작업 GIF/숏폼 1개 — 데브로그 재료 쌓기', tag: '홍보' },
  ],
  weekly: [
    { day: '월', focus: '계획 & 기획', items: ['로드맵 리뷰 (이번 주 마일스톤 확인)', '칸반 "이번 주" 5개 고르기', '결정 로그 ⚑ 1개 정리'] },
    { day: '화', focus: '2D 이미지 데이', items: ['3시안 → 확정 2D', '무기 분리본 · 맨손 본체'] },
    { day: '수', focus: '3D 데이', items: ['Tripo 생성 (Private · Smart Mesh)', 'AccuRIG 리깅'] },
    { day: '목', focus: 'Blender 마감 & 모션', items: ['Contract v2.1 마감', '13클립 모션'] },
    { day: '금', focus: 'FX · 검증 · 빌드', items: ['fx.json 큐 시트', 'validate + 뷰어 검수', '주간 빌드/스크린샷'] },
    { day: '토', focus: '플레이테스트 & 데브로그', items: ['프로토타입 플레이 or 테스터 세션', '데브로그 1편 업로드'] },
    { day: '일', focus: '휴식 & 회고', items: ['KPT 회고 (Keep · Problem · Try)', '다음 주 큰 그림'] },
  ],
  tasks: [
    { id: 't1', title: '그래퍼 v4 Tripo 생성 & Blender 마감', status: 'doing', tag: '3D', pri: 'high', hero: 'grapher' },
    { id: 't2', title: '한스 2D 직립 비율 개선 (2.7~3.0등신)', status: 'doing', tag: '2D', pri: 'mid', hero: 'hans' },
    { id: 't3', title: '더키 트릭/체크메이트 블래스터 개편안 확정', status: 'week', tag: '기획', pri: 'high', hero: 'ducky' },
    { id: 't4', title: '제트 v5 후드 정본 Tripo 리메이크', status: 'week', tag: '3D', pri: 'mid', hero: 'z' },
    { id: 't5', title: 'MASTER_GDD ↔ CORE_5 충돌 동기화 (AGY 요청)', status: 'week', tag: '문서', pri: 'mid' },
    { id: 't6', title: 'MAP-01 바람의 호수 2D 컨셉 시트', status: 'backlog', tag: '맵', pri: 'mid' },
    { id: 't7', title: '매직 타일 6종 2D/3D', status: 'backlog', tag: '맵', pri: 'low' },
    { id: 't8', title: '엔진 결정 (웹 vs Unity vs Godot)', status: 'backlog', tag: '엔진', pri: 'high' },
    { id: 't9', title: '세계관 정본 문서 작성', status: 'backlog', tag: '기획', pri: 'mid' },
    { id: 't10', title: '버블 인챈터 기획', status: 'backlog', tag: '기획', pri: 'low', hero: 'bubble' },
    { id: 't11', title: '디스코드 서버 & 데브로그 채널 만들기', status: 'backlog', tag: '홍보', pri: 'low' },
    { id: 't12', title: '아클리 v4 Tripo + FX', status: 'done', tag: '3D', pri: 'high', hero: 'akli' },
    { id: 't13', title: '한스 v4 청룡 3D VFX', status: 'done', tag: 'FX', pri: 'high', hero: 'hans' },
    { id: 't14', title: '6대 역할군 · 인챈터 신설 확정', status: 'done', tag: '기획', pri: 'mid' },
  ],

  // ─────────────────────────────── 결정 로그
  decisions: [
    { id: 'q1', date: '2026-12-07', title: '매치 방식: Bo3(2선승) vs Bo5', status: 'open', body: '정본 제안은 Bo3, 랭크 결승만 Bo5 확장. 사용자 확정 필요 ⚑' },
    { id: 'q2', date: '2026-12-10', title: '본 게임 엔진 선택', status: 'open', body: '웹 Three.js(현 프로토타입) / Unity / Godot — 엔진 · 물리 문서 비교표 참고. M2 시작 전 결정' },
    { id: 'q3', date: '2026-12-10', title: '세계관 정본', status: 'open', body: '장난감들이 왜 싸우는지, 플레이어의 정체 — 세계관 문서 초안에서 시작' },
    { id: 'q4', date: '2026-12-07', title: 'HP 표기 "1칸" → "1눈금(Pip)"', status: 'open', body: '보드 "칸"과 혼동 방지 제안 ⚑' },
    { id: 'q5', date: '2026-12-07', title: '게임명 TRICK CHESS → TRICKESS', status: 'done', body: '의도적 개명' },
    { id: 'q6', date: '2026-12-07', title: '전투 중 영웅 발판 없음', status: 'done', body: '배치 단계·로비·결과에서만 발판, 전투는 팀색 바닥 링' },
    { id: 'q7', date: '2026-12-07', title: '대사 · TTS · 자막 제거', status: 'done', body: '다시 추가하지 않음' },
    { id: 'q8', date: '2026-12-07', title: '진영 시너지 삭제', status: 'done', body: '역할 상성 + 스킬 콤보만' },
    { id: 'q9', date: '2026-12-08', title: '6대 역할군 (인챈터 신설)', status: 'done', body: '수호자 · 컨트롤러 · 택티션 · 블래스터 · 어쌔신 · 인챈터' },
    { id: 'q10', date: '2026-12-08', title: '인간형 비율 2.7~3.0등신 황금 구간', status: 'done', body: '아클리·제트·그래퍼 황금 표준 3인방' },
    { id: 'q11', date: '2026-12-07', title: '영웅 명칭: 볼트 → 제트(Z), 덕키 → 더키', status: 'done', body: '' },
  ],
  ideas: [
    { id: 'i1', text: '더키 스킨 1호 "트릭 마술사 더키" — 실크햇 + 금테 망토', date: '2026-12-08' },
    { id: 'i2', text: '결과 화면에서 승리 피규어가 발판 위에서 회전 전시 + 사진 찍기 버튼', date: '2026-12-10' },
    { id: 'i3', text: '데브로그 시리즈: "2D 한 장이 게임 피규어가 되기까지" 타임랩스', date: '2026-12-10' },
  ],

  // ─────────────────────────────── 내 프롬프트 (키트 프롬프트는 prompts_trickess.js에서 자동)
  prompts: [
    {
      id: 'u_session', title: 'Claude 세션 시작 지시문 (TRICKESS)', category: '작업 지시', tool: 'Claude Code', tags: ['협업', '루틴'], fav: true,
      body: `TRICKESS 작업을 시작해줘. 루트: C:\\Users\\SUNGWOO\\OneDrive\\Desktop\\THRE3RIC GAMES\\TRICKESS
1. 01_Docs_GDD/CHANGELOG_AI.md를 맨 위부터 마지막 [Claude] 기록까지 읽고, 그 위에 [AGY] 기록이 있으면 변경 파일과 .handoff/to_claude.md를 확인해.
2. 오늘 할 일: {{오늘_할_일}}
3. Contract v2.1 규격을 지키고, 미리보기는 _previews/{{작업명}}/에 저장해.
4. 끝나면 CHANGELOG_AI.md 맨 위에 기록하고 AGY 메모는 .handoff/to_agy.md에 남겨줘.`,
    },
    {
      id: 'u_newhero', title: '새 영웅 기획 (빈칸 채우기)', category: '캐릭터 기획', tool: 'Gemini · Claude', tags: ['기획', '영웅'], fav: true,
      body: `TRICKESS 신규 영웅을 기획해줘.
- 이름(가칭): {{영웅명}}
- 역할군: {{역할군}} (수호자/컨트롤러/택티션/블래스터/어쌔신/인챈터)
- 핵심 컨셉 한 줄: {{컨셉}}

규칙: 10HP 눈금, 역할군 기본 HP와 TTK 표를 따를 것. 스트라이크(무기+동작) · 트릭(라운드 1회, 20~30 + 전술효과) · 체크메이트(4~6글자, 45~60 + 링아웃/확정CC/대형방벽 중 하나, 0.75~1.0초 예고).
출력: ① 외형(30px 탑다운 랜드마크 포함) ② 팔레트 60·30·10(발광=VFX색, 팀색 #2496FF/#FF3B4E 회피) ③ 3단 스킬 표 ④ 기존 5인과의 상성 ⑤ 2D 프롬프트 초안.`,
    },
    {
      id: 'u_survey', title: '플레이테스트 설문 만들기', category: '테스트', tool: 'Any', tags: ['알파', '베타'], fav: false,
      body: `TRICKESS {{테스트_단계}} 플레이테스트용 5분 설문을 만들어줘.
반드시 측정할 것: ① "3인 동시 무빙에 통제감이 있다" (5점 척도) ② 라운드 길이 체감 ③ 가장 재밌던/답답했던 순간 ④ 영웅별 강함 체감 ⑤ 다시 하고 싶은지 (NPS).
이번 빌드 변경점: {{변경점}}
Google Forms에 옮기기 쉬운 형식으로.`,
    },
    {
      id: 'u_devlog', title: '주간 데브로그 초안', category: '홍보', tool: 'Any', tags: ['데브로그', 'SNS'], fav: false,
      body: `인디 게임 TRICKESS(테이블 위 장난감 피규어 3v3 실시간 택티컬 배틀) 주간 데브로그를 써줘.
이번 주 한 일: {{이번주_한_일}}
보여줄 이미지/GIF: {{첨부}}
톤: 친근하고 짧게, 제작 과정(2D → Tripo → Blender) 비하인드 강조. 버전: ① 블로그 400자 ② X 280자 ③ 숏폼 자막 3줄.`,
    },
    {
      id: 'u_patch', title: '밸런스 패치 노트 작성', category: '테스트', tool: 'Any', tags: ['밸런스'], fav: false,
      body: `아래 플레이테스트 데이터로 TRICKESS 밸런스 패치 제안을 해줘.
데이터: {{픽률_승률_라운드시간}}
기준: 라운드 30~45초, 단일 조합 승률 58% 미만, 2v3 역전율 15~25%. 10HP 단위로만 조정하고, 수치 변경 이유를 1줄씩.`,
    },
  ],
};
