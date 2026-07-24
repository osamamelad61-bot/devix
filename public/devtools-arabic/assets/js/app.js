// DevTools Arabic - Shared JS

// ---------- Utilities ----------
function $(sel, root = document) { return root.querySelector(sel); }
function $$(sel, root = document) { return [...root.querySelectorAll(sel)]; }

function showStatus(el, message, type = 'info') {
  if (!el) return;
  el.textContent = message;
  el.className = 'status show ' + type;
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 4000);
}

async function copyText(text, statusEl) {
  try {
    await navigator.clipboard.writeText(text);
    showStatus(statusEl, '✓ تم النسخ إلى الحافظة', 'success');
  } catch {
    showStatus(statusEl, 'تعذّر النسخ', 'error');
  }
}

function downloadFile(filename, content, type = 'application/json') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ---------- Homepage search ----------
document.addEventListener('DOMContentLoaded', () => {
  const search = $('#toolSearch');
  if (search) {
    search.addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      $$('.tool-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? '' : 'none';
      });
    });
  }
});

// ---------- JSON Formatter ----------
window.initJsonFormatter = function () {
  const input = $('#jsonInput');
  const output = $('#jsonOutput');
  const status = $('#status');

  $('#formatBtn').onclick = () => {
    try {
      const obj = JSON.parse(input.value);
      output.value = JSON.stringify(obj, null, 2);
      showStatus(status, '✓ تم تنسيق JSON بنجاح', 'success');
    } catch (e) {
      showStatus(status, 'خطأ: ' + e.message, 'error');
    }
  };
  $('#minifyBtn').onclick = () => {
    try {
      const obj = JSON.parse(input.value);
      output.value = JSON.stringify(obj);
      showStatus(status, '✓ تم ضغط JSON', 'success');
    } catch (e) {
      showStatus(status, 'خطأ: ' + e.message, 'error');
    }
  };
  $('#copyBtn').onclick = () => copyText(output.value, status);
  $('#downloadBtn').onclick = () => {
    if (!output.value) return showStatus(status, 'لا يوجد محتوى للتنزيل', 'error');
    downloadFile('data.json', output.value);
    showStatus(status, '✓ تم تنزيل الملف', 'success');
  };
  $('#clearBtn').onclick = () => { input.value = ''; output.value = ''; };
};

// ---------- JSON Validator ----------
window.initJsonValidator = function () {
  const input = $('#jsonInput');
  const status = $('#status');
  const details = $('#details');

  const validate = () => {
    const v = input.value.trim();
    if (!v) { status.className = 'status'; details.textContent = ''; return; }
    try {
      JSON.parse(v);
      showStatus(status, '✓ JSON صحيح', 'success');
      details.textContent = 'الحجم: ' + v.length + ' حرف';
    } catch (e) {
      showStatus(status, '✗ JSON غير صحيح', 'error');
      const match = /position (\d+)/.exec(e.message);
      let detail = e.message;
      if (match) {
        const pos = +match[1];
        const before = v.slice(Math.max(0, pos - 20), pos);
        const after = v.slice(pos, pos + 20);
        const lines = v.slice(0, pos).split('\n');
        detail += `\nالسطر: ${lines.length}, العمود: ${lines[lines.length - 1].length + 1}`;
        detail += `\nقرب: ...${before}⟨${after}...`;
      }
      details.textContent = detail;
    }
  };
  $('#validateBtn').onclick = validate;
  input.addEventListener('input', validate);
};

// ---------- Base64 ----------
window.initBase64 = function () {
  const input = $('#b64Input');
  const output = $('#b64Output');
  const status = $('#status');

  const utf8ToB64 = str => btoa(unescape(encodeURIComponent(str)));
  const b64ToUtf8 = str => decodeURIComponent(escape(atob(str)));

  $('#encodeBtn').onclick = () => {
    try { output.value = utf8ToB64(input.value); showStatus(status, '✓ تم التشفير', 'success'); }
    catch (e) { showStatus(status, 'خطأ: ' + e.message, 'error'); }
  };
  $('#decodeBtn').onclick = () => {
    try { output.value = b64ToUtf8(input.value.trim()); showStatus(status, '✓ تم فك التشفير', 'success'); }
    catch (e) { showStatus(status, 'نص Base64 غير صالح', 'error'); }
  };
  $('#copyBtn').onclick = () => copyText(output.value, status);
  $('#swapBtn').onclick = () => { input.value = output.value; output.value = ''; };
  $('#clearBtn').onclick = () => { input.value = ''; output.value = ''; };
};

