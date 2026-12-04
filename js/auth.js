// Client-side Private Access Gate (SHA-256 hashed PIN/Password)
// Default Demo PIN: "2026" -> SHA-256 below.
// Trong Pha 2 (trước khi xuất bản), thay giá trị DEFAULT_PIN_HASH bằng mã SHA-256 mật khẩu riêng của bạn
// và đặt DEMO_MODE = false để ẩn gợi ý mã Demo.

export const AUTH_CONFIG = {
  DEFAULT_PIN_HASH: 'e8c5e943ad4fd9d115c2baacd110acddee7f66ec24aa177efa6780f5641ce277',
  DEMO_MODE: false,
  SESSION_KEY: 'ai_mastery_unlocked_v1',
  CUSTOM_HASH_KEY: 'ai_mastery_custom_pin_hash_v1'
};

// Pure-JS SHA-256 fallback (hoạt động cả khi mở qua file:// hoặc HTTP nội bộ)
function sha256Fallback(ascii) {
  const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = '';
  const words = [];
  const asciiBitLength = ascii.length * 8;

  const hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  ascii += '\x80';
  while ((ascii.length % 64) - 56) ascii += '\x00';
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash.unshift((temp1 + temp2) | 0);
      hash.pop();
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

export async function sha256Hex(text) {
  const utf8 = unescape(encodeURIComponent(text));
  if (window.crypto && window.crypto.subtle) {
    try {
      const data = new TextEncoder().encode(text);
      const buf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      return sha256Fallback(utf8);
    }
  }
  return sha256Fallback(utf8);
}

export function getActivePinHash() {
  return localStorage.getItem(AUTH_CONFIG.CUSTOM_HASH_KEY) || AUTH_CONFIG.DEFAULT_PIN_HASH;
}

export function isUnlocked() {
  return sessionStorage.getItem(AUTH_CONFIG.SESSION_KEY) === 'true';
}

export function setUnlocked(val) {
  if (val) {
    sessionStorage.setItem(AUTH_CONFIG.SESSION_KEY, 'true');
  } else {
    sessionStorage.removeItem(AUTH_CONFIG.SESSION_KEY);
  }
}

export function initAuth({ onUnlock, onLock }) {
  const lockScreen = document.getElementById('lock-screen');
  const appShell = document.getElementById('app-shell');
  const form = document.getElementById('unlock-form');
  const pinInput = document.getElementById('pin-input');
  const toggleVis = document.getElementById('toggle-pin-vis');
  const errorEl = document.getElementById('lock-error');
  const demoHint = document.getElementById('demo-pin-hint');

  if (!AUTH_CONFIG.DEMO_MODE && demoHint) {
    demoHint.classList.add('hidden');
  }

  function showApp() {
    lockScreen.classList.add('hidden');
    lockScreen.setAttribute('aria-hidden', 'true');
    appShell.classList.remove('hidden');
    onUnlock?.();
  }

  function showLock() {
    setUnlocked(false);
    pinInput.value = '';
    errorEl.textContent = '';
    appShell.classList.add('hidden');
    lockScreen.classList.remove('hidden');
    lockScreen.setAttribute('aria-hidden', 'false');
    setTimeout(() => pinInput.focus(), 50);
    onLock?.();
  }

  toggleVis?.addEventListener('click', () => {
    pinInput.type = pinInput.type === 'password' ? 'text' : 'password';
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = pinInput.value.trim();
    if (!val) return;
    const hashed = await sha256Hex(val);
    if (hashed === getActivePinHash()) {
      setUnlocked(true);
      errorEl.textContent = '';
      showApp();
    } else {
      errorEl.textContent = 'Mã PIN / mật khẩu không đúng. Vui lòng thử lại.';
      pinInput.select();
    }
  });

  document.getElementById('lock-now-btn')?.addEventListener('click', showLock);

  if (isUnlocked()) {
    showApp();
  }

  return { showLock, showApp };
}

export function renderSecurityModalContent() {
  const body = document.getElementById('security-modal-body');
  if (!body) return;
  const hasCustom = Boolean(localStorage.getItem(AUTH_CONFIG.CUSTOM_HASH_KEY));
  body.innerHTML = `
    <div class="keybox">
      <div class="keybox-title">🔐 Kiến trúc Bảo mật 2 Lớp (Miễn phí 100%)</div>
      <p>
        1. <strong>Lớp Client-side (Đã tích hợp sẵn):</strong> Màn hình khóa dùng hàm băm <code>SHA-256</code> (không lưu mật khẩu thô) + thẻ <code>noindex, nofollow</code> chặn công cụ tìm kiếm.<br />
        2. <strong>Lớp Edge / Server-side (Khuyên bật khi xuất bản):</strong> Khi đưa lên <strong>Cloudflare Pages</strong>, bật thêm <strong>Cloudflare Zero Trust Access</strong> (gói Free cho tới 50 user) để chặn ngay tại rìa mạng và yêu cầu xác thực OTP gửi đúng về email cá nhân của bạn trước khi tải bất kỳ file HTML/JS nào.
      </p>
    </div>

    <div class="widget-card">
      <h3>🔑 Đổi mã PIN cá nhân &amp; Tạo SHA-256 Hash</h3>
      <p style="margin:0 0 10px;color:var(--text-muted);font-size:0.88rem;">
        Thử đổi mã PIN ngay trên trình duyệt này (<code>localStorage</code>) hoặc sao chép chuỗi Hash để dán vào <code>js/auth.js</code> khi đóng gói xuất bản ở Pha 2.
      </p>
      <div class="field-group" style="margin-bottom:10px;">
        <label for="new-pin-input">Nhập mã PIN / mật khẩu mới</label>
        <input id="new-pin-input" type="text" placeholder="Ví dụ: MySecret#2026" />
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button id="save-new-pin-btn" class="btn btn-primary btn-sm">Lưu PIN mới trên trình duyệt</button>
        <button id="reset-demo-pin-btn" class="btn btn-sm" ${hasCustom ? '' : 'disabled'}>Khôi phục PIN Demo (2026)</button>
      </div>
      <div id="pin-hash-output" class="widget-output" style="margin-top:12px;">
        Hash hiện đang dùng: <code style="word-break:break-all;">${getActivePinHash()}</code>
      </div>
    </div>

    <div class="warnbox">
      <div class="warnbox-title">⚠️ Lưu ý quan trọng về Static Web</div>
      <p style="margin:0;">
        Mọi tệp trên trang tĩnh (GitHub Pages / Cloudflare Pages công khai) đều có thể bị đọc mã nguồn nếu không có lớp bảo vệ phía máy chủ. Vì vậy, <strong>Client-side PIN Gate</strong> giúp chống truy cập thông thường và giữ riêng tư giao diện, còn <strong>Cloudflare Zero Trust Access (Email OTP)</strong> là lớp khóa tuyệt đối ở tầng mạng (Pha 2 sẽ hướng dẫn chi tiết &lt; 5 phút).
      </p>
    </div>
  `;

  const newPinInput = document.getElementById('new-pin-input');
  const hashOut = document.getElementById('pin-hash-output');
  document.getElementById('save-new-pin-btn')?.addEventListener('click', async () => {
    const val = newPinInput.value.trim();
    if (val.length < 4) {
      hashOut.innerHTML = '<span style="color:var(--rose)">Vui lòng nhập ít nhất 4 ký tự.</span>';
      return;
    }
    const hex = await sha256Hex(val);
    localStorage.setItem(AUTH_CONFIG.CUSTOM_HASH_KEY, hex);
    hashOut.innerHTML = `
      <div><strong>Đã cập nhật PIN mới trên trình duyệt!</strong></div>
      <div style="margin-top:6px;">SHA-256 Hash để gắn vào <code>js/auth.js</code>:</div>
      <code style="display:block;margin-top:4px;word-break:break-all;">${hex}</code>
    `;
    document.getElementById('reset-demo-pin-btn')?.removeAttribute('disabled');
  });

  document.getElementById('reset-demo-pin-btn')?.addEventListener('click', () => {
    localStorage.removeItem(AUTH_CONFIG.CUSTOM_HASH_KEY);
    renderSecurityModalContent();
  });
}
