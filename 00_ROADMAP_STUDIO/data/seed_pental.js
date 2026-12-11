// 펜탈(PENTAL) — 컴퓨터에서 관련 파일을 찾지 못해 빈 템플릿으로 시작합니다.
// 앱에서 바로 채워 넣으면 자동 저장됩니다.
window.RS_SEEDS = window.RS_SEEDS || {};
window.RS_SEEDS.pental = {
  id: 'pental',
  name: 'PENTAL',
  kr: '펜탈',
  tagline: '한 줄 정의를 적어주세요 — 예: "다섯 개의 ○○로 싸우는 ○○ 게임"',
  accent: '#B48CFF',
  accent2: '#FF8AD8',
  icon: '⬟',
  root: '',
  cover: '',
  status: '컨셉 단계',
  milestones: [
    { id: 'm0', code: 'M0', kind: 'pre', name: '컨셉 & 핵심 루프 정의', start: '2026-12-14', end: '2027-01-24', status: 'todo', color: '#B48CFF',
      summary: '**목표:** 한 줄 정의, 핵심 재미 3가지, 레퍼런스 게임 3개를 정한다.', checklist: [{ t: '한 줄 정의', d: false }, { t: '핵심 루프 (30초 · 5분 · 1주)', d: false }, { t: '레퍼런스 3개 분석', d: false }, { t: '아트 무드보드', d: false }] },
    { id: 'm1', code: 'M1', kind: 'proto', name: '페이퍼 / 그레이박스 프로토타입', start: '2027-01-25', end: '2027-03-07', status: 'todo', color: '#5CE1FF',
      summary: '**목표:** 그래픽 없이 핵심 재미가 있는지 확인.', checklist: [{ t: '페이퍼 프로토타입', d: false }, { t: '그레이박스 빌드', d: false }, { t: '내부 플레이 10판', d: false }] },
    { id: 'm2', code: 'M2', kind: 'alpha', name: '알파', start: '2027-03-08', end: '2027-05-02', status: 'todo', color: '#E8B04A',
      summary: '**목표:** 외부 테스터 10명.', checklist: [{ t: '테스터 모집', d: false }, { t: '설문', d: false }] },
    { id: 'm3', code: 'M3', kind: 'beta', name: '베타', start: '2027-05-03', end: '2027-07-25', status: 'todo', color: '#FF8A5C',
      summary: '', checklist: [] },
    { id: 'm4', code: 'M4', kind: 'launch', name: '공개 & 출시', start: '2027-07-26', end: '2027-10-31', status: 'todo', color: '#FF5C8A',
      summary: '', checklist: [] },
  ],
  docs: [
    { id: 'concept', group: '게임 구상', icon: '💡', title: '한 줄 정의 & 핵심 재미', source: '', body: '# PENTAL\n\n> 한 줄 정의를 적어주세요.\n\n## 핵심 재미 3가지\n1. \n2. \n3. \n\n## 레퍼런스\n- ' },
    { id: 'world', group: '세계관', icon: '🌍', title: '세계관', source: '', body: '## 무대\n\n## 주요 세력\n\n## 톤 & 무드\n' },
    { id: 'rules', group: '규칙', icon: '📜', title: '게임 규칙', source: '', body: '## 승리 조건\n\n## 한 판의 흐름\n\n## 핵심 시스템\n' },
    { id: 'art', group: '아트', icon: '🎨', title: '아트 디렉션', source: '', body: '## 스타일 키워드\n\n## 팔레트\n\n## 레퍼런스 이미지\n' },
    { id: 'uiux', group: 'UI · UX', icon: '🎛️', title: 'UI · UX', source: '', body: '## 화면 목록\n\n## HUD\n' },
    { id: 'engine', group: '엔진 · 물리', icon: '⚙️', title: '엔진 · 기술', source: '', body: '## 엔진\n\n## 플랫폼\n' },
  ],
  heroes: [
    { id: 'c1', name: '캐릭터 1', en: '', alias: '', role: '미정', hp: 0, size: '', color: '#B48CFF', palette: ['#B48CFF', '#FF8AD8'], img: '', folder: '', look: '', strike: '', trick: '', ult: '', version: '', stages: {}, notes: '' },
  ],
  pipeline: [
    { id: 'p1', step: 1, title: '컨셉', tool: '', icon: '🧠', body: '', checklist: [] },
    { id: 'p2', step: 2, title: '2D 아트', tool: '', icon: '🖼️', body: '', checklist: [] },
    { id: 'p3', step: 3, title: '3D / 에셋', tool: '', icon: '🧊', body: '', checklist: [] },
    { id: 'p4', step: 4, title: '구현', tool: '', icon: '🎮', body: '', checklist: [] },
  ],
  daily: [],
  weekly: ['월', '화', '수', '목', '금', '토', '일'].map(day => ({ day, focus: '', items: [] })),
  tasks: [
    { id: 't1', title: '펜탈 한 줄 정의 쓰기', status: 'week', tag: '기획', pri: 'high' },
    { id: 't2', title: '펜탈 관련 기존 자료 모으기', status: 'backlog', tag: '기획', pri: 'mid' },
  ],
  decisions: [],
  ideas: [],
  prompts: [],
};