// ---------- UUID ----------
window.initUuid = function () {
  const output = $('#uuidOutput');
  const status = $('#status');
  const countEl = $('#uuidCount');

  const uuidv4 = () => {
    if (crypto.randomUUID) return crypto.randomUUID();
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
  };

  const generate = () => {
    const n = Math.max(1, Math.min(100, +countEl.value || 1));
    output.value = Array.from({ length: n }, uuidv4).join('\n');
  };
  $('#genBtn').onclick = generate;
  $('#copyBtn').onclick = () => copyText(output.value, status);
  $('#downloadBtn').onclick = () => {
    if (!output.value) return;
    downloadFile('uuids.txt', output.value, 'text/plain');
    showStatus(status, '✓ تم التنزيل', 'success');
  };
  generate();
};

// ---------- Password Generator ----------
window.initPassword = function () {
  const output = $('#passOutput');
  const status = $('#status');
  const lenInput = $('#length');
  const lenValue = $('#lengthValue');
  const upper = $('#upper'), lower = $('#lower'), nums = $('#nums'), syms = $('#syms');
  const strength = $('#strengthBar > div');
  const strengthText = $('#strengthText');

  lenInput.addEventListener('input', () => lenValue.textContent = lenInput.value);

  const generate = () => {
    const sets = [];
    if (upper.checked) sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (lower.checked) sets.push('abcdefghijklmnopqrstuvwxyz');
    if (nums.checked)  sets.push('0123456789');
    if (syms.checked)  sets.push('!@#$%^&*()_+-=[]{}|;:,.<>?');
    if (!sets.length) { showStatus(status, 'اختر نوعًا واحدًا على الأقل', 'error'); return; }
    const all = sets.join('');
    const len = +lenInput.value;
    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    let pass = '';
    // ensure at least one from each selected set
    sets.forEach((s, i) => { pass += s[arr[i] % s.length]; });
    for (let i = sets.length; i < len; i++) pass += all[arr[i] % all.length];
    pass = pass.split('').sort(() => Math.random() - 0.5).join('');
    output.value = pass;
    updateStrength(pass);
  };

  const updateStrength = pass => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (pass.length >= 16) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    const pct = Math.min(100, (score / 7) * 100);
    strength.style.width = pct + '%';
    let color, label;
    if (pct < 40) { color = '#ef4444'; label = 'ضعيفة'; }
    else if (pct < 70) { color = '#f59e0b'; label = 'متوسطة'; }
    else if (pct < 90) { color = '#10b981'; label = 'قوية'; }
    else { color = '#06b6d4'; label = 'قوية جدًا'; }
    strength.style.background = color;
    strengthText.textContent = 'القوة: ' + label;
    strengthText.style.color = color;
  };

  $('#genBtn').onclick = generate;
  $('#copyBtn').onclick = () => copyText(output.value, status);
  [upper, lower, nums, syms, lenInput].forEach(el => el.addEventListener('change', generate));
  generate();
};

