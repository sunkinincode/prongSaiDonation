    // ==================== CONFIG & LOCAL STORAGE ====================
    const STORAGE_KEY = 'prongsai_donation_data_v2';

    function saveState() {
      try {
        const dataToSave = {
          campaigns: state.campaigns,
          ledger: state.ledger,
          fundWithdrawals: state.fundWithdrawals,
          lineSetup: state.lineSetup,
          user: state.user,
          updatedAt: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
      } catch (err) {
        console.warn('ไม่สามารถบันทึกข้อมูลลง localStorage ได้:', err);
      }
    }

    function safeIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.campaigns) && parsed.campaigns.length > 0) {
          const defaultsById = Object.fromEntries(state.campaigns.map(c => [c.id, c]));
          state.campaigns = parsed.campaigns.map(c => ({ ...(defaultsById[c.id] || {}), ...c }));
          if (Array.isArray(parsed.ledger)) state.ledger = parsed.ledger;
          if (Array.isArray(parsed.fundWithdrawals)) state.fundWithdrawals = parsed.fundWithdrawals;
          if (parsed.lineSetup) state.lineSetup = { ...state.lineSetup, ...parsed.lineSetup };
          if (parsed.user) state.user = parsed.user;
          return true;
        }
      } catch (err) {
        console.warn('ไม่สามารถโหลดข้อมูลจาก localStorage ได้:', err);
      }
      return false;
    }

    function resetDemoData() {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('prongsai_tour_seen_v2');
      showToast('ล้างข้อมูลที่บันทึกไว้แล้ว กำลังโหลดข้อมูลเริ่มต้นใหม่...');
      setTimeout(() => location.reload(), 600);
    }

    function refreshAllViews() {
      updateRoleUI();
      renderCampaigns();
      renderHistory();
      renderLineSetup();
      renderFundPortal();
      safeIcons();
    }

    // ==================== STATE ====================
    const state = {
      viewMode: 'donor', // 'donor' | 'fund'
      activeTab: 'overview',
      selectedCampaignId: 'C1',
      donationAmount: 500,
      eDonationEnabled: false,
      user: {
        loggedIn: true,
        role: 'donor', // 'donor' | 'fund'
        name: 'คุณสมชาย ใจดี',
        maskedId: '1-9099-xxxxx-xx-x'
      },
      campaigns: [
        {
          id: 'C1',
          title: 'เร่งช่วยเหลือผู้ประสบภัยน้ำท่วมภาคใต้ (อ.หาดใหญ่ และใกล้เคียง)',
          org: 'มูลนิธิร่วมใจบรรเทาสาธารณภัย',
          purpose: 'บรรเทาภัยพิบัติ',
          location: 'อ.หาดใหญ่ จ.สงขลา',
          goal: 3000000,
          raised: 2450000,
          impact500: 'ข้าวสาร-น้ำดื่ม ฿250 + ยาสามัญ ฿150 + ขนส่งหน้างาน ฿100',
          image: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=900&q=80'
        },
        {
          id: 'C2',
          title: 'โครงการอาหารกลางวันเด็กนักเรียนบนดอย (จ.เชียงราย)',
          org: 'มูลนิธิเพื่อการศึกษาและเยาวชน',
          purpose: 'การศึกษาและอาหาร',
          location: 'อ.แม่ฟ้าหลวง จ.เชียงราย',
          goal: 1200000,
          raised: 860000,
          impact500: 'วัตถุดิบอาหารกลางวันที่มีโภชนาการครบ 5 หมู่ จำนวน 20 มื้อ',
          image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80'
        },
        {
          id: 'C3',
          title: 'จัดซื้อเครื่องมือแพทย์ฉุกเฉินให้โรงพยาบาลชุมชน',
          org: 'มูลนิธิสาธารณสุขไทย',
          purpose: 'การแพทย์ฉุกเฉิน',
          location: 'โรงพยาบาลชุมชน 5 แห่ง',
          goal: 5000000,
          raised: 3120000,
          impact500: 'สมทบทุนชุดปฐมพยาบาลฉุกเฉินและเวชภัณฑ์ช่วยชีวิต 2 ชุด',
          image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80'
        },
        {
          id: 'C4',
          title: 'ฟื้นฟูป่าชายเลนและชุมชนชายฝั่ง (จ.สงขลา)',
          org: 'มูลนิธิอนุรักษ์ธรรมชาติและสิ่งแวดล้อม',
          purpose: 'สิ่งแวดล้อม',
          location: 'ทะเลสาบสงขลา จ.สงขลา',
          goal: 800000,
          raised: 540000,
          impact500: 'กล้าไม้โกงกาง 25 ต้น พร้อมค่าจ้างชาวบ้านดูแลตลอด 1 ปี',
          image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80'
        }
      ],
      ledger: [
        {
          id: 'TX-205',
          campaignId: 'C1',
          time: '29 ธ.ค. 69 • 15:10',
          type: 'donation',
          actor: 'คุณสมชาย ใจดี',
          detail: 'เร่งช่วยเหลือผู้ประสบภัยน้ำท่วมภาคใต้ (PromptPay)',
          amount: 1000,
          eDonation: true,
          mine: true,
          hash: '0x3a9f8c2b1d4e7f6a5c8b9d0e1f2a3b4c5d6e7f8a'
        },
        {
          id: 'TX-204',
          campaignId: 'C2',
          time: '28 ธ.ค. 69 • 10:20',
          type: 'donation',
          actor: 'คุณสมชาย ใจดี',
          detail: 'โครงการอาหารกลางวันเด็กนักเรียนบนดอย (PromptPay)',
          amount: 500,
          eDonation: true,
          mine: true,
          hash: '0x8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c'
        }
      ],
      fundWithdrawals: [
        {
          id: 'WD-102',
          campaignId: 'C1',
          time: '29 ธ.ค. 69 • 17:45',
          item: 'จัดซื้อชุดถุงยังชีพ อาหารแห้ง และน้ำดื่ม 500 ชุด',
          vendor: 'แม็คโคร สาขาหาดใหญ่',
          amount: 175000,
          receipt: 'Receipt_Makro_500sets.jpg',
          prevHash: '0x3a9f8c2b1d4e7f6a5c8b9d0e1f2a3b4c5d6e7f8a',
          hash: '0x9d2c4f8a1b3e7c6d5a4f2e1b9c8d7a6e5f4b3c2a',
          lineNotified: true
        },
        {
          id: 'WD-101',
          campaignId: 'C2',
          time: '28 ธ.ค. 69 • 14:20',
          item: 'ซื้อข้าวสาร ผักสด และไข่ไก่จากสหกรณ์ชุมชน',
          vendor: 'สหกรณ์การเกษตรแม่ฟ้าหลวง',
          amount: 42000,
          receipt: 'Invoice_SchoolLunch_Dec.jpg',
          prevHash: '0x8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c',
          hash: '0x2c8a7b6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b',
          lineNotified: true
        }
      ],
      lineSetup: {
        stepsDone: [true, true, false, false, false, false],
        channelId: '2005481920',
        liffId: '2005481920-Pr0ngSa1',
        webhookUrl: 'https://api.prongsai.th/v1/line/webhook',
        promptpayId: '0994000123456',
        slip2goUrl: 'https://api.prongsai.th/v1/slip2go/callback',
        slipProvider: 'Slip2Go',
        bankName: 'KBANK',
        bankAcc: '012-3-45678-9',
        lastSim: {
          campaignId: 'C1',
          item: 'จัดซื้อชุดถุงยังชีพและน้ำดื่ม 500 ชุด',
          amount: 175000,
          receipt: 'Receipt_Makro_500sets.jpg',
          hash: '0x9d2c4f8a1b3e7c6d5a4f2e1b9c8d7a6e5f4b3c2a'
        }
      }
    };

    // ==================== HELPERS ====================
    const fmt = (n) => '฿' + Number(n).toLocaleString('th-TH');
    const shortHash = (h) => h && h.length > 14 ? h.slice(0, 8) + '...' + h.slice(-6) : h;
    const genHash = () => {
      const c = '0123456789abcdef';
      let s = '0x';
      for (let i = 0; i < 40; i++) s += c[Math.floor(Math.random() * 16)];
      return s;
    };
    const maskThaiId = (id) => {
      const clean = (id || '').replace(/\D/g, '');
      if (clean.length < 6) return '1-9099-xxxxx-xx-x';
      return `${clean[0]}-${clean.slice(1, 5)}-xxxxx-xx-x`;
    };

    let toastTimer;
    function showToast(msg, isError = false) {
      const t = document.getElementById('toast');
      const m = document.getElementById('toast-message');
      const icon = document.getElementById('toast-icon');
      if (!t || !m || !icon) return;
      m.textContent = msg;
      t.className = `fixed bottom-6 right-6 z-[70] flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm shadow-xl max-w-sm border ${
        isError ? 'bg-rose-600 text-white border-rose-400/40' : 'bg-teal-700 text-white border-teal-500/30'
      }`;
      icon.setAttribute('data-lucide', isError ? 'alert-circle' : 'check-circle-2');
      icon.className = `w-4 h-4 shrink-0 ${isError ? 'text-rose-100' : 'text-emerald-200'}`;
      safeIcons();
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { t.classList.add('hidden'); t.classList.remove('flex'); }, 3500);
    }

    function copyText(text, msg = 'คัดลอกเรียบร้อย') {
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
      showToast(msg);
    }

    // ==================== AUTH & ROLE SWITCHING ====================
    function openAuthDrawer(tab = 'login') {
      switchAuthTab(tab);
      const d = document.getElementById('auth-drawer');
      if (!d) return;
      d.classList.remove('drawer-hidden', 'pointer-events-none');
      d.classList.add('drawer-open');
      safeIcons();
    }
    function closeAuthDrawer() {
      const d = document.getElementById('auth-drawer');
      if (!d) return;
      d.classList.add('drawer-hidden', 'pointer-events-none');
      d.classList.remove('drawer-open');
    }
    function switchAuthTab(tab) {
      const isLogin = tab === 'login';
      document.getElementById('auth-form-login')?.classList.toggle('hidden', !isLogin);
      document.getElementById('auth-form-register')?.classList.toggle('hidden', isLogin);
      const lTab = document.getElementById('auth-tab-login');
      const rTab = document.getElementById('auth-tab-register');
      if (lTab) {
        lTab.className = isLogin
          ? 'pb-3 text-sm font-semibold border-b-2 border-teal-600 text-teal-800'
          : 'pb-3 text-sm font-medium border-b-2 border-transparent text-slate-500 hover:text-teal-800';
      }
      if (rTab) {
        rTab.className = !isLogin
          ? 'pb-3 text-sm font-semibold border-b-2 border-teal-600 text-teal-800'
          : 'pb-3 text-sm font-medium border-b-2 border-transparent text-slate-500 hover:text-teal-800';
      }
    }
    function quickLogin(role, name) {
      state.user.loggedIn = true;
      state.user.role = role;
      state.user.name = name;
      closeAuthDrawer();
      switchViewMode(role === 'fund' ? 'fund' : 'donor');
      saveState();
      showToast(`สลับบัญชีเป็น "${name}" แล้ว`);
    }
    function submitAuthForm(mode) {
      if (mode === 'register') {
        const name = document.getElementById('reg-name')?.value.trim() || 'สมาชิกใหม่';
        const role = document.getElementById('reg-role')?.value || 'donor';
        quickLogin(role, name);
      } else {
        const email = document.getElementById('login-email')?.value.trim() || 'คุณสมชาย ใจดี';
        quickLogin('donor', email.includes('@') ? 'คุณสมชาย ใจดี' : email);
      }
    }

    function switchViewMode(mode) {
      state.viewMode = mode === 'fund' ? 'fund' : 'donor';
      const isFund = state.viewMode === 'fund';
      if (isFund && state.user.role === 'donor') {
        state.user.role = 'fund';
        state.user.name = 'มูลนิธิร่วมใจบรรเทาสาธารณภัย';
      } else if (!isFund && state.user.role !== 'donor') {
        state.user.role = 'donor';
        state.user.name = 'คุณสมชาย ใจดี';
      }

      const navDonor = document.getElementById('nav-donor');
      const navAdmin = document.getElementById('nav-admin');
      if (navDonor) {
        navDonor.className = !isFund
          ? 'hidden lg:flex order-3 w-full items-center justify-center gap-2 h-12 border-t border-slate-100'
          : 'hidden';
      }
      if (navAdmin) {
        navAdmin.className = isFund
          ? 'hidden lg:flex order-3 w-full items-center justify-center gap-2 h-12 border-t border-slate-100'
          : 'hidden';
      }

      document.getElementById('mobile-tabs-donor')?.classList.toggle('hidden', isFund);
      document.getElementById('mobile-tabs-donor')?.classList.toggle('flex', !isFund);
      document.getElementById('mobile-tabs-admin')?.classList.toggle('hidden', !isFund);
      document.getElementById('mobile-tabs-admin')?.classList.toggle('flex', isFund);

      const brandBox = document.getElementById('brand-logo-box');
      if (brandBox) {
        brandBox.className = `w-8 h-8 rounded-lg flex items-center justify-center text-white transition-colors ${isFund ? 'bg-sky-600' : 'bg-teal-600'}`;
      }

      updateRoleUI();
      switchTab(isFund ? 'fund-portal' : 'overview');
      renderFundPortal();
      safeIcons();
    }

    function updateRoleUI() {
      const btnLabel = document.getElementById('auth-btn-label');
      const bar = document.getElementById('role-context-bar');
      const barDesc = document.getElementById('role-bar-desc');
      if (btnLabel) btnLabel.textContent = state.user.name.split(' ')[0];

      if (bar && barDesc) {
        if (state.viewMode === 'fund') {
          bar.classList.remove('hidden');
          barDesc.innerHTML = `<strong>${state.user.name}</strong> — เบิกเงินไปจัดซื้อสิ่งของและส่งแจ้งเตือนเข้า LINE ผู้บริจาคได้ทันที`;
        } else {
          bar.classList.add('hidden');
        }
      }
    }

    // ==================== NAVIGATION ====================
    function switchTab(tab) {
      if (state.activeTab === 'overview' && tab !== 'overview' && typeof onLeaveHowItWorks === 'function') {
        onLeaveHowItWorks();
      }

      state.activeTab = tab;
      document.querySelectorAll('.tab-section').forEach(s => s.classList.add('hidden'));
      const sectionEl = document.getElementById('tab-' + tab);
      if (sectionEl) sectionEl.classList.remove('hidden');

      document.querySelectorAll('.nav-tab').forEach(b => {
        const active = b.dataset.tab === tab;
        b.classList.toggle('border-teal-600', active);
        b.classList.toggle('text-teal-800', active);
        b.classList.toggle('border-transparent', !active);
        b.classList.toggle('text-slate-500', !active);
      });
      document.querySelectorAll('.nav-tab-mobile').forEach(b => {
        const active = b.dataset.tab === tab;
        b.classList.toggle('border-teal-600', active);
        b.classList.toggle('text-teal-700', active);
        b.classList.toggle('font-semibold', active);
        b.classList.toggle('border-transparent', !active);
        b.classList.toggle('text-slate-500', !active);
      });

      if (tab === 'overview' && typeof onEnterHowItWorks === 'function') onEnterHowItWorks();
      if (tab === 'campaigns') renderCampaigns();
      if (tab === 'history') renderHistory();
      if (tab === 'line-setup') renderLineSetup();
      if (tab === 'fund-portal') renderFundPortal();

      window.scrollTo({ top: 0, behavior: 'smooth' });
      safeIcons();
    }

    // ==================== CAMPAIGNS (CLEAN ACTIVE CARDS ONLY) ====================
    function renderCampaigns() {
      const grid = document.getElementById('campaigns-grid');
      if (!grid) return;
      grid.innerHTML = state.campaigns.map(c => {
        const pct = Math.min(100, Math.round((c.raised / c.goal) * 100));
        return `
          <article class="rounded-2xl border border-teal-100 bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-teal-300 transition-all flex flex-col">
            <div class="aspect-[16/9] w-full overflow-hidden bg-teal-50 relative">
              <img src="${c.image}" alt="${c.title}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/900x506/f0fdfa/0f766e?text=ProngSai'" />
              <div class="absolute top-3 left-3">
                <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-teal-800 border border-teal-100 backdrop-blur">${c.purpose}</span>
              </div>
            </div>
            <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div class="text-xs text-teal-700 font-medium">${c.org} &bull; ${c.location}</div>
                <h3 class="text-lg font-bold text-slate-800 mt-1 leading-snug">${c.title}</h3>
                <div class="mt-3 p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-900">
                  <strong>฿500 ช่วยอะไรได้บ้าง:</strong> ${c.impact500}
                </div>
              </div>
              <div>
                <div class="flex items-end justify-between text-xs mb-1.5">
                  <span class="font-bold text-teal-800 text-sm tabular-nums">${fmt(c.raised)}</span>
                  <span class="text-slate-500 tabular-nums">เป้าหมาย ${fmt(c.goal)} (${pct}%)</span>
                </div>
                <div class="w-full h-2 bg-teal-50 rounded-full overflow-hidden border border-teal-100">
                  <div class="h-full bg-teal-600 rounded-full" style="width:${pct}%"></div>
                </div>
                <button onclick="openDonationDrawer('${c.id}')" class="btn-press mt-4 w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors">
                  <i data-lucide="heart-handshake" class="w-4 h-4"></i>
                  <span>บริจาคให้โครงการนี้</span>
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    // ==================== DONATION DRAWER ====================
    function openDonationDrawer(campId) {
      state.selectedCampaignId = campId || 'C1';
      const sel = document.getElementById('donate-campaign-select');
      if (sel) {
        sel.innerHTML = state.campaigns.map(c =>
          `<option value="${c.id}" ${c.id === state.selectedCampaignId ? 'selected' : ''}>${c.title}</option>`
        ).join('');
      }
      backToStep1();
      switchPaymentChannel('promptpay');
      updateLinePreview();
      const chatBox = document.getElementById('line-slip2go-chat');
      if (chatBox) chatBox.innerHTML = '';
      const d = document.getElementById('donation-drawer');
      if (!d) return;
      d.classList.remove('drawer-hidden', 'pointer-events-none');
      d.classList.add('drawer-open');
      safeIcons();
    }
    function closeDonationDrawer() {
      const d = document.getElementById('donation-drawer');
      if (!d) return;
      d.classList.add('drawer-hidden', 'pointer-events-none');
      d.classList.remove('drawer-open');
    }
    function switchPaymentChannel(channel) {
      const isLine = channel === 'line';
      document.getElementById('pay-panel-promptpay')?.classList.toggle('hidden', isLine);
      document.getElementById('pay-panel-line')?.classList.toggle('hidden', !isLine);
      const ppTab = document.getElementById('pay-tab-promptpay');
      const lnTab = document.getElementById('pay-tab-line');
      if (ppTab && lnTab) {
        ppTab.className = !isLine
          ? 'py-2 px-2.5 rounded-lg text-xs font-semibold bg-white text-teal-800 shadow-sm transition-all'
          : 'py-2 px-2.5 rounded-lg text-xs font-medium text-slate-600 hover:text-teal-800 transition-all';
        lnTab.className = isLine
          ? 'py-2 px-2.5 rounded-lg text-xs font-semibold bg-white text-emerald-700 shadow-sm flex items-center justify-center gap-1.5 transition-all'
          : 'py-2 px-2.5 rounded-lg text-xs font-medium text-slate-600 hover:text-emerald-700 flex items-center justify-center gap-1.5 transition-all';
      }
      updateLinePreview();
    }
    function updateLinePreview() {
      const sel = document.getElementById('donate-campaign-select');
      const camp = state.campaigns.find(c => c.id === sel?.value);
      const campEl = document.getElementById('line-preview-camp');
      const amtEl = document.getElementById('line-preview-amt');
      if (campEl) campEl.textContent = camp ? camp.title : 'โครงการบริจาค';
      if (amtEl) amtEl.textContent = fmt(state.donationAmount || 0);
    }
    function simulateSlip2GoTest(mode) {
      if (state.donationAmount < 1) { showToast('กรุณาระบุจำนวนเงินที่ถูกต้อง', true); return; }
      const chatEl = document.getElementById('line-slip2go-chat');
      const amt = fmt(state.donationAmount);
      if (chatEl) {
        if (mode === 'duplicate') {
          chatEl.innerHTML = `
            <div class="flex justify-end"><div class="px-3 py-1.5 rounded-2xl rounded-tr-sm bg-[#A7F3D0] text-slate-800 font-medium">[ส่งรูปสลิปเดิม ${amt}]</div></div>
            <div class="flex justify-start">
              <div class="rounded-2xl rounded-tl-sm bg-amber-50 border border-amber-200 p-3 text-amber-900 space-y-1 shadow-sm">
                <div class="font-bold">⚠️ Slip2Go: ตรวจพบสลิปซ้ำ!</div>
                <div>สลิปนี้เคยถูกใช้บันทึกยอดไปแล้ว ระบบปฏิเสธการบันทึกซ้ำอัตโนมัติ (ไม่หักเครดิต Slip2Go)</div>
              </div>
            </div>
          `;
          showToast('Slip2Go ตรวจพบสลิปซ้ำ! ปฏิเสธการบันทึกซ้ำแล้ว', true);
          return;
        }
        if (mode === 'fake') {
          chatEl.innerHTML = `
            <div class="flex justify-end"><div class="px-3 py-1.5 rounded-2xl rounded-tr-sm bg-[#A7F3D0] text-slate-800 font-medium">[ส่งรูปสลิปต้องสงสัย ${amt}]</div></div>
            <div class="flex justify-start">
              <div class="rounded-2xl rounded-tl-sm bg-rose-50 border border-rose-200 p-3 text-rose-900 space-y-1 shadow-sm">
                <div class="font-bold">❌ Slip2Go: สลิปไม่ถูกต้อง / บัญชีไม่ตรง!</div>
                <div>ไม่พบข้อมูลธุรกรรมในระบบธนาคาร หรือบัญชีผู้รับไม่ตรงกับบัญชีโครงการ</div>
              </div>
            </div>
          `;
          showToast('Slip2Go ตรวจพบสลิปปลอมหรือไม่ตรงบัญชีโครงการ!', true);
          return;
        }
        chatEl.innerHTML = `
          <div class="flex justify-end"><div class="px-3 py-1.5 rounded-2xl rounded-tr-sm bg-[#A7F3D0] text-slate-800 font-medium">[ส่งรูปสลิปโอนเงิน ${amt}]</div></div>
          <div class="flex justify-start">
            <div class="rounded-2xl rounded-tl-sm bg-white border border-emerald-200 p-3 text-emerald-900 space-y-1 shadow-sm">
              <div class="font-bold">✅ Slip2Go: สลิปถูกต้อง (Verified)</div>
              <div>ตรวจสอบกับธนาคารสำเร็จ ยอด ${amt} เข้าบัญชีโครงการจริง กำลังบันทึกลง Hash Chain...</div>
            </div>
          </div>
        `;
      }
      setTimeout(() => {
        simulatePaymentSuccess('LINE OA + Slip2Go Verified');
      }, 650);
    }

    function simulateLinePaymentSuccess() {
      simulateSlip2GoTest('valid');
    }
    function selectAmount(amt) {
      state.donationAmount = amt;
      const custom = document.getElementById('custom-amount');
      if (custom) custom.value = amt;
      document.querySelectorAll('.amt-btn').forEach(b => {
        const active = parseInt(b.textContent.replace(/\D/g, ''), 10) === amt;
        b.className = active
          ? 'amt-btn py-2.5 rounded-lg border border-teal-600 bg-teal-50 text-teal-800 text-sm font-semibold tabular-nums'
          : 'amt-btn py-2.5 rounded-lg border border-slate-200 text-sm font-semibold tabular-nums hover:border-teal-600';
      });
      updateLinePreview();
    }
    function toggleEDonation() {
      state.eDonationEnabled = !state.eDonationEnabled;
      document.getElementById('edonation-toggle')?.classList.toggle('bg-teal-600', state.eDonationEnabled);
      document.getElementById('edonation-toggle')?.classList.toggle('bg-slate-200', !state.eDonationEnabled);
      document.getElementById('edonation-knob')?.classList.toggle('translate-x-6', state.eDonationEnabled);
      document.getElementById('edonation-knob')?.classList.toggle('translate-x-1', !state.eDonationEnabled);
      document.getElementById('thai-id-field')?.classList.toggle('hidden', !state.eDonationEnabled);
    }
    function goToQRStep() {
      if (state.donationAmount < 1) { showToast('กรุณาระบุจำนวนเงินที่ถูกต้อง', true); return; }
      const qrAmt = document.getElementById('qr-amount-display');
      if (qrAmt) qrAmt.textContent = fmt(state.donationAmount) + '.00';
      document.getElementById('donate-step-1')?.classList.add('hidden');
      document.getElementById('donate-step-2')?.classList.remove('hidden');
      document.getElementById('donate-step-3')?.classList.add('hidden');
    }
    function backToStep1() {
      document.getElementById('donate-step-1')?.classList.remove('hidden');
      document.getElementById('donate-step-2')?.classList.add('hidden');
      document.getElementById('donate-step-3')?.classList.add('hidden');
    }
    function simulatePaymentSuccess(channelLabel = 'PromptPay') {
      const campId = document.getElementById('donate-campaign-select')?.value || state.selectedCampaignId;
      const camp = state.campaigns.find(c => c.id === campId);
      const amount = state.donationAmount;
      const hash = genHash();
      const rawId = document.getElementById('thai-id-input')?.value.trim() || '';
      if (rawId) state.user.maskedId = maskThaiId(rawId);

      if (camp) camp.raised += amount;
      state.ledger.unshift({
        id: 'TX-' + Date.now(),
        campaignId: campId,
        time: 'เมื่อสักครู่',
        type: 'donation',
        actor: state.user.name,
        detail: `${camp ? camp.title : 'บริจาคเข้ากองกลาง'} (${channelLabel})`,
        amount,
        eDonation: state.eDonationEnabled,
        mine: true,
        hash
      });

      const recAmt = document.getElementById('receipt-amount');
      const recPdpa = document.getElementById('receipt-pdpa');
      const rh = document.getElementById('receipt-hash');
      if (recAmt) recAmt.textContent = fmt(amount) + '.00';
      if (recPdpa) recPdpa.textContent = state.eDonationEnabled ? state.user.maskedId : 'ไม่ใช้สิทธิ์ e-Donation';
      if (rh) {
        rh.textContent = shortHash(hash);
        rh.dataset.full = hash;
      }

      document.getElementById('donate-step-1')?.classList.add('hidden');
      document.getElementById('donate-step-2')?.classList.add('hidden');
      document.getElementById('donate-step-3')?.classList.remove('hidden');

      saveState();
      refreshAllViews();
      showToast('บริจาคสำเร็จ! บันทึก Hash Chain และยอดโครงการเรียบร้อยแล้ว');
      safeIcons();
    }

    // ==================== HISTORY ====================
    function renderHistory() {
      const userLabel = document.getElementById('history-user-label');
      const maskedEl = document.getElementById('hist-masked-id');
      const totalEl = document.getElementById('hist-total');
      const countEl = document.getElementById('hist-count');
      const listEl = document.getElementById('history-list');
      if (!listEl) return;

      if (userLabel) userLabel.textContent = state.user.name;
      if (maskedEl) maskedEl.textContent = state.user.maskedId;

      const mine = state.ledger.filter(tx => tx.mine);
      const total = mine.reduce((s, tx) => s + tx.amount, 0);
      if (totalEl) totalEl.textContent = fmt(total);
      if (countEl) countEl.textContent = mine.length + ' ครั้ง';

      listEl.innerHTML = mine.length ? mine.map(tx => {
        const updates = state.fundWithdrawals.filter(w => w.campaignId === tx.campaignId);
        const latest = updates[0];
        return `
          <div class="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-sm font-bold text-slate-800">${tx.detail}</span>
                ${tx.eDonation ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-teal-50 text-teal-800 border border-teal-200">e-Donation</span>' : ''}
              </div>
              <div class="text-xs text-slate-500 mt-1">${tx.time} &bull; Hash: <code class="font-mono text-teal-700">${shortHash(tx.hash)}</code></div>
              ${latest ? `
                <div class="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800">
                  <span class="w-1.5 h-1.5 rounded-full line-brand-bg"></span>
                  <span>อัปเดตล่าสุดใน LINE: กองทุน${latest.item} (${fmt(latest.amount)})</span>
                </div>
              ` : ''}
            </div>
            <div class="text-right shrink-0">
              <div class="text-base font-bold text-teal-800 tabular-nums">${fmt(tx.amount)}</div>
            </div>
          </div>
        `;
      }).join('') : '<div class="py-12 text-center text-sm text-slate-500">ยังไม่มีประวัติการบริจาคของคุณ</div>';
    }

    // ==================== LINE OA SETUP & SIMULATOR ====================
    function renderLineSetup() {
      const doneArr = state.lineSetup.stepsDone || [true, true, false, false, false, false];
      const doneCount = doneArr.filter(Boolean).length;
      const pct = Math.round((doneCount / 6) * 100);

      const progText = document.getElementById('ls-progress-text');
      const progBar = document.getElementById('ls-progress-bar');
      if (progText) progText.textContent = `${doneCount} / 6 ขั้นตอน`;
      if (progBar) progBar.style.width = `${pct}%`;

      for (let i = 0; i < 6; i++) {
        const cb = document.getElementById(`ls-check-${i}`);
        if (cb) cb.checked = !!doneArr[i];
      }

      const setVal = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.value = val; };
      setVal('ls-channel-id', state.lineSetup.channelId);
      setVal('ls-liff-id', state.lineSetup.liffId);
      setVal('ls-webhook-url', state.lineSetup.webhookUrl);
      setVal('ls-promptpay-id', state.lineSetup.promptpayId);
      setVal('ls-slip2go-url', state.lineSetup.slip2goUrl);
      setVal('ls-bank-name', state.lineSetup.bankName);
      setVal('ls-bank-acc', state.lineSetup.bankAcc);

      const simProj = document.getElementById('ls-sim-project');
      if (simProj) {
        const current = state.lineSetup.lastSim?.campaignId || 'C1';
        simProj.innerHTML = state.campaigns.map(c =>
          `<option value="${c.id}" ${c.id === current ? 'selected' : ''}>${c.title}</option>`
        ).join('');
      }

      renderLineBroadcastPreview();
    }

    function toggleLineStep(idx) {
      state.lineSetup.stepsDone[idx] = !state.lineSetup.stepsDone[idx];
      saveState();
      renderLineSetup();
      showToast('อัปเดตความคืบหน้าการตั้งค่า LINE OA แล้ว');
    }

    function saveLineSetupConfig() {
      state.lineSetup.channelId = document.getElementById('ls-channel-id')?.value || '';
      state.lineSetup.liffId = document.getElementById('ls-liff-id')?.value || '';
      state.lineSetup.webhookUrl = document.getElementById('ls-webhook-url')?.value || '';
      state.lineSetup.promptpayId = document.getElementById('ls-promptpay-id')?.value || '';
      state.lineSetup.slip2goUrl = document.getElementById('ls-slip2go-url')?.value || '';
      state.lineSetup.bankName = document.getElementById('ls-bank-name')?.value || 'KBANK';
      state.lineSetup.bankAcc = document.getElementById('ls-bank-acc')?.value || '';
      saveState();
      showToast('บันทึกการตั้งค่า LINE OA & บัญชีธนาคารแล้ว');
    }

    function simulateLineBroadcast() {
      const campId = document.getElementById('ls-sim-project')?.value || 'C1';
      const item = document.getElementById('ls-sim-item')?.value.trim() || 'จัดซื้อสิ่งของช่วยเหลือ';
      const amount = parseInt(document.getElementById('ls-sim-amount')?.value, 10) || 10000;
      const receipt = document.getElementById('ls-sim-receipt')?.value.trim() || 'Receipt.jpg';
      const hash = genHash();

      state.lineSetup.lastSim = { campaignId: campId, item, amount, receipt, hash };
      saveState();
      renderLineBroadcastPreview();
      showToast('ส่งข้อความจำลองแจ้งเตือนเข้า LINE ผู้บริจาคสำเร็จ!');
    }

    function renderLineBroadcastPreview() {
      const previewEl = document.getElementById('ls-sim-preview');
      if (!previewEl) return;
      const sim = state.lineSetup.lastSim || {
        campaignId: 'C1',
        item: 'จัดซื้อชุดถุงยังชีพและน้ำดื่ม 500 ชุด',
        amount: 175000,
        receipt: 'Receipt_Makro_500sets.jpg',
        hash: '0x9d2c4f8a1b3e7c6d5a4f2e1b9c8d7a6e5f4b3c2a'
      };
      const camp = state.campaigns.find(c => c.id === sim.campaignId) || state.campaigns[0];

      previewEl.innerHTML = `
        <div class="flex justify-start">
          <div class="w-full rounded-2xl rounded-tl-sm bg-white border border-emerald-200 p-4 shadow-sm space-y-2.5">
            <div class="flex items-center justify-between gap-2 pb-2 border-b border-emerald-100">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">อัปเดตการใช้เงินโครงการ</span>
              <span class="text-[10px] text-slate-400">ส่งถึงผู้บริจาคในโครงการนี้</span>
            </div>
            <div class="font-bold text-slate-800 text-sm">${camp.title}</div>
            <div class="text-slate-600 leading-relaxed space-y-1">
              <div><strong>กองทุนนำไปใช้:</strong> ${sim.item}</div>
              <div><strong>ยอดเบิกจ่ายจริง:</strong> <span class="text-teal-700 font-bold tabular-nums">${fmt(sim.amount)}</span></div>
              <div><strong>หลักฐานแนบ:</strong> <code class="font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded">${sim.receipt}</code></div>
            </div>
            <div class="p-2.5 rounded-xl bg-teal-50 border border-teal-100 text-[11px] text-teal-900">
              เงินบริจาค ฿500 ของคุณมีส่วนร่วมในการจัดซื้อครั้งนี้เรียบร้อยแล้ว!
            </div>
            <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
              <span>Hash Chain: <code class="font-mono text-teal-700">${shortHash(sim.hash)}</code></span>
              <span class="text-emerald-700 font-semibold">ตรวจสอบแล้ว ✓</span>
            </div>
          </div>
        </div>
      `;
    }

    // ==================== FUND PORTAL (STAFF LINE OA + SLIP2GO) ====================
    function renderFundPortal() {
      const sel = document.getElementById('fund-project');
      const listEl = document.getElementById('fund-withdrawals-list');
      if (sel) {
        sel.innerHTML = state.campaigns.map(c =>
          `<option value="${c.id}">${c.title}</option>`
        ).join('');
      }

      const latest = state.fundWithdrawals[0];
      const latestCamp = latest ? (state.campaigns.find(c => c.id === latest.campaignId) || state.campaigns[0]) : state.campaigns[0];

      const staffChatEl = document.getElementById('staff-line-chat-preview');
      if (staffChatEl && latest) {
        staffChatEl.innerHTML = `
          <div class="flex justify-end">
            <div class="max-w-[90%] px-3 py-2 rounded-2xl rounded-tr-sm bg-[#A7F3D0] text-slate-800 space-y-1 shadow-sm">
              <div class="font-bold">เจ้าหน้าที่กองทุน:</div>
              <div>[แนบสลิป ${latest.receipt}]</div>
              <div>เบิกจ่าย: ${latest.item} (${fmt(latest.amount)}) ร้าน: ${latest.vendor}</div>
            </div>
          </div>
          <div class="flex justify-start">
            <div class="max-w-[92%] rounded-2xl rounded-tl-sm bg-white border border-sky-200 p-3 space-y-1 shadow-sm">
              <div class="font-bold text-sky-800">✅ @slip2go ตรวจสลิปขาออกผ่าน!</div>
              <div class="text-slate-600">ยอด ${fmt(latest.amount)} โอนจากบัญชีโครงการจริง (ไม่ซ้ำ)</div>
              <div class="text-[11px] font-mono text-teal-700 pt-1 border-t border-slate-100">Hash Chain: ${shortHash(latest.hash)}</div>
            </div>
          </div>
        `;
      }

      const donorChatEl = document.getElementById('donor-line-chat-preview');
      if (donorChatEl && latest) {
        donorChatEl.innerHTML = `
          <div class="flex justify-start">
            <div class="w-full rounded-2xl rounded-tl-sm bg-white border border-emerald-200 p-3.5 shadow-sm space-y-2">
              <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-emerald-100">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">อัปเดตการใช้เงินโครงการ</span>
                <span class="text-[10px] text-slate-400">${latest.time}</span>
              </div>
              <div class="font-bold text-slate-800">${latestCamp.title}</div>
              <div class="text-slate-600 space-y-0.5">
                <div><strong>กองทุนนำไปใช้:</strong> ${latest.item}</div>
                <div><strong>จำนวนเงิน:</strong> <span class="text-teal-700 font-bold tabular-nums">${fmt(latest.amount)}</span></div>
                <div><strong>หลักฐาน:</strong> <code class="font-mono text-[10px] bg-slate-100 px-1 rounded">${latest.receipt}</code></div>
              </div>
              <div class="pt-1.5 border-t border-slate-100 text-[10px] text-emerald-700 font-semibold">
                ✓ ตรวจสลิปโดย Slip2Go &bull; Hash: ${shortHash(latest.hash)}
              </div>
            </div>
          </div>
        `;
      }

      if (!listEl) return;

      listEl.innerHTML = `
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-base font-bold text-slate-800">ประวัติการเบิกใช้และแจ้งเตือนเข้า LINE (${state.fundWithdrawals.length} รายการ)</h3>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${state.fundWithdrawals.map(w => {
            const camp = state.campaigns.find(c => c.id === w.campaignId);
            return `
              <div class="p-4 rounded-2xl border border-slate-200 bg-white space-y-2">
                <div class="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div class="text-xs font-semibold text-teal-700">${camp ? camp.title : 'โครงการ'}</div>
                    <div class="text-sm font-bold text-slate-800 mt-0.5">${w.item}</div>
                  </div>
                  <div class="text-base font-bold text-teal-800 tabular-nums">${fmt(w.amount)}</div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                  <div>ร้านค้า: <strong class="text-slate-700">${w.vendor}</strong> &bull; <code class="font-mono">${w.receipt}</code></div>
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Slip2Go ✓ &bull; แจ้ง LINE แล้ว</span>
                </div>
                <div class="text-[11px] font-mono text-slate-400">
                  Hash: <span class="text-teal-700">${shortHash(w.hash)}</span> &larr; prev: ${shortHash(w.prevHash)}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function submitFundWithdrawal() {
      const campaignId = document.getElementById('fund-project')?.value || 'C1';
      const item = document.getElementById('fund-item')?.value.trim();
      const amount = parseInt(document.getElementById('fund-amount')?.value, 10) || 0;
      const vendor = document.getElementById('fund-vendor')?.value.trim() || 'ร้านค้าท้องถิ่น';
      const receipt = document.getElementById('fund-receipt')?.value.trim() || 'Slip_Transfer_Vendor.jpg';

      if (!item || amount <= 0) {
        showToast('กรุณาระบุรายการที่จัดซื้อและจำนวนเงินให้ครบถ้วน', true);
        return;
      }

      const prevHash = state.fundWithdrawals[0]?.hash || state.ledger[0]?.hash || genHash();
      const newHash = genHash();

      state.fundWithdrawals.unshift({
        id: 'WD-' + Date.now().toString().slice(-4),
        campaignId,
        time: 'เมื่อสักครู่',
        item,
        vendor,
        amount,
        receipt,
        prevHash,
        hash: newHash,
        lineNotified: true
      });

      document.getElementById('fund-item').value = '';
      document.getElementById('fund-amount').value = '';
      saveState();
      renderFundPortal();
      renderHistory();
      showToast('Slip2Go ตรวจสลิปขาออกผ่าน! บันทึก Hash Chain และแจ้งเตือนผู้บริจาคใน LINE แล้ว');
      safeIcons();
    }

    // ==================== INIT ====================
    function initApp() {
      const loaded = loadState();
      refreshAllViews();
      if (typeof initHowItWorks === 'function') initHowItWorks();
      if (typeof maybeStartFirstVisitTour === 'function') maybeStartFirstVisitTour();
      if (loaded) {
        showToast('โหลดข้อมูลที่บันทึกไว้ล่าสุดจากเครื่องเรียบร้อยแล้ว');
      }
    }

    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
