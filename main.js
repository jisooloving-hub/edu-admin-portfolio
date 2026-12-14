// 시험일 D-Day (목표일은 여기서 수정하세요) — 2026-11-30 기준 D-201
const EXAM_YMD = [2027, 6, 19]; // [연, 월, 일]

function updateDday() {
  const now = new Date();
  // 시/분/초를 무시하고 "날짜" 기준으로 계산 → 자정에 하루씩 줄어듦
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const exam = new Date(EXAM_YMD[0], EXAM_YMD[1] - 1, EXAM_YMD[2]);
  const diff = Math.round((exam - today) / 86400000);

  document.getElementById('dday').textContent =
    diff > 0 ? `D-${diff}` : diff === 0 ? 'D-DAY' : `D+${Math.abs(diff)}`;

  // 다음 자정에 다시 갱신 (탭을 켜 둔 채로 날짜가 바뀌어도 반영)
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
  setTimeout(updateDday, nextMidnight - now);
}
updateDday();

// 절전 등으로 타이머가 밀렸을 때를 대비해 탭이 다시 보일 때도 갱신
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateDday();
});

// OMR 답안지 생성 (과목 5개 x 문항 일부)
const omr = document.getElementById('omr');
const rows = 7;
// 각 행의 "정답" (1~4)
const answers = [2, 4, 1, 3, 2, 4, 3];

for (let r = 0; r < rows; r++) {
  const li = document.createElement('li');
  li.innerHTML = `<span>${String(r + 1).padStart(2, '0')}</span>`;
  const wrap = document.createElement('div');
  wrap.className = 'bubbles';
  for (let n = 1; n <= 4; n++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    b.textContent = n;
    b.dataset.n = n;
    wrap.appendChild(b);
  }
  li.appendChild(wrap);
  omr.appendChild(li);
}

// 한 줄씩 순서대로 마킹되는 애니메이션
[...omr.children].forEach((li, i) => {
  const target = li.querySelector(`[data-n="${answers[i]}"]`);
  setTimeout(() => target.classList.add(i === rows - 1 ? 'hit' : 'on'), 500 + i * 190);
});

// ---------- 오른쪽 세로 메뉴 ----------
const rail = document.querySelector('.side-rail');
const panels = [...document.querySelectorAll('.panel')];

function closePanels() {
  panels.forEach((p) => {
    p.classList.remove('is-open');
    p.hidden = true;
  });
  rail.querySelectorAll('.rail-btn').forEach((b) => {
    b.classList.remove('is-open');
    b.setAttribute('aria-expanded', 'false');
  });
}

function openPanel(id) {
  const panel = document.getElementById(id);
  const btn = rail.querySelector(`[data-panel="${id}"]`);
  const already = panel.classList.contains('is-open');
  closePanels();
  if (already) return;
  panel.hidden = false;
  requestAnimationFrame(() => panel.classList.add('is-open'));
  btn.classList.add('is-open');
  btn.setAttribute('aria-expanded', 'true');
}

rail.addEventListener('click', (e) => {
  const btn = e.target.closest('.rail-btn');
  if (btn) openPanel(btn.dataset.panel);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePanels();
});

document.querySelectorAll('.to-top').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