// ---------- Hash Generator (MD5 + SHA-256) ----------
// MD5 implementation (public-domain style, adapted)
function md5(str) {
  function toBytes(s) {
    const utf8 = unescape(encodeURIComponent(s));
    const b = new Array(utf8.length);
    for (let i = 0; i < utf8.length; i++) b[i] = utf8.charCodeAt(i);
    return b;
  }
  function toHex(num) {
    let s = '';
    for (let j = 0; j < 4; j++) s += ((num >> (j*8+4)) & 0x0f).toString(16) + ((num >> (j*8)) & 0x0f).toString(16);
    return s;
  }
  function add32(a,b){return (a+b) & 0xffffffff;}
  function rol(n,s){return (n<<s)|(n>>>(32-s));}
  function cmn(q,a,b,x,s,t){return add32(rol(add32(add32(a,q),add32(x,t)),s),b);}
  function ff(a,b,c,d,x,s,t){return cmn((b&c)|((~b)&d),a,b,x,s,t);}
  function gg(a,b,c,d,x,s,t){return cmn((b&d)|(c&(~d)),a,b,x,s,t);}
  function hh(a,b,c,d,x,s,t){return cmn(b^c^d,a,b,x,s,t);}
  function ii(a,b,c,d,x,s,t){return cmn(c^(b|(~d)),a,b,x,s,t);}

  const bytes = toBytes(str);
  const nBits = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 0; i < 8; i++) bytes.push((nBits >>> (i*8)) & 0xff);

  let a=0x67452301, b=0xefcdab89, c=0x98badcfe, d=0x10325476;
  for (let i = 0; i < bytes.length; i += 64) {
    const x = new Array(16);
    for (let j = 0; j < 16; j++) {
      x[j] = bytes[i+j*4] | (bytes[i+j*4+1]<<8) | (bytes[i+j*4+2]<<16) | (bytes[i+j*4+3]<<24);
    }
    const aa=a, bb=b, cc=c, dd=d;
    a=ff(a,b,c,d,x[0],7,-680876936);d=ff(d,a,b,c,x[1],12,-389564586);c=ff(c,d,a,b,x[2],17,606105819);b=ff(b,c,d,a,x[3],22,-1044525330);
    a=ff(a,b,c,d,x[4],7,-176418897);d=ff(d,a,b,c,x[5],12,1200080426);c=ff(c,d,a,b,x[6],17,-1473231341);b=ff(b,c,d,a,x[7],22,-45705983);
    a=ff(a,b,c,d,x[8],7,1770035416);d=ff(d,a,b,c,x[9],12,-1958414417);c=ff(c,d,a,b,x[10],17,-42063);b=ff(b,c,d,a,x[11],22,-1990404162);
    a=ff(a,b,c,d,x[12],7,1804603682);d=ff(d,a,b,c,x[13],12,-40341101);c=ff(c,d,a,b,x[14],17,-1502002290);b=ff(b,c,d,a,x[15],22,1236535329);
    a=gg(a,b,c,d,x[1],5,-165796510);d=gg(d,a,b,c,x[6],9,-1069501632);c=gg(c,d,a,b,x[11],14,643717713);b=gg(b,c,d,a,x[0],20,-373897302);
    a=gg(a,b,c,d,x[5],5,-701558691);d=gg(d,a,b,c,x[10],9,38016083);c=gg(c,d,a,b,x[15],14,-660478335);b=gg(b,c,d,a,x[4],20,-405537848);
    a=gg(a,b,c,d,x[9],5,568446438);d=gg(d,a,b,c,x[14],9,-1019803690);c=gg(c,d,a,b,x[3],14,-187363961);b=gg(b,c,d,a,x[8],20,1163531501);
    a=gg(a,b,c,d,x[13],5,-1444681467);d=gg(d,a,b,c,x[2],9,-51403784);c=gg(c,d,a,b,x[7],14,1735328473);b=gg(b,c,d,a,x[12],20,-1926607734);
    a=hh(a,b,c,d,x[5],4,-378558);d=hh(d,a,b,c,x[8],11,-2022574463);c=hh(c,d,a,b,x[11],16,1839030562);b=hh(b,c,d,a,x[14],23,-35309556);
    a=hh(a,b,c,d,x[1],4,-1530992060);d=hh(d,a,b,c,x[4],11,1272893353);c=hh(c,d,a,b,x[7],16,-155497632);b=hh(b,c,d,a,x[10],23,-1094730640);
    a=hh(a,b,c,d,x[13],4,681279174);d=hh(d,a,b,c,x[0],11,-358537222);c=hh(c,d,a,b,x[3],16,-722521979);b=hh(b,c,d,a,x[6],23,76029189);
    a=hh(a,b,c,d,x[9],4,-640364487);d=hh(d,a,b,c,x[12],11,-421815835);c=hh(c,d,a,b,x[15],16,530742520);b=hh(b,c,d,a,x[2],23,-995338651);
    a=ii(a,b,c,d,x[0],6,-198630844);d=ii(d,a,b,c,x[7],10,1126891415);c=ii(c,d,a,b,x[14],15,-1416354905);b=ii(b,c,d,a,x[5],21,-57434055);
    a=ii(a,b,c,d,x[12],6,1700485571);d=ii(d,a,b,c,x[3],10,-1894986606);c=ii(c,d,a,b,x[10],15,-1051523);b=ii(b,c,d,a,x[1],21,-2054922799);
    a=ii(a,b,c,d,x[8],6,1873313359);d=ii(d,a,b,c,x[15],10,-30611744);c=ii(c,d,a,b,x[6],15,-1560198380);b=ii(b,c,d,a,x[13],21,1309151649);
    a=ii(a,b,c,d,x[4],6,-145523070);d=ii(d,a,b,c,x[11],10,-1120210379);c=ii(c,d,a,b,x[2],15,718787259);b=ii(b,c,d,a,x[9],21,-343485551);
    a=add32(a,aa); b=add32(b,bb); c=add32(c,cc); d=add32(d,dd);
  }
  return toHex(a)+toHex(b)+toHex(c)+toHex(d);
}

