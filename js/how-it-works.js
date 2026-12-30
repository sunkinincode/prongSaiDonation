// ==================== INTERACTIVE ฿500 TRANSFORMATION ANIMATION (HOME) ====================
const HIW_STEPS = [
  {
    actor: 'ผู้บริจาค (โอน ฿500 + ส่งสลิปเข้า LINE OA)',
    badge: 'ขั้นตอนที่ 1 / 5',
    packetLabel: '฿500',
    title: '1. คุณโอนเงิน ฿500 แล้วส่งสลิปเข้าแชท LINE OA',
    body: 'ผู้บริจาคโอนเงินเข้าบัญชีพร้อมเพย์ของโครงการ แล้วส่งรูปสลิปเข้าแชท LINE Official Account เพื่อส่งต่อให้บอท Slip2Go ตรวจสอบทันที',
    morphStatus: 'เริ่มโอนเงิน ฿500',
    morphHighlight: false,
    nodeBadges: ['ส่งสลิป ฿500...', 'รอ Slip2Go', 'รอจัดซื้อ', 'รอส่งมอบ', 'รอแจ้งเตือน'],
    lineMessages: [
      {
        sender: 'user',
        text: 'ส่งรูปสลิปโอนเงิน ฿500 ให้โครงการช่วยน้ำท่วมภาคใต้ครับ'
      },
      {
        sender: 'bot',
        title: 'Slip2Go Bot กำลังตรวจสลิป...',
        text: 'กำลังอ่าน QR บนสลิป ฿500 และเช็กกับระบบธนาคาร...',
        tag: 'Slip2Go LINE OA'
      }
    ]
  },
  {
    actor: 'Slip2Go LINE OA + Hash Chain & บัญชีธนาคาร',
    badge: 'ขั้นตอนที่ 2 / 5',
    packetLabel: 'Slip2Go ✓',
    title: '2. Slip2Go ตรวจสลิปจริง บันทึก Hash Chain และเข้าธนาคาร',
    body: 'บอท Slip2Go ตรวจสอบว่าเป็นสลิปจริง ไม่ซ้ำ และยอดเข้าบัญชีโครงการตรง 100% จากนั้นระบบบันทึกลง Hash Chain เพื่อไม่ให้แก้ไขตัวเลขย้อนหลังได้',
    morphStatus: 'Slip2Go ผ่าน & ลง Hash ✓',
    morphHighlight: false,
    nodeBadges: ['ส่งสลิปแล้ว ✓', 'Slip2Go + Hash ✓', 'รอจัดซื้อ', 'รอส่งมอบ', 'รอแจ้งเตือน'],
    lineMessages: [
      {
        sender: 'bot',
        title: '✅ Slip2Go: สลิปถูกต้อง (Verified)',
        text: 'ยอด ฿500 เข้าบัญชี KBank โครงการเรียบร้อย (ไม่พบสลิปซ้ำ)\nบันทึก Hash Chain: 0x8a1f...2c90',
        tag: 'ผ่านการตรวจ ✓'
      }
    ]
  },
  {
    actor: 'กองทุนเปิดโครงการ (เบิกใช้ง่าย)',
    badge: 'ขั้นตอนที่ 3 / 5',
    packetLabel: 'เบิกซื้อของ',
    title: '3. กองทุนเบิกเงินไปจัดซื้อสิ่งของได้สะดวก รวดเร็ว',
    body: 'กองทุนที่เปิดโครงการสามารถเบิกเงินจากบัญชีโครงการไปจัดซื้อสิ่งของช่วยเหลือได้ทันทีโดยไม่ติดขั้นตอนซับซ้อน เพียงแนบรูปใบเสร็จและระบุรายการที่ซื้อในระบบ',
    morphStatus: 'กำลังจัดซื้อสิ่งของ',
    morphHighlight: false,
    nodeBadges: ['โอนแล้ว ✓', 'Hash + ธนาคาร ✓', 'แนบใบเสร็จ ✓', 'รอส่งมอบ', 'รอแจ้งเตือน'],
    lineMessages: [
      {
        sender: 'bot',
        title: 'กองทุนกำลังจัดซื้อสิ่งของ',
        text: 'มูลนิธิร่วมใจฯ เบิกเงินไปจัดซื้อชุดถุงยังชีพและยาสามัญ พร้อมแนบใบเสร็จ Receipt_Makro.jpg ลงใน Hash Chain แล้ว',
        tag: 'บันทึกใบเสร็จแล้ว'
      }
    ]
  },
  {
    actor: 'การแปรสภาพเงินบริจาค ฿500',
    badge: 'ขั้นตอนที่ 4 / 5',
    packetLabel: 'ของจริง 3 อย่าง',
    title: '4. เงิน ฿500 ของคุณกลายสภาพเป็นสิ่งของช่วยเหลือจริง!',
    body: 'ระบบคำนวณสัดส่วนจากใบเสร็จจริงให้เห็นชัดเจนว่าเงิน ฿500 ของคุณกลายเป็น ข้าวสาร-น้ำดื่ม ฿250 + ชุดยาสามัญ ฿150 + ค่าขนส่งเข้าพื้นที่ ฿100 เพื่อส่งถึงมือผู้ประสบภัย',
    morphStatus: '฿500 กลายสภาพเป็นของจริง ✓',
    morphHighlight: true,
    nodeBadges: ['โอนแล้ว ✓', 'Hash + ธนาคาร ✓', 'แนบใบเสร็จ ✓', 'กลายสภาพ ฿500 ✓', 'กำลังส่ง LINE...'],
    lineMessages: [
      {
        sender: 'bot',
        title: 'เงิน ฿500 ของคุณถูกเปลี่ยนเป็น:',
        text: '• ข้าวสาร & น้ำดื่ม (฿250)\n• ชุดยาสามัญ (฿150)\n• ค่าขนส่งหน้างาน (฿100)',
        tag: 'รวม ฿500 ครบถ้วน'
      }
    ]
  },
  {
    actor: 'LINE Official Account (แจ้งผู้บริจาค)',
    badge: 'ขั้นตอนที่ 5 / 5',
    packetLabel: 'ส่งเข้า LINE ✓',
    title: '5. ระบบส่งรายงานเข้าแชท LINE ของคุณทันที!',
    body: 'ผู้บริจาคทุกคนในโครงการจะได้รับข้อความ LINE แจ้งเตือนพร้อมรูปถ่ายหน้างาน ใบเสร็จ และรหัส Hash ยืนยัน ทำให้เห็นกับตาว่าเงิน ฿500 ช่วยเหลือใครไปแล้วบ้าง',
    morphStatus: 'แจ้งเตือนเข้า LINE สำเร็จ ✓',
    morphHighlight: true,
    nodeBadges: ['โอนแล้ว ✓', 'Hash + ธนาคาร ✓', 'แนบใบเสร็จ ✓', 'กลายสภาพ ฿500 ✓', 'แจ้ง LINE แล้ว ✓'],
    lineMessages: [
      {
        sender: 'bot',
        title: 'อัปเดตการใช้เงินโครงการช่วยน้ำท่วม',
        text: 'เงิน ฿500 ของคุณถูกนำไปส่งมอบถุงยังชีพและยาสามัญให้ครอบครัวผู้ประสบภัยที่ อ.หาดใหญ่ เรียบร้อยแล้ว!\nใบเสร็จ: Receipt_Makro.jpg\nHash: 0x4d3b...9e12',
        tag: 'ส่งมอบสำเร็จ ✓'
      }
    ]
  }
];

