// TRICKESS 추가 데이터 패치 — D2 확정 · 작업 방식 v1 · 영웅 점검 (2026-12-12, Claude)
// 정본: TRICKESS/01_Docs_GDD/THRE3RIC_WORKFLOW_v1.md, TRICKESS/06_Showcase_Reports/HERO_AUDIT_2026-12-12.md
// 한 번만 합침. 'update'는 이미 있는 항목의 필드만 바꿈(결정 확정 표시), 체크 상태는 건드리지 않음.
window.RS_SEED_PATCHES = window.RS_SEED_PATCHES || {};
(window.RS_SEED_PATCHES.trickess ||= []).push({
  id: 'plan_v2b_2026-12-12',
  source: 'TRICKESS/01_Docs_GDD/THRE3RIC_WORKFLOW_v1.md',

  update: {
    decisions: {
      q_d2: { status: 'done', body: '사용자 확정 2026-12-12. 1영웅 = 1칸, 이동 50 % 지나면 새 칸(이전 칸 비움, 거점도 새 칸 기준), 투사체 칸 단위, 피하기는 상태로만. 그레이박스 RULES.moveSwitch = 0.5 반영(AI 200판 전/후 ±3 %p). 정본 RULES 5.1, MASTER_GDD 130u 판정 폐기 표시.' },
    },
  },

  msAppend: {
    m0: {
      checklist: [
        '그래퍼 신발 밑 얇은 판 제거 + 공용 발밑 판 검사(sole_check) 추가 (점검 A1)',
        '팀색 부위 통일 결정(아클리 방패 면) (점검 A3 ⚑)',
        '고정 리뷰 샷: lineup_check.py 라인업·게임 시점·실루엣 (새 영웅 표준)',
      ],
    },
  },

  docs: [],

  decisions: [
    { id: 'q_w1', date: '2026-12-12', title: '작업 방식 = 블리자드·슈퍼셀식 8단계 (아이디어 → 한 장 기획 → 그레이박스 → 게이트 → 2D → 3D → 연출 → 리뷰)', status: 'done', body: '사용자 동의 2026-12-12. 아트는 게이트 통과한 것에만, 결정은 사용자, 모든 작업은 증거(캡처·수치)로 끝. 정본 THRE3RIC_WORKFLOW_v1.md' },
    { id: 'q_w2', date: '2026-12-12', title: '버전 관리 도입 (git + LFS) 여부·위치', status: 'open', body: '지금은 OneDrive 동기화뿐 → 되돌리기·비교·AGY 동시 작업 충돌 관리 불가. 추천: 로컬 git + GLB/PNG/blend는 LFS. OneDrive 안 .git 동기화 충돌 위험 → 위치 함께 결정. 원격(GitHub 비공개)은 별도 결정. ⚑ WORKFLOW 6절 W1' },
    { id: 'q_a3', date: '2026-12-12', title: '영웅 몸 팀색 부위: 통일 (아클리 방패 면만 있음)', status: 'open', body: '추천: 규칙대로 팀 = 바닥 링 + HP 바만, 아클리 방패 면을 고정색으로. 반대안: 모든 영웅에 작은 팀색 부위 1곳. ⚑ HERO_AUDIT A3' },
  ],

  tasks: [
    { id: 't_v2_9', title: '그래퍼 신발 밑 얇은 판 제거 + sole_check 공용 검사', status: 'week', tag: '버그', pri: 'high' },
    { id: 't_v2_10', title: '더키 23.8k → 22k 이하 (D7 재빌드 때 같이)', status: 'backlog', tag: '버그', pri: 'mid' },
    { id: 't_v2_11', title: '주간 플레이테스트 메모 양식 + 그레이박스 판별 JSON 로그 (WORKFLOW W2)', status: 'backlog', tag: '프로토', pri: 'mid' },
    { id: 't_v2_12', title: '색 스킨 파이프라인: 색 텍스처 교체를 뷰어·그레이박스 설정에서 선택 (시험 = 아클리 B/C)', status: 'backlog', tag: '아트', pri: 'low' },
  ],

  ideas: [
    { id: 'i_v2_2', text: '제트 첫 색 스킨은 파랑이 아닌 색 — 아클리와 "파랑 + 금"이 겹침 (HERO_AUDIT 3-2)', date: '2026-12-12' },
  ],
});
