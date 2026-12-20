const utcClock = document.getElementById('utc-clock');
const yearLabel = document.getElementById('year');
const logList = document.getElementById('qso-log-list');
const logCount = document.getElementById('qso-count');

function updateClock() {
  if (!utcClock) return;
  utcClock.textContent = new Date().toLocaleTimeString('en-GB', {
    timeZone: 'UTC',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

function appendText(parent, tagName, className, value) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = value;
  parent.appendChild(element);
  return element;
}

function optionalText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function displayQsoLog(logs) {
  logList.replaceChildren();
  logCount.textContent = `${logs.length} ${logs.length === 1 ? 'QSO' : 'QSOs'}`;

  if (logs.length === 0) {
    appendText(logList, 'p', 'log-message', '暂无通联记录。添加记录到 qso-log.json 后，页面会自动显示。');
    return;
  }

  logs.forEach(log => {
    if (!log || typeof log !== 'object' || Array.isArray(log)) return;

    const entry = document.createElement('article');
    entry.className = 'log-entry';

    const date = optionalText(log.date);
    appendText(entry, 'time', '', date || '日期未填写');

    const details = document.createElement('div');
    appendText(details, 'strong', 'qso-callsign', optionalText(log.callsign) || '未知呼号');

    const metadata = [
      optionalText(log.frequency),
      optionalText(log.mode),
      optionalText(log.report) ? `RST ${optionalText(log.report)}` : '',
      optionalText(log.grid)
    ].filter(Boolean);

    if (metadata.length) {
      appendText(details, 'p', 'qso-summary', metadata.join(' · '));
    }

    const notes = optionalText(log.notes);
    if (notes) appendText(details, 'p', 'qso-notes', notes);

    entry.append(details);
    appendText(entry, 'span', 'log-state', '73');
    logList.appendChild(entry);
  });
}

async function loadQsoLog() {
  if (!logList || !logCount) return;

  try {
    const response = await fetch('./qso-log.json', { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data || !Array.isArray(data.logs)) {
      throw new Error('文件中必须包含 logs 数组');
    }

    displayQsoLog(data.logs);
  } catch (error) {
    logCount.textContent = '加载失败';
    logList.replaceChildren();
    appendText(logList, 'p', 'log-message log-error', `无法读取通联日志：${error.message}`);
  } finally {
    logList.setAttribute('aria-busy', 'false');
  }
}

if (yearLabel) yearLabel.textContent = new Date().getFullYear();
updateClock();
setInterval(updateClock, 1000);
loadQsoLog();

const canvas = document.getElementById('sky-canvas');
const context = canvas && canvas.getContext('2d');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && context) {
  let stars = [];
  let canvasWidth = 0;
  let canvasHeight = 0;
  let animationId;

  function resizeCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    canvas.width = canvasWidth * pixelRatio;
    canvas.height = canvasHeight * pixelRatio;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const starCount = Math.min(90, Math.floor(canvasWidth * canvasHeight / 18000));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      radius: Math.random() * 1.1 + 0.2,
      alpha: Math.random() * 0.35 + 0.08,
      phase: Math.random() * Math.PI * 2
    }));

    if (reduceMotion) drawStars(0);
  }

  function drawStars(time = 0) {
    context.clearRect(0, 0, canvasWidth, canvasHeight);
    stars.forEach(star => {
      const opacity = star.alpha * (0.55 + Math.sin(time * 0.0007 + star.phase) * 0.45);
      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(183, 217, 228, ${opacity})`;
      context.fill();
    });

    if (!reduceMotion) animationId = requestAnimationFrame(drawStars);
  }

  resizeCanvas();
  if (!reduceMotion) animationId = requestAnimationFrame(drawStars);
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('pagehide', () => cancelAnimationFrame(animationId), { once: true });
}