const hiwState = {
  step: 0,
  playing: false,
  speed: 1,
  timer: null
};

function initHowItWorks() {
  renderHiwStep();
  if (typeof state !== 'undefined' && state.activeTab === 'overview') {
    onEnterHowItWorks();
  }
}

function onEnterHowItWorks() {
  hiwState.playing = true;
  renderHiwStep();
  scheduleHiwNext();
}

function onLeaveHowItWorks() {
  hiwState.playing = false;
  if (hiwState.timer) {
    clearTimeout(hiwState.timer);
    hiwState.timer = null;
  }
  updateHiwPlayBtn();
}

function hiwGoToStep(idx) {
  hiwState.step = Math.max(0, Math.min(HIW_STEPS.length - 1, idx));
  renderHiwStep();
  if (hiwState.playing) scheduleHiwNext();
}

function hiwNext() {
  hiwState.step = hiwState.step >= HIW_STEPS.length - 1 ? 0 : hiwState.step + 1;
  renderHiwStep();
  if (hiwState.playing) scheduleHiwNext();
}

function hiwPrev() {
  hiwState.step = hiwState.step <= 0 ? HIW_STEPS.length - 1 : hiwState.step - 1;
  renderHiwStep();
  if (hiwState.playing) scheduleHiwNext();
}

function hiwReset() {
  hiwState.step = 0;
  renderHiwStep();
  if (hiwState.playing) scheduleHiwNext();
}

function hiwTogglePlay() {
  hiwState.playing = !hiwState.playing;
  updateHiwPlayBtn();
  if (hiwState.playing) {
    scheduleHiwNext();
  } else if (hiwState.timer) {
    clearTimeout(hiwState.timer);
    hiwState.timer = null;
  }
}

function hiwSetSpeed(mult) {
  hiwState.speed = mult || 1;
  if (hiwState.playing) scheduleHiwNext();
}

function scheduleHiwNext() {
  if (hiwState.timer) clearTimeout(hiwState.timer);
  if (!hiwState.playing) return;
  const delay = Math.round(3200 / hiwState.speed);
  hiwState.timer = setTimeout(() => {
    hiwNext();
  }, delay);
}

