// ==================== INTERACTIVE SPOTLIGHT TOUR ====================
const TOUR_STORAGE_KEY = 'prongsai_tour_seen_v2';

const TOUR_FLOWS = {
  donor: [
    {
      selectors: ['#tour-hero'],
      title: 'ยินดีต้อนรับสู่ "โปร่งใส (ProngSai)"',
      desc: 'แพลตฟอร์มรับบริจาคที่ใช้ Slip2Go LINE OA ตรวจสลิปอัตโนมัติ บันทึก Hash Chain และแจ้งผลการใช้เงินกลับเข้าแชท LINE ของคุณโดยตรง'
    },
    {
      selectors: ['#hiw-home-section'],
      title: 'ดู Animation เงิน ฿500 กลายสภาพเป็นอะไร',
      desc: 'กดดูหรือเลื่อนแต่ละขั้นเพื่อเห็นว่าเงิน ฿500 ผ่าน Slip2Go ตรวจสลิป กลายเป็นข้าวสาร ยาสามัญ ค่าขนส่ง และส่งใบเสร็จเข้า LINE คุณยังไง'
    },
    {
      selectors: ['#nav-donor [data-tab="campaigns"]', '#mobile-tabs-donor [data-tab="campaigns"]'],
      title: 'หน้า "บริจาค": เลือกโครงการที่เปิดรับตอนนี้',
      desc: 'กดเมนู "บริจาค" เพื่อเลือกโครงการที่เปิดรับอยู่ตอนนี้ แล้วบริจาคผ่าน PromptPay หรือทดลองส่งสลิปให้ Slip2Go ตรวจใน LINE OA'
    },
    {
      selectors: ['#nav-donor [data-tab="fund-portal"]', '#mobile-tabs-donor [data-tab="fund-portal"]'],
      title: 'หน้า "เบิกจ่าย (เจ้าหน้าที่)": วิธีเบิกผ่าน LINE OA',
      desc: 'ดูวิธีที่เจ้าหน้าที่กองทุนส่งสลิปโอนจ่ายร้านค้าเข้า LINE OA ให้ Slip2Go ตรวจและแจ้งผู้บริจาคทุกคนทันที'
    },
    {
      selectors: ['#nav-donor [data-tab="line-setup"]', '#mobile-tabs-donor [data-tab="line-setup"]'],
      title: 'แท็บขวาสุด: ตั้งค่า Slip2Go LINE OA',
      desc: 'คู่มือตั้งค่าครบ 6 ขั้นตอนตั้งแต่สร้าง LINE OA, เชื่อม Slip2Go (slip2go.com/services/line-oa), Hash Chain จนถึงส่งแจ้งเตือนผู้บริจาค'
    }
  ],
  fund: [
    {
      selectors: ['#fund-withdraw-form'],
      title: '1. เบิกเงินไปจัดซื้อได้สะดวก ไม่ติดขั้นตอนซับซ้อน',
      desc: 'กองทุนที่เปิดโครงการกรอกรายการที่ซื้อ ยอดเงิน และแนบใบเสร็จ/รูปหน้างานแล้วกดบันทึกได้ทันที'
    },
    {
      selectors: ['#fund-withdrawals-list'],
      title: '2. บันทึก Hash Chain และแจ้งเข้า LINE ผู้บริจาคอัตโนมัติ',
      desc: 'ทุกการเบิกจ่ายจะสร้างรหัส Hash Chain และส่งข้อความรายงานเข้าแชท LINE ของผู้บริจาคในโครงการนั้นทันที'
    }
  ]
};

const tourState = {
  active: false,
  mode: 'donor',
  step: 0
};

function findVisibleTarget(selectors) {
  for (const sel of selectors) {
    const els = document.querySelectorAll(sel);
    for (const el of els) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) return el;
    }
  }
  return null;
}

function maybeStartFirstVisitTour() {
  if (localStorage.getItem(TOUR_STORAGE_KEY)) return;
  setTimeout(() => {
    startTour('donor');
  }, 450);
}

function startTour(mode = 'donor') {
  tourState.mode = mode === 'fund' ? 'fund' : 'donor';
  tourState.step = 0;
  tourState.active = true;

  if (tourState.mode === 'donor' && state.activeTab !== 'overview') {
    switchTab('overview');
  } else if (tourState.mode === 'fund' && state.activeTab !== 'fund-portal') {
    switchTab('fund-portal');
  }

  const root = document.getElementById('tour-root');
  if (root) {
    root.classList.remove('hidden');
    root.classList.add('tour-active');
  }
  renderTourStep();
}

function nextTourStep() {
  const steps = TOUR_FLOWS[tourState.mode];
  if (tourState.step >= steps.length - 1) {
    endTour(true);
    return;
  }
  tourState.step += 1;
  renderTourStep();
}

function prevTourStep() {
  if (tourState.step <= 0) return;
  tourState.step -= 1;
  renderTourStep();
}

function endTour(markSeen = true) {
  tourState.active = false;
  if (markSeen) {
    localStorage.setItem(TOUR_STORAGE_KEY, '1');
  }
  const root = document.getElementById('tour-root');
  if (root) {
    root.classList.add('hidden');
    root.classList.remove('tour-active');
  }
}

function renderTourStep() {
  if (!tourState.active) return;
  const steps = TOUR_FLOWS[tourState.mode];
  const current = steps[tourState.step];
  const target = findVisibleTarget(current.selectors);

  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  setTimeout(() => {
    positionTourElements(target, current, steps.length);
  }, 180);
}

function positionTourElements(target, current, total) {
  const spotlight = document.getElementById('tour-spotlight');
  const popover = document.getElementById('tour-popover');
  const badge = document.getElementById('tour-step-badge');
  const title = document.getElementById('tour-title');
  const desc = document.getElementById('tour-desc');
  const prevBtn = document.getElementById('tour-prev-btn');
  const nextBtn = document.getElementById('tour-next-btn');

  if (!spotlight || !popover) return;

  badge.textContent = `ขั้นตอน ${tourState.step + 1}/${total}`;
  title.textContent = current.title;
  desc.textContent = current.desc;
  prevBtn.style.visibility = tourState.step === 0 ? 'hidden' : 'visible';
  nextBtn.innerHTML = tourState.step === total - 1 ? 'เริ่มใช้งานเลย ✓' : 'ถัดไป &rarr;';

  if (target) {
    const r = target.getBoundingClientRect();
    const pad = 8;
    const top = Math.max(8, r.top - pad);
    const left = Math.max(8, r.left - pad);
    const width = Math.min(window.innerWidth - left - 8, r.width + pad * 2);
    const height = Math.min(window.innerHeight - top - 8, r.height + pad * 2);

    spotlight.style.top = `${top}px`;
    spotlight.style.left = `${left}px`;
    spotlight.style.width = `${width}px`;
    spotlight.style.height = `${height}px`;
    spotlight.style.opacity = '1';

    const popW = Math.min(360, window.innerWidth - 24);
    let popLeft = Math.max(12, Math.min(window.innerWidth - popW - 12, left));
    let popTop = top + height + 14;
    if (popTop + 210 > window.innerHeight) {
      popTop = Math.max(12, top - 205);
    }
    popover.style.left = `${popLeft}px`;
    popover.style.top = `${popTop}px`;
  } else {
    spotlight.style.top = '50%';
    spotlight.style.left = '50%';
    spotlight.style.width = '0px';
    spotlight.style.height = '0px';
    popover.style.left = `${Math.max(12, (window.innerWidth - 360) / 2)}px`;
    popover.style.top = '120px';
  }
}

window.addEventListener('resize', () => {
  if (tourState.active) renderTourStep();
});
