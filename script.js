const utcClock = document.getElementById('utc-clock');
const year = document.getElementById('year');

function updateClock() {
  utcClock.textContent = new Date().toLocaleTimeString('en-GB', {
    timeZone: 'UTC', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
}

updateClock();
setInterval(updateClock, 1000);
year.textContent = new Date().getFullYear();

const qsoLogList = document.getElementById('qso-log-list');
const qsoCount = document.getElementById('qso-count');

function appendLogText(parent, tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  parent.appendChild(element);
}

async function loadQsoLog() {
  try {
    const response = await fetch('./qso-log.json', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data || !Array.isArray(data.logs)) {
      throw new Error('日志文件格式不正确，缺少 logs 数组');
    }

    qsoLogList.replaceChildren();
    qsoCount.textContent = `${data.logs.length} QSOs`;

    if (data.logs.length === 0) {
      appendLogText(qsoLogList, 'p', 'log-message', '暂时还没有通联记录。编辑 qso-log.json 添加日志。');
      return;
    }

    data.logs.forEach(log => {
      const entry = document.createElement('article');
      entry.className = 'log-entry';

      const date = document.createElement('time');
      date.textContent = log.date || '日期未填写';
      entry.appendChild(date);

      const details = document.createElement('div');
      appendLogText(details, 'strong', '', log.callsign || '未知呼号');
      const summary = [
        log.frequency,
        log.mode,
        log.report ? `RST ${log.report}` : '',
        log.grid
      ].filter(Boolean).join(' · ');
      if (summary) appendLogText(details, 'p', 'qso-summary', summary);
      if (log.notes) appendLogText(details, 'p', 'qso-notes', log.notes);
      entry.appendChild(details);

      appendLogText(entry, 'span', 'log-state', '73');
      qsoLogList.appendChild(entry);
    });
  } catch (error) {
    qsoCount.textContent = '加载失败';
    qsoLogList.replaceChildren();
    appendLogText(qsoLogList, 'p', 'log-message log-error', `无法读取 qso-log.json：${error.message}`);
  }
}

loadQsoLog();

const canvas = document.getElementById('sky-canvas');
const context = canvas.getContext('2d');
let stars = [];
let width = 0;
let height = 0;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(90, Math.floor(width * height / 18000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    radius: Math.random() * 1.1 + 0.2,
    alpha: Math.random() * 0.35 + 0.08,
    phase: Math.random() * Math.PI * 2
  }));
}

function drawStars(time = 0) {
  context.clearRect(0, 0, width, height);
  stars.forEach(star => {
    const pulse = 0.55 + Math.sin(time * 0.0007 + star.phase) * 0.45;
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(183,217,228,${star.alpha * pulse})`;
    context.fill();
  });
  requestAnimationFrame(drawStars);
}

resizeCanvas();
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) drawStars();
window.addEventListener('resize', resizeCanvas);
