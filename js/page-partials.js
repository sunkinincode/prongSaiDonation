window.PAGE_PARTIALS = {
  'overview': `<section id="tab-overview" class="tab-section">
      <!-- Hero: What this website is -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div id="tour-hero" class="rounded-2xl bg-gradient-to-br from-teal-50 via-white to-emerald-50 border border-teal-100 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-teal-200 text-xs font-semibold text-teal-800 mb-3">
              <span class="w-2 h-2 rounded-full line-brand-bg animate-pulse"></span>
              แพลตฟอร์มบริจาคโปร่งใส &bull; เชื่อมต่อ Slip2Go LINE OA
            </div>
            <h1 class="text-2xl sm:text-4xl font-bold tracking-tight text-slate-800 leading-[1.25]">
              โปร่งใส (ProngSai) — รู้ทุกบาทว่าเงินบริจาคของคุณช่วยใคร
            </h1>
            <p class="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              ผู้บริจาคโอนเงินแล้วส่งสลิปเข้าแชท <strong class="text-emerald-700">LINE OA</strong> ให้ <strong class="text-teal-800">Slip2Go</strong> ตรวจสลิปปลอม/สลิปซ้ำกับธนาคารอัตโนมัติ บันทึกลง <strong class="text-teal-800">Hash Chain</strong> ฝากเข้าบัญชีโครงการ กองทุนเบิกใช้ง่ายผ่าน LINE และส่งภาพใบเสร็จแจ้งผู้บริจาคทุกคนโดยตรง
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 shrink-0">
            <button id="tour-donate-cta" onclick="switchTab('campaigns')" class="btn-press glow-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors shadow-sm">
              <span>ไปหน้าโครงการที่เปิดรับบริจาค</span>
              <i data-lucide="arrow-right" class="w-4 h-4" stroke-width="2"></i>
            </button>
            <button onclick="startTour('donor')" class="btn-press inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl bg-white hover:bg-teal-50 border border-teal-200 text-teal-800 text-sm font-semibold transition-colors">
              <i data-lucide="help-circle" class="w-4 h-4 text-teal-600" stroke-width="1.75"></i>
              <span>คู่มือใช้งาน</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Interactive ฿500 Transformation Animation right on Home -->
      <div id="hiw-home-section" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-teal-100">
          <div>
            <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700 mb-1">
              <span class="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
              Interactive Animation &bull; เห็นภาพจริงทุกขั้นตอน
            </div>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
              เงินบริจาค <span class="text-teal-700">฿500</span> ของคุณ กลายสภาพเป็นอะไรและนำไปใช้ยังไง?
            </h2>
          </div>

          <!-- Playback Controls -->
          <div class="flex flex-wrap items-center gap-2">
            <button id="anim-play-btn" onclick="hiwTogglePlay()" class="btn-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors">
              <i data-lucide="pause" class="w-3.5 h-3.5"></i>
              <span>หยุดชั่วคราว</span>
            </button>
            <button id="anim-prev-btn" onclick="hiwPrev()" class="btn-press inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-teal-200 bg-white hover:bg-teal-50 text-teal-800 text-xs font-medium">
              <i data-lucide="chevron-left" class="w-3.5 h-3.5"></i>
              <span>ก่อนหน้า</span>
            </button>
            <button id="anim-next-btn" onclick="hiwNext()" class="btn-press inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-teal-200 bg-white hover:bg-teal-50 text-teal-800 text-xs font-medium">
              <span>ถัดไป</span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
            </button>
            <button id="anim-reset-btn" onclick="hiwReset()" class="btn-press inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-teal-700 hover:bg-teal-50 text-xs font-medium">
              <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
              <span>เริ่มใหม่</span>
            </button>
            <div id="hiw-step-pills" class="flex items-center gap-1 ml-1"></div>
            <select id="hiw-speed-select" onchange="hiwSetSpeed(parseFloat(this.value))" class="px-2 py-1.5 rounded-lg border border-teal-200 bg-white text-xs font-medium text-teal-800">
              <option value="0.75">ช้า (0.75x)</option>
              <option value="1" selected>ปกติ (1x)</option>
              <option value="1.5">เร็ว (1.5x)</option>
            </select>
          </div>
        </div>

        <!-- 5-Step Animated Pipeline Stage -->
        <div id="hiw-stage" class="relative mt-6 p-5 sm:p-7 rounded-2xl bg-teal-50/50 border border-teal-100 overflow-hidden">
          <!-- Moving Animated Packet -->
          <div id="hiw-packet" class="hiw-packet hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-600 text-white text-xs font-bold shadow-md z-20 pointer-events-none absolute">
            <span class="w-2 h-2 rounded-full bg-white animate-ping"></span>
            <span id="hiw-packet-label">฿500</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-5 gap-3.5 relative z-10">
            <!-- Node 0 -->
            <div id="hiw-node-0" onclick="hiwGoToStep(0)" class="hiw-node cursor-pointer rounded-xl border border-teal-100 bg-white p-4 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-1 mb-2">
                  <span class="text-[11px] font-bold text-teal-700">STEP 1</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-bold line-brand-bg text-white">LINE OA</span>
                </div>
                <div class="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
                  <i data-lucide="smartphone" class="w-5 h-5"></i>
                </div>
                <h3 class="text-sm font-bold text-slate-800">โอน ฿500 &amp; ส่งสลิปเข้า LINE</h3>
                <p class="text-xs text-slate-600 mt-1">ผู้บริจาคโอนพร้อมเพย์แล้วส่งรูปสลิปเข้าแชท LINE OA</p>
              </div>
              <div id="hiw-badge-0" class="mt-3 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-500">รอเริ่มต้น</div>
            </div>

            <!-- Node 1 -->
            <div id="hiw-node-1" onclick="hiwGoToStep(1)" class="hiw-node cursor-pointer rounded-xl border border-teal-100 bg-white p-4 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-1 mb-2">
                  <span class="text-[11px] font-bold text-teal-700">STEP 2</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sky-50 text-sky-700">Slip2Go + Hash</span>
                </div>
                <div class="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center mb-2">
                  <i data-lucide="shield-check" class="w-5 h-5"></i>
                </div>
                <h3 class="text-sm font-bold text-slate-800">Slip2Go ตรวจ &amp; ลง Hash</h3>
                <p class="text-xs text-slate-600 mt-1">เช็กสลิปปลอม/ซ้ำกับธนาคาร สร้าง Hash และเข้าบัญชีโครงการ</p>
              </div>
              <div id="hiw-badge-1" class="mt-3 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-500">รอบันทึก</div>
            </div>

            <!-- Node 2 -->
            <div id="hiw-node-2" onclick="hiwGoToStep(2)" class="hiw-node cursor-pointer rounded-xl border border-teal-100 bg-white p-4 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-1 mb-2">
                  <span class="text-[11px] font-bold text-teal-700">STEP 3</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-teal-50 text-teal-700">เบิกใช้ง่าย</span>
                </div>
                <div class="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center mb-2">
                  <i data-lucide="receipt" class="w-5 h-5"></i>
                </div>
                <h3 class="text-sm font-bold text-slate-800">กองทุนเบิกไปจัดซื้อ</h3>
                <p class="text-xs text-slate-600 mt-1">กองทุนเบิกใช้ง่าย ไม่ติดขั้นตอนซับซ้อน แค่แนบใบเสร็จ</p>
              </div>
              <div id="hiw-badge-2" class="mt-3 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-500">รอจัดซื้อ</div>
            </div>

            <!-- Node 3 -->
            <div id="hiw-node-3" onclick="hiwGoToStep(3)" class="hiw-node cursor-pointer rounded-xl border border-teal-100 bg-white p-4 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-1 mb-2">
                  <span class="text-[11px] font-bold text-teal-700">STEP 4</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-800">กลายสภาพ</span>
                </div>
                <div class="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center mb-2">
                  <i data-lucide="package-check" class="w-5 h-5"></i>
                </div>
                <h3 class="text-sm font-bold text-slate-800">฿500 กลายเป็นของจริง</h3>
                <p class="text-xs text-slate-600 mt-1">แตกยอดเป็นข้าวสาร-น้ำดื่ม ยาสามัญ และค่าขนส่ง</p>
              </div>
              <div id="hiw-badge-3" class="mt-3 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-500">รอส่งมอบ</div>
            </div>

            <!-- Node 4 -->
            <div id="hiw-node-4" onclick="hiwGoToStep(4)" class="hiw-node cursor-pointer rounded-xl border border-teal-100 bg-white p-4 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-1 mb-2">
                  <span class="text-[11px] font-bold text-teal-700">STEP 5</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-bold line-brand-bg text-white">LINE แจ้งคุณ</span>
                </div>
                <div class="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
                  <i data-lucide="message-circle-heart" class="w-5 h-5"></i>
                </div>
                <h3 class="text-sm font-bold text-slate-800">เห็นผลลัพธ์ใน LINE</h3>
                <p class="text-xs text-slate-600 mt-1">ส่งรูปหน้างาน + ใบเสร็จเข้าแชท LINE ผู้บริจาคทันที</p>
              </div>
              <div id="hiw-badge-4" class="mt-3 pt-2 border-t border-slate-100 text-[11px] font-semibold text-slate-500">รอแจ้งเตือน</div>
            </div>
          </div>

          <!-- Progress Bar -->
          <div class="mt-5 h-2 w-full bg-teal-100 rounded-full overflow-hidden">
            <div id="hiw-progress-bar" class="h-full bg-teal-600 transition-all duration-500 rounded-full" style="width: 20%;"></div>
          </div>
        </div>

        <!-- Below Stage: Narration + ฿500 Transformation Box + Light LINE OA Chat Preview -->
        <div class="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 space-y-4">
            <!-- Step Narration -->
            <div class="p-6 rounded-2xl border border-teal-100 bg-white shadow-sm">
              <div class="flex items-center gap-2 mb-2">
                <span id="hiw-narration-badge" class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200">ขั้นตอนที่ 1 / 5</span>
                <span id="hiw-narration-actor" class="text-xs font-medium text-slate-500">ผู้บริจาค</span>
              </div>
              <h3 id="hiw-narration-title" class="text-lg font-bold text-slate-800"></h3>
              <p id="hiw-narration-body" class="mt-2 text-sm text-slate-600 leading-relaxed"></p>
            </div>

            <!-- Visual ฿500 Transformation Breakdown Box -->
            <div id="hiw-morph-box" class="p-5 rounded-2xl border border-slate-200 bg-white transition-all">
              <div class="flex items-center justify-between gap-2 mb-3">
                <div class="text-xs font-bold text-teal-800 flex items-center gap-1.5">
                  <i data-lucide="sparkles" class="w-4 h-4 text-teal-600"></i>
                  <span>จำลองการกลายสภาพของเงิน ฿500 (ตัวอย่างโครงการช่วยน้ำท่วม)</span>
                </div>
                <span id="hiw-morph-status" class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">กำลังติดตามสถานะ</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div class="p-3 rounded-xl bg-teal-50/70 border border-teal-100">
                  <div class="flex items-center justify-between text-xs font-semibold text-slate-800">
                    <span>ข้าวสาร &amp; น้ำดื่ม</span>
                    <span class="text-teal-700 tabular-nums">฿250</span>
                  </div>
                  <div class="mt-2 h-1.5 w-full bg-white rounded-full overflow-hidden">
                    <div id="hiw-morph-bar-1" class="hiw-morph-bar h-full bg-teal-600 rounded-full" style="width: 50%;"></div>
                  </div>
                  <div class="mt-1 text-[11px] text-slate-500">50% &bull; อาหารยังชีพ 5 วัน</div>
                </div>
                <div class="p-3 rounded-xl bg-sky-50/70 border border-sky-100">
                  <div class="flex items-center justify-between text-xs font-semibold text-slate-800">
                    <span>ชุดยาสามัญ</span>
                    <span class="text-sky-700 tabular-nums">฿150</span>
                  </div>
                  <div class="mt-2 h-1.5 w-full bg-white rounded-full overflow-hidden">
                    <div id="hiw-morph-bar-2" class="hiw-morph-bar h-full bg-sky-500 rounded-full" style="width: 30%;"></div>
                  </div>
                  <div class="mt-1 text-[11px] text-slate-500">30% &bull; ยาแก้น้ำกัดเท้า/ไข้</div>
                </div>
                <div class="p-3 rounded-xl bg-amber-50/70 border border-amber-100">
                  <div class="flex items-center justify-between text-xs font-semibold text-slate-800">
                    <span>ค่าขนส่งหน้างาน</span>
                    <span class="text-amber-700 tabular-nums">฿100</span>
                  </div>
                  <div class="mt-2 h-1.5 w-full bg-white rounded-full overflow-hidden">
                    <div id="hiw-morph-bar-3" class="hiw-morph-bar h-full bg-amber-500 rounded-full" style="width: 20%;"></div>
                  </div>
                  <div class="mt-1 text-[11px] text-slate-500">20% &bull; น้ำมันเรือส่งถึงบ้าน</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Light LINE OA Chat Preview Card -->
          <div class="lg:col-span-5 rounded-2xl border border-emerald-200 overflow-hidden flex flex-col shadow-sm bg-white">
            <div class="line-brand-bg text-white px-4 py-3 flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <span class="w-7 h-7 rounded-full bg-white text-emerald-700 text-[11px] font-bold flex items-center justify-center">LINE</span>
                <div>
                  <div class="text-xs font-bold">โปร่งใส Official Account</div>
                  <div class="text-[10px] text-emerald-50">แจ้งเตือนผู้บริจาคแบบเรียลไทม์</div>
                </div>
              </div>
              <span class="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-semibold">Live Preview</span>
            </div>
            <div id="hiw-line-preview" class="line-chat-bg flex-1 p-4 space-y-3 text-xs min-h-[240px]">
              <!-- Populated by how-it-works.js -->
            </div>
            <div class="px-4 py-3 bg-white border-t border-emerald-100 flex items-center justify-between text-[11px]">
              <span class="text-slate-600">อยากตั้งค่าเชื่อมต่อ LINE OA จริง?</span>
              <button onclick="switchTab('line-setup')" class="text-emerald-700 font-semibold hover:underline">ดูคู่มือตั้งค่า &rarr;</button>
            </div>
          </div>
        </div>

        <!-- Bottom CTA to Donate Page -->
        <div class="mt-8 p-5 rounded-2xl bg-sky-50/70 border border-sky-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="text-sm font-bold text-slate-800">พร้อมส่งต่อความช่วยเหลือแล้วหรือยัง?</div>
            <div class="text-xs text-slate-600 mt-0.5">เลือกโครงการที่เปิดรับบริจาคอยู่ตอนนี้ และติดตามการใช้เงินผ่าน LINE ได้ทันที</div>
          </div>
          <button onclick="switchTab('campaigns')" class="btn-press inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors">
            <span>ดูโครงการที่เปิดรับบริจาค</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    </section>`,

  'campaigns': `<section id="tab-campaigns" class="tab-section hidden">
      <div class="bg-teal-50/40 border-b border-teal-100 min-h-[calc(100vh-180px)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-teal-100">
            <div>
              <div class="text-xs font-semibold uppercase tracking-wider text-teal-700">Active Projects</div>
              <h2 class="text-2xl sm:text-3xl font-bold text-slate-800 mt-1">โครงการที่เปิดรับบริจาคตอนนี้</h2>
              <p class="text-sm text-slate-600 mt-1">เลือกโครงการที่คุณต้องการช่วยเหลือ โอนผ่าน PromptPay หรือ LINE OA ได้ทันที</p>
            </div>
            <div class="px-3 py-1.5 rounded-full bg-white border border-teal-200 text-xs font-semibold text-teal-800 shrink-0">
              เปิดรับอยู่ 4 โครงการ &bull; ผ่านการยืนยัน e-Donation
            </div>
          </div>

          <!-- Clean Active Campaigns Grid Only -->
          <div id="campaigns-grid" class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <!-- Populated dynamically -->
          </div>
        </div>
      </div>
    </section>`,

  'history': `<section id="tab-history" class="tab-section hidden">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 class="text-2xl font-bold text-slate-800 tracking-tight">ประวัติการบริจาคของฉัน</h2>
            <p class="mt-1 text-sm text-slate-600">
              แสดงรายการบริจาคและสิทธิ์ลดหย่อนภาษี e-Donation ของ <strong id="history-user-label" class="text-teal-800">คุณสมชาย ใจดี</strong> (ปกปิดเลขบัตรตามหลัก PDPA)
            </p>
          </div>
          <button onclick="openDonationDrawer(state.selectedCampaignId)" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors">
            <i data-lucide="plus" class="w-4 h-4"></i>
            บริจาคเพิ่มเติม
          </button>
        </div>

        <div id="history-summary" class="py-6 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-6">
          <div>
            <div class="text-xs text-slate-500">ยอดบริจาคสะสมของคุณ</div>
            <div id="hist-total" class="text-2xl font-bold text-teal-800 tabular-nums mt-1">฿0</div>
          </div>
          <div>
            <div class="text-xs text-slate-500">จำนวนครั้งที่บริจาค</div>
            <div id="hist-count" class="text-2xl font-bold text-slate-800 tabular-nums mt-1">0 ครั้ง</div>
          </div>
          <div class="col-span-2 sm:col-span-1">
            <div class="text-xs text-slate-500">เลขบัตรประชาชน (PDPA Masking)</div>
            <div id="hist-masked-id" class="text-base font-mono font-semibold text-slate-700 mt-1.5">1-9099-xxxxx-xx-x</div>
          </div>
        </div>

        <div id="history-list" class="divide-y divide-slate-200">
          <!-- Populated dynamically -->
        </div>
      </div>
    </section>`,

  'line-setup': `<section id="tab-line-setup" class="tab-section hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <!-- Header & Progress -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-teal-100">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 mb-2">
              <span class="w-2 h-2 rounded-full line-brand-bg"></span>
              LINE OA Integration Blueprint
            </div>
            <h2 class="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
              ตั้งค่าการทำงานผ่าน LINE OA แบบครบวงจร
            </h2>
            <p class="mt-2 text-sm text-slate-600 leading-relaxed">
              คู่มือและแผงตั้งค่าทีละขั้นตอน ตั้งแต่สร้าง LINE OA, เชื่อมต่อ PromptPay QR, บันทึก Hash Chain, ฝากเข้าบัญชีธนาคารโครงการ, เบิกใช้ง่ายสำหรับกองทุน ไปจนถึงส่งแจ้งเตือนเข้าแชท LINE ผู้บริจาค
            </p>
          </div>
          <div class="p-4 rounded-xl bg-teal-50 border border-teal-200 min-w-[240px]">
            <div class="flex items-center justify-between text-xs font-semibold text-teal-900 mb-1.5">
              <span>ความคืบหน้าการตั้งค่า</span>
              <span id="ls-progress-text" class="tabular-nums">2 / 6 ขั้นตอน</span>
            </div>
            <div class="h-2 w-full bg-white rounded-full overflow-hidden">
              <div id="ls-progress-bar" class="h-full line-brand-bg transition-all duration-300 rounded-full" style="width: 33%;"></div>
            </div>
          </div>
        </div>

        <!-- 6 Interactive Setup Steps -->
        <div class="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Step 1: LINE OA & Messaging API -->
          <div class="p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-2.5">
                <span class="w-7 h-7 rounded-lg line-brand-bg text-white text-xs font-bold flex items-center justify-center shrink-0">1</span>
                <div>
                  <h3 class="text-base font-bold text-slate-800">สร้าง LINE OA &amp; Messaging API</h3>
                  <p class="text-xs text-slate-500">เปิด LINE Developers Console เชื่อม Webhook และ Rich Menu</p>
                </div>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 cursor-pointer shrink-0">
                <input id="ls-check-0" type="checkbox" onchange="toggleLineStep(0)" class="rounded text-emerald-600 focus:ring-emerald-500" />
                <span>เสร็จแล้ว</span>
              </label>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label class="block text-slate-600 font-medium mb-1">LINE Channel ID</label>
                <input id="ls-channel-id" type="text" onchange="saveLineSetupConfig()" value="2005481920" class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 font-mono text-slate-800" />
              </div>
              <div>
                <label class="block text-slate-600 font-medium mb-1">LIFF App ID (หน้าบริจาคใน LINE)</label>
                <input id="ls-liff-id" type="text" onchange="saveLineSetupConfig()" value="2005481920-Pr0ngSa1" class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 font-mono text-slate-800" />
              </div>
              <div class="sm:col-span-2">
                <label class="block text-slate-600 font-medium mb-1">Webhook URL (รับ Event จาก LINE)</label>
                <input id="ls-webhook-url" type="text" onchange="saveLineSetupConfig()" value="https://api.prongsai.th/v1/line/webhook" class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 font-mono text-slate-800" />
              </div>
            </div>
            <div class="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-900">
              <strong>Rich Menu ที่แนะนำ:</strong> ปุ่มซ้าย "บริจาคผ่าน PromptPay / LINE" (เปิด LIFF) &bull; ปุ่มขวา "ติดตามเงินของฉัน"
            </div>
          </div>

          <!-- Step 2: Slip2Go LINE OA -->
          <div class="p-6 rounded-2xl border border-emerald-200 bg-emerald-50/20 space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-2.5">
                <span class="w-7 h-7 rounded-lg bg-teal-600 text-white text-xs font-bold flex items-center justify-center shrink-0">2</span>
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="text-base font-bold text-slate-800">เชื่อมต่อ Slip2Go แบบ LINE OA</h3>
                    <a href="https://slip2go.com/services/line-oa" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-teal-700 hover:underline inline-flex items-center gap-1">
                      <span>slip2go.com/services/line-oa</span>
                      <i data-lucide="external-link" class="w-3 h-3"></i>
                    </a>
                  </div>
                  <p class="text-xs text-slate-500">ให้ผู้บริจาคส่งสลิปเข้า LINE OA แล้วบอท Slip2Go ตรวจสลิปปลอม/ซ้ำให้อัตโนมัติ</p>
                </div>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 cursor-pointer shrink-0">
                <input id="ls-check-1" type="checkbox" onchange="toggleLineStep(1)" class="rounded text-emerald-600 focus:ring-emerald-500" />
                <span>เสร็จแล้ว</span>
              </label>
            </div>
            <ol class="text-xs text-slate-700 space-y-1 list-decimal list-inside leading-relaxed bg-white p-3 rounded-xl border border-emerald-100">
              <li>สมัครสมาชิกและสร้างร้านค้าที่ <strong>slip2go.com</strong></li>
              <li>เลือกเมนูเชื่อมต่อ Social &rarr; <strong>LINE OA</strong> (หรือเพิ่ม <code class="font-mono text-teal-700">@slip2go</code> เข้า LINE กลุ่มเจ้าหน้าที่)</li>
              <li>นำ <strong>Channel ID &amp; Channel Secret</strong> จาก LINE OA Manager มาผูกใน Slip2Go และตั้งค่า Webhook ส่งต่อข้อมูลสลิปมาหลังบ้าน</li>
              <li>ผูกเลข PromptPay / บัญชีธนาคารรับบริจาคของโครงการเพื่อตรวจยอดตรง</li>
            </ol>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label class="block text-slate-600 font-medium mb-1">เลข PromptPay / บัญชีรับบริจาค</label>
                <input id="ls-promptpay-id" type="text" onchange="saveLineSetupConfig()" value="0994000123456" class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-mono text-slate-800" />
              </div>
              <div>
                <label class="block text-slate-600 font-medium mb-1">Slip2Go Webhook Forward URL</label>
                <input id="ls-slip2go-url" type="text" onchange="saveLineSetupConfig()" value="https://api.prongsai.th/v1/slip2go/callback" class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white font-mono text-slate-800" />
              </div>
            </div>
            <div class="flex flex-wrap gap-3 text-[11px] font-semibold text-teal-800">
              <span class="px-2.5 py-1 rounded-full bg-white border border-teal-200">✓ ตรวจสลิปปลอมจากธนาคาร</span>
              <span class="px-2.5 py-1 rounded-full bg-white border border-teal-200">✓ กันสลิปซ้ำ (ไม่หักเครดิต)</span>
              <span class="px-2.5 py-1 rounded-full bg-white border border-teal-200">✓ เช็กบัญชีผู้รับตรง</span>
            </div>
          </div>

          <!-- Step 3: Hash Chain Integration -->
          <div class="p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-2.5">
                <span class="w-7 h-7 rounded-lg bg-sky-600 text-white text-xs font-bold flex items-center justify-center shrink-0">3</span>
                <div>
                  <h3 class="text-base font-bold text-slate-800">นำเข้าสู่ Hash Chain (ป้องกันแก้ไขย้อนหลัง)</h3>
                  <p class="text-xs text-slate-500">ร้อยเรียงทุกธุรกรรมเข้าด้วยกันด้วย SHA-256 โดยไม่มีค่า Gas</p>
                </div>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 cursor-pointer shrink-0">
                <input id="ls-check-2" type="checkbox" onchange="toggleLineStep(2)" class="rounded text-emerald-600 focus:ring-emerald-500" />
                <span>เสร็จแล้ว</span>
              </label>
            </div>
            <div class="grid grid-cols-3 gap-2 text-[11px]">
              <div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200">
                <div class="font-bold text-sky-900">Block #101 (รับเงิน)</div>
                <div class="text-slate-600 mt-0.5">+฿500 (LINE)</div>
                <div class="font-mono text-[10px] text-sky-700 mt-1 truncate">hash: 0x8a1f...2c90</div>
              </div>
              <div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200">
                <div class="font-bold text-sky-900">Block #102 (เข้าบัญชี)</div>
                <div class="text-slate-600 mt-0.5">KBank 012-x</div>
                <div class="font-mono text-[10px] text-sky-700 mt-1 truncate">prev: 0x8a1f...</div>
              </div>
              <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <div class="font-bold text-emerald-900">Block #103 (เบิกซื้อ)</div>
                <div class="text-slate-600 mt-0.5">-฿175,000 ถุงยังชีพ</div>
                <div class="font-mono text-[10px] text-emerald-700 mt-1 truncate">prev: 0x4d3b...</div>
              </div>
            </div>
            <p class="text-xs text-slate-600 leading-relaxed">
              ทุกครั้งที่รับเงินบริจาคหรือกองทุนเบิกเงินออก ระบบจะคำนวณ <code class="font-mono bg-slate-100 px-1 rounded">SHA256(prev_hash + payload)</code> เก็บลงฐานข้อมูล ทำให้แก้ไขตัวเลขย้อนหลังไม่ได้แม้แต่บาทเดียว
            </p>
          </div>

          <!-- Step 4: Bank Account Integration -->
          <div class="p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-2.5">
                <span class="w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">4</span>
                <div>
                  <h3 class="text-base font-bold text-slate-800">เชื่อมต่อการฝากเข้าบัญชีธนาคารโครงการ</h3>
                  <p class="text-xs text-slate-500">แยกบัญชีธนาคารเฉพาะโครงการ เพื่อให้ยอดตรงกับ Hash Chain 100%</p>
                </div>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 cursor-pointer shrink-0">
                <input id="ls-check-3" type="checkbox" onchange="toggleLineStep(3)" class="rounded text-emerald-600 focus:ring-emerald-500" />
                <span>เสร็จแล้ว</span>
              </label>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label class="block text-slate-600 font-medium mb-1">ธนาคารรับฝาก</label>
                <select id="ls-bank-name" onchange="saveLineSetupConfig()" class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                  <option value="KBANK">ธนาคารกสิกรไทย (KBank)</option>
                  <option value="KTB">ธนาคารกรุงไทย (Krungthai)</option>
                  <option value="SCB">ธนาคารไทยพาณิชย์ (SCB)</option>
                </select>
              </div>
              <div>
                <label class="block text-slate-600 font-medium mb-1">เลขบัญชีเฉพาะโครงการ</label>
                <input id="ls-bank-acc" type="text" onchange="saveLineSetupConfig()" value="012-3-45678-9" class="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 font-mono text-slate-800" />
              </div>
            </div>
            <div class="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-900">
              <strong>การกระทบยอดอัตโนมัติ:</strong> เงินบริจาคเข้าบัญชีโครงการโดยตรง และระบบดึง Statement มาจับคู่กับ Hash Chain แบบเรียลไทม์
            </div>
          </div>

          <!-- Step 5: Easy Fund Withdrawal -->
          <div class="p-6 rounded-2xl border border-teal-200 bg-teal-50/30 space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-2.5">
                <span class="w-7 h-7 rounded-lg bg-teal-600 text-white text-xs font-bold flex items-center justify-center shrink-0">5</span>
                <div>
                  <h3 class="text-base font-bold text-slate-800">เบิกเงินออกใช้ง่ายสำหรับกองทุนเปิดโครงการ</h3>
                  <p class="text-xs text-slate-600">ลดขั้นตอนอนุมัติซ้ำซ้อน กองทุนเบิกซื้อของได้ทันใจหน้างาน</p>
                </div>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 cursor-pointer shrink-0">
                <input id="ls-check-4" type="checkbox" onchange="toggleLineStep(4)" class="rounded text-emerald-600 focus:ring-emerald-500" />
                <span>เสร็จแล้ว</span>
              </label>
            </div>
            <ul class="text-xs text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
              <li>กองทุนที่เปิดโครงการสามารถถอนเงินจากบัญชีโครงการไปจัดซื้อสิ่งของได้ทันที ไม่ต้องรอลงนามหลายทอด</li>
              <li>เพียงกรอก <strong>รายการที่ซื้อ + ยอดเงิน + แนบรูปใบเสร็จ/หน้างาน</strong> ในหน้าจัดการกองทุน</li>
              <li>ระบบจะบันทึกการเบิกจ่ายลง Hash Chain และส่งข้อความแจ้งเตือนผู้บริจาคทุกคนอัตโนมัติ</li>
            </ul>
            <button onclick="quickLogin('fund', 'มูลนิธิร่วมใจบรรเทาสาธารณภัย')" class="btn-press inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors">
              <span>ทดลองใช้งานหน้าเบิกจ่ายของกองทุน</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>

          <!-- Step 6: Automated LINE Push to Donors -->
          <div class="p-6 rounded-2xl border border-emerald-200 bg-emerald-50/30 space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-2.5">
                <span class="w-7 h-7 rounded-lg line-brand-bg text-white text-xs font-bold flex items-center justify-center shrink-0">6</span>
                <div>
                  <h3 class="text-base font-bold text-slate-800">ผู้บริจาคเห็นความคืบหน้าผ่าน LINE ทันที</h3>
                  <p class="text-xs text-slate-600">ยิง LINE Flex Message หาผู้บริจาคในโครงการนั้นเมื่อกองทุนนำเงินไปใช้</p>
                </div>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 cursor-pointer shrink-0">
                <input id="ls-check-5" type="checkbox" onchange="toggleLineStep(5)" class="rounded text-emerald-600 focus:ring-emerald-500" />
                <span>เสร็จแล้ว</span>
              </label>
            </div>
            <p class="text-xs text-slate-700 leading-relaxed">
              เมื่อกองทุนบันทึกการเบิกจ่าย ระบบจะดึงรายชื่อ <code class="font-mono bg-white px-1 rounded border border-emerald-200">line_user_id</code> ของผู้บริจาคในโครงการนั้น แล้วส่งรายงานภาพถ่าย+ใบเสร็จผ่าน LINE OA ทันที
            </p>
            <div class="text-xs font-semibold text-emerald-800">ลองจำลองการส่งแจ้งเตือนเข้า LINE ด้านล่างนี้ได้เลย &darr;</div>
          </div>
        </div>

        <!-- Interactive LINE Push Notification Simulator -->
        <div class="mt-8 p-6 sm:p-8 rounded-2xl border border-emerald-200 bg-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-6 space-y-4">
            <div class="text-xs font-bold uppercase tracking-wider text-emerald-700">LINE Notification Simulator</div>
            <h3 class="text-lg font-bold text-slate-800">ทดลองส่งแจ้งเตือนเมื่อกองทุนนำเงินไปใช้จริง</h3>
            <div>
              <label class="block text-xs font-medium text-slate-700 mb-1">เลือกโครงการ</label>
              <select id="ls-sim-project" class="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-lg bg-slate-50"></select>
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-700 mb-1">กองทุนนำเงินไปทำอะไร / ซื้ออะไร</label>
              <input id="ls-sim-item" type="text" value="จัดซื้อชุดถุงยังชีพและน้ำดื่ม 500 ชุด" class="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-lg" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1">ยอดเงินที่เบิกใช้ (บาท)</label>
                <input id="ls-sim-amount" type="number" value="175000" class="w-full px-3 py-2.5 text-xs sm:text-sm font-bold tabular-nums border border-slate-200 rounded-lg" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1">ชื่อไฟล์ใบเสร็จ / รูปหน้างาน</label>
                <input id="ls-sim-receipt" type="text" value="Receipt_Makro_500sets.jpg" class="w-full px-3 py-2.5 text-xs font-mono border border-slate-200 rounded-lg bg-slate-50" />
              </div>
            </div>
            <button onclick="simulateLineBroadcast()" class="btn-press w-full py-3 rounded-xl line-brand-bg hover:opacity-95 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-opacity">
              <i data-lucide="send" class="w-4 h-4"></i>
              <span>ทดลองส่งแจ้งเตือนเข้า LINE ผู้บริจาค</span>
            </button>
          </div>

          <div class="lg:col-span-6 rounded-2xl border border-emerald-200 overflow-hidden shadow-sm">
            <div class="line-brand-bg text-white px-4 py-3 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="w-6 h-6 rounded-full bg-white text-emerald-700 text-[10px] font-bold flex items-center justify-center">LINE</span>
                <span class="text-xs font-bold">ข้อความที่ผู้บริจาคได้รับใน LINE</span>
              </div>
              <span class="text-[10px] bg-white/20 px-2 py-0.5 rounded-full">Flex Message</span>
            </div>
            <div id="ls-sim-preview" class="line-chat-bg p-4 space-y-3 text-xs min-h-[250px]">
              <!-- Populated by app.js -->
            </div>
          </div>
        </div>
      </div>
    </section>`,

  'fund-portal': `<section id="tab-fund-portal" class="tab-section hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <!-- Header -->
        <div class="pb-6 border-b border-teal-100">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-800 mb-2">
            <i data-lucide="wallet" class="w-3.5 h-3.5 text-sky-600"></i>
            Staff Disbursement via LINE OA + Slip2Go
          </div>
          <h2 class="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">วิธีเบิกจ่ายสำหรับเจ้าหน้าที่ผ่าน LINE OA</h2>
          <p class="mt-1.5 text-sm text-slate-600 max-w-3xl">
            เจ้าหน้าที่กองทุนเบิกเงินไปจัดซื้อสิ่งของหน้างานได้สะดวกใน 4 ขั้นตอนผ่าน LINE OA (หรือ LINE กลุ่มที่มีบอท <code class="font-mono text-teal-700">@slip2go</code>) โดยไม่ต้องรอขั้นตอนอนุมัติซับซ้อน แต่ผู้บริจาคทุกคนเห็นหลักฐานทันที
          </p>
        </div>

        <!-- 4-Step Staff Disbursement Guide -->
        <div id="staff-line-steps" class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="p-4 rounded-2xl border border-teal-100 bg-white">
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-teal-50 text-teal-800 border border-teal-200">ขั้นที่ 1</span>
            <h3 class="text-sm font-bold text-slate-800 mt-2">เปิดเมนูเบิกจ่ายใน LINE OA</h3>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">เจ้าหน้าที่กดเมนู Rich Menu "เบิกจ่ายโครงการ" หรือเข้า LINE กลุ่มกองทุนที่มีบอท <strong>@slip2go</strong></p>
          </div>
          <div class="p-4 rounded-2xl border border-teal-100 bg-white">
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-800 border border-sky-200">ขั้นที่ 2</span>
            <h3 class="text-sm font-bold text-slate-800 mt-2">โอนจ่ายร้านค้า &amp; ส่งสลิป</h3>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">โอนเงินจากบัญชีโครงการให้ร้านค้า แล้วส่ง <strong>รูปสลิปโอนจ่าย + รูปสิ่งของ + ข้อความสั้นๆ</strong> เข้าแชท LINE</p>
          </div>
          <div class="p-4 rounded-2xl border border-teal-100 bg-white">
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">ขั้นที่ 3</span>
            <h3 class="text-sm font-bold text-slate-800 mt-2">Slip2Go ตรวจ &amp; ลง Hash Chain</h3>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">Slip2Go ตรวจสลิปขาออกอัตโนมัติ (เช็กยอดจริง-ไม่ซ้ำ) แล้วสร้าง Block ใหม่ต่อใน Hash Chain</p>
          </div>
          <div class="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40">
            <span class="px-2 py-0.5 rounded-full text-[11px] font-bold line-brand-bg text-white">ขั้นที่ 4</span>
            <h3 class="text-sm font-bold text-slate-800 mt-2">แจ้งผู้บริจาคใน LINE ทันที</h3>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">บอท LINE OA ส่งข้อความ Flex Message รายงานภาพ+ใบเสร็จให้ผู้บริจาคในโครงการนั้นทุกคนเห็นทันที</p>
          </div>
        </div>

        <!-- Interactive Staff Disbursement Simulator + Dual LINE Chat Previews -->
        <div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- Left: Staff Form -->
          <div id="fund-withdraw-form" class="lg:col-span-5 p-6 rounded-2xl border border-teal-200 bg-teal-50/30 space-y-4">
            <h3 class="text-base font-bold text-slate-800 flex items-center gap-2">
              <i data-lucide="send" class="w-4 h-4 text-teal-600"></i>
              <span>ทดลองเจ้าหน้าที่ส่งสลิปเบิกจ่ายใน LINE OA</span>
            </h3>
            <div>
              <label class="block text-xs font-medium text-slate-700 mb-1">เลือกโครงการ</label>
              <select id="fund-project" class="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white"></select>
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-700 mb-1">รายการที่จัดซื้อ / กิจกรรมที่ทำ *</label>
              <input id="fund-item" type="text" placeholder="เช่น จัดซื้อถุงยังชีพและน้ำดื่ม 300 ชุด" class="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-white" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1">จำนวนเงิน (บาท) *</label>
                <input id="fund-amount" type="number" min="1" placeholder="45000" class="w-full px-3.5 py-2.5 text-sm font-bold tabular-nums border border-slate-200 rounded-lg bg-white" />
              </div>
              <div>
                <label class="block text-xs font-medium text-slate-700 mb-1">ร้านค้า / ผู้รับเงิน</label>
                <input id="fund-vendor" type="text" placeholder="เช่น แม็คโคร หาดใหญ่" class="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg bg-white" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium text-slate-700 mb-1">รูปสลิปโอนจ่าย &amp; หลักฐานหน้างาน</label>
              <input id="fund-receipt" type="text" value="Slip_Transfer_Vendor_2026.jpg" class="w-full px-3.5 py-2.5 text-sm font-mono border border-dashed border-teal-300 rounded-lg bg-white text-slate-700" />
            </div>
            <button onclick="submitFundWithdrawal()" class="btn-press w-full py-3.5 rounded-xl line-brand-bg hover:opacity-95 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-opacity shadow-sm">
              <i data-lucide="message-circle" class="w-4 h-4"></i>
              <span>จำลองเจ้าหน้าที่ส่งสลิปเบิกจ่ายเข้า LINE OA</span>
            </button>
          </div>

          <!-- Right: Dual LINE Chat Previews (Staff Group Chat + Donor Chat) -->
          <div class="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Chat 1: Staff LINE Group with @slip2go -->
            <div class="rounded-2xl border border-sky-200 overflow-hidden bg-white shadow-sm flex flex-col">
              <div class="bg-sky-600 text-white px-4 py-3 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-white text-sky-700 text-[10px] font-bold flex items-center justify-center">กลุ่ม</span>
                  <div>
                    <div class="text-xs font-bold">แชทฝั่งเจ้าหน้าที่ + @slip2go</div>
                    <div class="text-[10px] text-sky-100">LINE กลุ่มกองทุน</div>
                  </div>
                </div>
              </div>
              <div id="staff-line-chat-preview" class="line-chat-bg p-3.5 space-y-2.5 text-xs flex-1 min-h-[260px]">
                <!-- Populated by app.js -->
              </div>
            </div>

            <!-- Chat 2: Donor LINE OA Flex Message -->
            <div class="rounded-2xl border border-emerald-200 overflow-hidden bg-white shadow-sm flex flex-col">
              <div class="line-brand-bg text-white px-4 py-3 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-white text-emerald-700 text-[10px] font-bold flex items-center justify-center">LINE</span>
                  <div>
                    <div class="text-xs font-bold">แชทฝั่งผู้บริจาค (เห็นทันที)</div>
                    <div class="text-[10px] text-emerald-50">โปร่งใส Official Account</div>
                  </div>
                </div>
              </div>
              <div id="donor-line-chat-preview" class="line-chat-bg p-3.5 space-y-2.5 text-xs flex-1 min-h-[260px]">
                <!-- Populated by app.js -->
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Withdrawals Hash Chain Log -->
        <div id="fund-withdrawals-list" class="mt-10 pt-8 border-t border-teal-100 space-y-4">
          <!-- Populated by app.js -->
        </div>
      </div>
    </section>`
};