async function sha256(str) {
  const buf = new TextEncoder().encode(str);
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function sha1(str) {
  const buf = new TextEncoder().encode(str);
  const hash = await crypto.subtle.digest('SHA-1', buf);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function sha512(str) {
  const buf = new TextEncoder().encode(str);
  const hash = await crypto.subtle.digest('SHA-512', buf);
  return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
}

window.initHash = function () {
  const input = $('#hashInput');
  const status = $('#status');
  const outMd5 = $('#md5Out');
  const outSha256 = $('#sha256Out');
  const outSha1 = $('#sha1Out');
  const outSha512 = $('#sha512Out');

  const compute = async () => {
    const v = input.value;
    if (!v) { outMd5.textContent = outSha256.textContent = outSha1.textContent = outSha512.textContent = ''; return; }
    outMd5.textContent = md5(v);
    outSha1.textContent = await sha1(v);
    outSha256.textContent = await sha256(v);
    outSha512.textContent = await sha512(v);
  };
  input.addEventListener('input', compute);
  $('#computeBtn').onclick = compute;
  $$('[data-copy]').forEach(btn => {
    btn.onclick = () => copyText($('#' + btn.dataset.copy).textContent, status);
  });
};

// ---------- Timestamp ----------
window.initTimestamp = function () {
  const tsInput = $('#tsInput');
  const dateInput = $('#dateInput');
  const tsOut = $('#tsOut');
  const dateOut = $('#dateOut');
  const nowOut = $('#nowOut');
  const status = $('#status');

  const updateNow = () => {
    const now = Date.now();
    nowOut.textContent = `${Math.floor(now/1000)} (ثانية) — ${now} (ملّي ثانية)`;
  };
  updateNow();
  setInterval(updateNow, 1000);

  $('#tsToDate').onclick = () => {
    const v = tsInput.value.trim(); if (!v) return;
    let ms = Number(v);
    if (v.length <= 10) ms *= 1000;
    if (isNaN(ms)) return showStatus(status, 'قيمة غير صالحة', 'error');
    const d = new Date(ms);
    dateOut.textContent = `ISO: ${d.toISOString()}\nمحلي: ${d.toLocaleString('ar-EG')}\nUTC: ${d.toUTCString()}`;
  };
  $('#dateToTs').onclick = () => {
    const v = dateInput.value; if (!v) return;
    const d = new Date(v);
    if (isNaN(d.getTime())) return showStatus(status, 'تاريخ غير صالح', 'error');
    tsOut.textContent = `ثانية: ${Math.floor(d.getTime()/1000)}\nملّي ثانية: ${d.getTime()}`;
  };
  $('#copyNow').onclick = () => copyText(String(Math.floor(Date.now()/1000)), status);
};

// ---------- Regex Tester ----------
window.initRegex = function () {
  const regexInput = $('#regexInput');
  const flagsInput = $('#flagsInput');
  const textInput = $('#textInput');
  const output = $('#regexOutput');
  const status = $('#status');
  const info = $('#matchInfo');

  const escapeHtml = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

  const run = () => {
    const pattern = regexInput.value;
    const flags = flagsInput.value;
    const text = textInput.value;
    if (!pattern) { output.innerHTML = ''; info.textContent = ''; return; }
    try {
      const globalFlags = flags.includes('g') ? flags : flags + 'g';
      const re = new RegExp(pattern, globalFlags);
      const matches = [...text.matchAll(re)];
      let result = '';
      let last = 0;
      matches.forEach(m => {
        result += escapeHtml(text.slice(last, m.index));
        result += '<mark>' + escapeHtml(m[0]) + '</mark>';
        last = m.index + m[0].length;
      });
      result += escapeHtml(text.slice(last));
      output.innerHTML = result || '<span style="color:var(--text-muted)">لا توجد نتائج</span>';
      info.textContent = `عدد التطابقات: ${matches.length}`;
      showStatus(status, matches.length ? '✓ تم التنفيذ' : 'لا توجد تطابقات', matches.length ? 'success' : 'info');
    } catch (e) {
      output.innerHTML = '';
      info.textContent = '';
      showStatus(status, 'خطأ في التعبير: ' + e.message, 'error');
    }
  };
  [regexInput, flagsInput, textInput].forEach(el => el.addEventListener('input', run));
};

// ---------- Color Converter ----------
window.initColor = function () {
  const hexInput = $('#hexInput');
  const rInput = $('#rInput'), gInput = $('#gInput'), bInput = $('#bInput');
  const preview = $('#preview');
  const rgbOut = $('#rgbOut');
  const hslOut = $('#hslOut');
  const status = $('#status');

  const hexToRgb = h => {
    h = h.replace('#','').trim();
    if (h.length === 3) h = h.split('').map(c => c+c).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return { r: parseInt(h.slice(0,2),16), g: parseInt(h.slice(2,4),16), b: parseInt(h.slice(4,6),16) };
  };
  const rgbToHex = (r,g,b) => '#' + [r,g,b].map(x => Math.max(0,Math.min(255,+x||0)).toString(16).padStart(2,'0')).join('');
  const rgbToHsl = (r,g,b) => {
    r/=255; g/=255; b/=255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    let h=0, s=0, l=(max+min)/2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d/(2-max-min) : d/(max+min);
      switch (max) {
        case r: h = (g-b)/d + (g<b?6:0); break;
        case g: h = (b-r)/d + 2; break;
        case b: h = (r-g)/d + 4; break;
      }
      h *= 60;
    }
    return { h: Math.round(h), s: Math.round(s*100), l: Math.round(l*100) };
  };

  const applyRgb = (r,g,b) => {
    preview.style.background = `rgb(${r},${g},${b})`;
    rgbOut.textContent = `rgb(${r}, ${g}, ${b})`;
    const hsl = rgbToHsl(r,g,b);
    hslOut.textContent = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
  };

  $('#hexToRgb').onclick = () => {
    const rgb = hexToRgb(hexInput.value);
    if (!rgb) return showStatus(status, 'HEX غير صالح', 'error');
    rInput.value = rgb.r; gInput.value = rgb.g; bInput.value = rgb.b;
    applyRgb(rgb.r, rgb.g, rgb.b);
    showStatus(status, '✓ تم التحويل', 'success');
  };
  $('#rgbToHex').onclick = () => {
    const r = +rInput.value, g = +gInput.value, b = +bInput.value;
    if ([r,g,b].some(v => isNaN(v) || v < 0 || v > 255)) return showStatus(status, 'قيم RGB يجب أن تكون بين 0 و 255', 'error');
    hexInput.value = rgbToHex(r,g,b);
    applyRgb(r,g,b);
    showStatus(status, '✓ تم التحويل', 'success');
  };
  $('#copyHex').onclick = () => copyText(hexInput.value, status);
  $('#copyRgb').onclick = () => copyText(rgbOut.textContent, status);

  hexInput.addEventListener('input', () => {
    const rgb = hexToRgb(hexInput.value);
    if (rgb) { rInput.value=rgb.r; gInput.value=rgb.g; bInput.value=rgb.b; applyRgb(rgb.r,rgb.g,rgb.b); }
  });
  [rInput,gInput,bInput].forEach(el => el.addEventListener('input', () => {
    const r=+rInput.value,g=+gInput.value,b=+bInput.value;
    if ([r,g,b].every(v=>!isNaN(v))) { hexInput.value = rgbToHex(r,g,b); applyRgb(r,g,b); }
  }));

  // initial
  hexInput.value = '#6366f1';
  $('#hexToRgb').click();
};

// ---------- Toast bridge: emit toast when copyText/showStatus fire ----------
(function () {
  if (typeof window === "undefined") return;
  const origCopy = window.copyText || null;
  const t = (k) => (window.DTA_I18N ? window.DTA_I18N.t(k) : k);
  // Wrap showStatus to also fire a toast
  const origShow = window.showStatus;
  if (origShow) {
    window.showStatus = function (el, msg, type) {
      try { if (window.DTA_TOAST) window.DTA_TOAST(msg, type || "info"); } catch (e) {}
      return origShow(el, msg, type);
    };
  }
})();