function updateHiwPlayBtn() {
  const btn = document.getElementById('anim-play-btn');
  if (!btn) return;
  btn.innerHTML = hiwState.playing
    ? '<i data-lucide="pause" class="w-3.5 h-3.5"></i><span>หยุดชั่วคราว</span>'
    : '<i data-lucide="play" class="w-3.5 h-3.5"></i><span>เล่นอัตโนมัติ</span>';
  if (window.lucide) lucide.createIcons();
}

function renderHiwStep() {
  const stepData = HIW_STEPS[hiwState.step];

  for (let i = 0; i < 5; i++) {
    const node = document.getElementById(`hiw-node-${i}`);
    const badge = document.getElementById(`hiw-badge-${i}`);
    if (!node || !badge) continue;

    node.classList.remove('hiw-node-active', 'hiw-node-done');
    if (i === hiwState.step) {
      node.classList.add('hiw-node-active');
    } else if (i < hiwState.step) {
      node.classList.add('hiw-node-done');
    }

    badge.textContent = stepData.nodeBadges[i] || '';
    badge.className = 'mt-3 pt-2 border-t border-slate-100 text-[11px] font-semibold ' + (
      i === hiwState.step ? 'text-teal-700' :
      i < hiwState.step ? 'text-emerald-700' : 'text-slate-400'
    );
  }

  // Moving packet position
  const packet = document.getElementById('hiw-packet');
  const packetLabel = document.getElementById('hiw-packet-label');
  const activeNode = document.getElementById(`hiw-node-${hiwState.step}`);
  if (packet && activeNode && packetLabel) {
    packetLabel.textContent = stepData.packetLabel;
    packet.className = `hiw-packet hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs font-bold shadow-md z-20 pointer-events-none absolute ${hiwState.step === 4 ? 'line-brand-bg' : 'bg-teal-600'}`;
    const targetLeft = activeNode.offsetLeft + Math.max(12, activeNode.offsetWidth / 2 - 42);
    const targetTop = Math.max(6, activeNode.offsetTop - 10);
    packet.style.left = targetLeft + 'px';
    packet.style.top = targetTop + 'px';
  }

  // Progress bar
  const bar = document.getElementById('hiw-progress-bar');
  if (bar) {
    bar.style.width = `${((hiwState.step + 1) / 5) * 100}%`;
  }

  // Step pills
  const pillsEl = document.getElementById('hiw-step-pills');
  if (pillsEl) {
    pillsEl.innerHTML = HIW_STEPS.map((_, i) => `
      <button onclick="hiwGoToStep(${i})" class="w-6 h-6 rounded-full text-[11px] font-bold transition-all ${
        i === hiwState.step
          ? 'bg-teal-600 text-white scale-110'
          : i < hiwState.step
            ? 'bg-emerald-100 text-emerald-800'
            : 'bg-white border border-teal-200 text-teal-700'
      }">${i + 1}</button>
    `).join('');
  }

  // Narration
  const nBadge = document.getElementById('hiw-narration-badge');
  const nActor = document.getElementById('hiw-narration-actor');
  const nTitle = document.getElementById('hiw-narration-title');
  const nBody = document.getElementById('hiw-narration-body');
  if (nBadge) nBadge.textContent = stepData.badge;
  if (nActor) nActor.textContent = stepData.actor;
  if (nTitle) nTitle.textContent = stepData.title;
  if (nBody) nBody.textContent = stepData.body;

  // Morph Box highlight
  const morphBox = document.getElementById('hiw-morph-box');
  const morphStatus = document.getElementById('hiw-morph-status');
  if (morphBox && morphStatus) {
    morphBox.classList.toggle('hiw-morph-active', !!stepData.morphHighlight);
    morphStatus.textContent = stepData.morphStatus;
    morphStatus.className = stepData.morphHighlight
      ? 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800'
      : 'px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-50 text-teal-700';
  }

  // Light LINE OA Chat Preview
  const lineEl = document.getElementById('hiw-line-preview');
  if (lineEl) {
    lineEl.innerHTML = stepData.lineMessages.map(m => {
      if (m.sender === 'user') {
        return `
          <div class="flex justify-end">
            <div class="max-w-[85%] px-3.5 py-2 rounded-2xl rounded-tr-sm bg-[#A7F3D0] text-slate-800 font-medium shadow-sm">
              ${m.text}
            </div>
          </div>
        `;
      }
      return `
        <div class="flex justify-start">
          <div class="max-w-[92%] rounded-2xl rounded-tl-sm bg-white border border-emerald-100 p-3.5 shadow-sm space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-slate-800">${m.title}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 shrink-0">${m.tag}</span>
            </div>
            <div class="text-slate-600 whitespace-pre-line leading-relaxed">${m.text}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  updateHiwPlayBtn();
  if (window.lucide) lucide.createIcons();
}
