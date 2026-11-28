(function () {
  var T = {
    tr: {
      nav_fps: "FPS & Telemetri",
      nav_feat: "Özellikler",
      nav_cmp: "Karşılaştırma",
      nav_price: "Free / Pro",
      nav_faq: "SSS",
      nav_dl: "İndir",
      hero_badge: "WINDOWS 10/11 x64 · NATIVE C# / GDI+ · RTSS VE DLL ENJEKSİYONU YOK",
      hero_title: "Oyun içine enjekte olmadan gerçek FPS ve donanım telemetrisi.",
      hero_sub: "DirectX 9–12, Vulkan ve OpenGL oyunlarında Windows ETW (PresentMon yöntemi) ile gerçek FPS, %1 Low ve kare süresi ölçün. Anti-cheat ile çakışmaz; 2. monitörde, oyun içi Mini HUD'da, QR ile telefonda veya OBS yayınında tek hafif uygulamayla çalışır.",
      cta_dl: "İndir — v60 (.exe)",
      cta_gh: "GitHub Kaynak",
      cta_store: "Pro: $4.99 Steam & MS Store (Yakında)",
      m_fps: "RTSS'siz FPS & %1 Low",
      m_cpu: "Boşta CPU Yükü",
      m_drv: "Sessiz PawnIO Sürücüsü",
      m_api: "Anti-Cheat Dostu",
      sim_dash: "2. Ekran",
      sim_hud: "Mini HUD",
      sim_obs: "OBS Overlay",
      sim_fps_h: "ETW REALTIME FPS · OYUN OTURUMU",
      sim_low1: "%1 Low",
      sim_ft: "Kare Süresi",
      sim_per_h: "ÇEVRE & SES",
      sim_prof: "Profil: Oyun",
      sim_hud_note: "WS_EX_TRANSPARENT katmanı sayesinde fare tıklamalarını oyuna geçirir. Tek monitörde bile tam ekran üstünde görünür; köşe ve opaklık ayarlanabilir.",
      fps_kicker: "FPS ÖLÇÜM MOTORU",
      fps_t: "Neden RTSS Yerine ETW Tabanlı FPS?",
      fps_s: "Geleneksel OSD araçları oyun süreçlerine DLL enjekte eder. OnMon, Windows çekirdeğindeki DXGI/D3D olaylarını dışarıdan okur.",
      fp1_t: "Sıfır Enjeksiyon, Anti-Cheat Uyumlu",
      fp1_d: "Vanguard, FACEIT, Easy Anti-Cheat veya BattlEye kullanan oyunların belleğine dokunmaz. DX9, DX10, DX11, DX12, Vulkan ve OpenGL karelerini doğrudan Windows ETW üzerinden ölçer.",
      fp2_t: "Gerçek %1 Low ve Kare Süresi (ms)",
      fp2_d: "Ortalama FPS akıcılığı gizleyebilir. OnMon her karenin milisaniye süresini izleyerek takılmaları (%1 Low ve Min FPS) yakalar ve 1 dakikadan uzun oyunları otomatik CSV geçmişine kaydeder.",
      fp3_t: "Oyun Başlayınca Otomatik Geçiş",
      fp3_d: "Tam ekran oyun algılandığında 2. monitör otomatik Oyun HUD düzenine geçer ve isterseniz kulaklık ses profilini etkinleştirir; oyundan çıkınca eski düzen ve hoparlöre döner.",
      feat_kicker: "DONANIM VE KONTROL",
      feat_t: "Sadece Sayılar Değil, Tam Kontrol Merkezi",
      feat_s: "Ağır tarayıcı tabanlı paneller (Electron/Chromium) olmadan, tek native pencerede ihtiyacınız olan tüm donanım araçları.",
      f1_t: "2. Monitör, Kasa Ekranı & Win+D Masaüstü Modu",
      f1_d: "1920×1080 yan monitörden 800×480 / 1024×600 kasa içi mini ekranlara kadar her çözünürlüğe ölçeklenir. Masaüstü modu açıkken Win+D ile küçülmez, Alt+Tab'da kalabalık yapmaz.",
      f2_t: "Telefon / Tablet 2. Ekran (LAN + QR)",
      f2_d: "Ayarlardan yerel ağ paylaşımını açtığınızda çevrimdışı QR kod üretilir. Eski bir telefonu veya tableti okutarak kablosuz sensör ekranına çevirebilirsiniz.",
      f3_t: "Windows 11 Bellek Bütünlüğü (HVCI) Uyumlu",
      f3_d: "Eski WinRing0 sürücüleri Windows 11'de engellenir. OnMon imzalı PawnIO sürücüsünü arka planda sessizce kurarak HVCI açıkken bile CPU watt ve anakart fanlarını okur.",
      f4_t: "Çoklu Marka Kablosuz Pil & Ses Mikseri",
      f4_d: "ASUS ROG, Razer, Corsair, Logitech, SteelSeries ve Bluetooth cihazların pil yüzdesini otomatik algılar. Panodan tek tıkla ses çıkışı değiştirir, mikrofonu susturur ve medyayı kontrol eder.",
      f5_t: "S.M.A.R.T. Disk Sağlığı & TBW",
      f5_d: "NVMe ve SATA disklerin kalan ömür yüzdesini (%), toplam yazılan veri miktarını (TBW) ve sıcaklık değerlerini özel Disk Sağlığı widget'ında gösterir.",
      f6_t: "Önce Gizlilik, Sıfır Konum Zorunluluğu",
      f6_d: "Wi-Fi taramasında Windows konum bildirimini tetiklemez. Şehir bazlı hava durumu ve namaz vakitleri varsayılan olarak kapalıdır; yalnızca siz isterseniz sorulur.",
      cmp_kicker: "ALTERNATİF KARŞILAŞTIRMASI",
      cmp_t: "Popüler Araçlarla Karşılaştırma",
      cmp_s: "MSI Afterburner, RTSS, AIDA64 SensorPanel, HWiNFO, CapFrameX ve NZXT CAM kullananların en sık sorduğu farklar.",
      c_col: "Özellik",
      c_r1: "FPS Ölçümü (DLL Enjeksiyonu)",
      c_etw: "ETW (Enjeksiyonsuz)",
      c_hook: "RTSS DLL Hook",
      c_rtss_req: "RTSS Gerekir",
      c_rtss_req2: "RTSS Gerekir",
      c_mix: "ETW / Hook",
      c_r2: "%1 Low + Kare Süresi + CSV Kaydı",
      c_builtin: "Dahili Otomatik",
      c_manual: "Ek Kurulum / Kısayol",
      c_no: "Yok",
      c_no2: "Eklenti Gerekir",
      c_cap_only: "Sadece CapFrameX",
      c_r3: "2. Ekran + Mini HUD + Telefon QR + OBS",
      c_all4: "4'ü Tek Uygulamada",
      c_osd: "Yalnız OSD",
      c_sp: "Yalnız Panel",
      c_rm: "Masaüstü Skin",
      c_cam: "Yalnız Masaüstü",
      c_r4: "Win 11 Bellek Bütünlüğü (HVCI)",
      c_pawn: "Sessiz PawnIO",
      c_part: "Kısmi",
      c_ok: "Uyumlu",
      c_ok2: "Uyumlu",
      c_ok3: "Uyumlu",
      c_r5: "Ses Profili, Pil & RAM Tüketimi",
      c_light: "~20 MB · Dahili",
      c_none: "Yok · Hafif",
      c_none2: "Yok · Hafif",
      c_plug: "Eklenti Gerekir",
      c_heavy: "~250+ MB (Electron)",
      c_r6: "Fiyat Modeli",
      c_price: "Free / $4.99 Pro",
      c_free_c: "Ücretsiz (Kapalı)",
      c_aida_p: "$59.95 / Yıllık",
      c_free_l: "Ücretsiz / Pro",
      c_free_cam: "Ücretsiz (Hesaplı)",
      pr_kicker: "ŞEFFAF FİYATLANDIRMA",
      pr_t: "Temel İzleme Ücretsiz, Pro Tek Seferlik $4.99",
      pr_s: "Abonelik yok. Sensörleri kısıtlamıyoruz; ileri özelleştirme, çoklu cihaz ve otomasyon araçları tek seferlik Pro paketinde.",
      pf_sub: "GitHub Açık Kaynak Sürümü",
      pf_1: "Tüm CPU, GPU, RAM, Fan, Ağ ve S.M.A.R.T. Disk sensörleri",
      pf_2: "ETW / PresentMon gerçek FPS, %1 Low ve kare süresi",
      pf_3: "Tek monitör Mini Overlay HUD & 2. monitör masaüstü modu",
      pf_4: "4 temel düzen (Klasik, Bento, Zen, Oyun HUD) + 4 tema",
      pf_5: "Çoklu marka kablosuz kulaklık/fare pil göstergesi",
      pf_6: "Ses cihazı geçişi, kapatma zamanlayıcısı & ısı uyarıları",
      pf_btn: "GitHub'dan Ücretsiz İndir",
      pp_sub: "Steam & Microsoft Store tam sürüm (veya lisans anahtarı)",
      pp_1: "3 Panelli Görsel Düzen Stüdyosu & sınırsız .onmon şablonu",
      pp_2: "14+ hazır düzen, 21+ tema & Topluluk Galerisi indirmeleri",
      pp_3: "Telefon / Tablet 2. Ekran (Yerel Ağ + QR Kod)",
      pp_4: "OBS Yayıncı Overlay (/overlay şeffaf Browser Source)",
      pp_5: "Oyun açılınca otomatik Ses Profili, Gece Modu & Canlı Tepsi °C",
      pp_6: "CSV oyun oturumu dışa aktarma & .onmonbak tam yedekleme",
      pp_soon: "Steam & Microsoft Store — $4.99 (Yakında)",
      pp_btn: "Gelişmeleri GitHub'dan Takip Et",
      faq_kicker: "SIK SORULAN SORULAR",
      faq_t: "Aramalarda En Çok Merak Edilenler",
      q1_t: "RivaTuner (RTSS) veya MSI Afterburner olmadan FPS nasıl ölçülüyor?",
      q1_d: "OnMon, Microsoft'un resmi PresentMon yaklaşımını kullanarak Windows çekirdeğindeki ETW (Event Tracing for Windows) DXGI/D3D sunum olaylarını dinler. Bu sayede oyunlara DLL enjekte etmeden hem anlık FPS hem de %1 Low ve kare süresi değerlerini okur.",
      q2_t: "Online oyunlarda (Valorant, CS2, Faceit vb.) Anti-Cheat sorunu çıkarır mı?",
      q2_d: "Hayır. Enjeksiyon yapan overlay araçlarının aksine OnMon oyun sürecinin belleğine girmez veya D3D fonksiyonlarını kancalamaz. Mini HUD ise standart WS_EX_TRANSPARENT katmanlı Windows penceresidir.",
      q3_t: "AIDA64 SensorPanel veya HWiNFO yerine kullanabilir miyim?",
      q3_d: "Evet. Harici bir sensör servisi gerektirmez; LibreHardwareMonitor + NVML + imzalı PawnIO sürücüsü dahili gelir. 2. monitörünüzü, kasa içi 5\"/7\" ekranınızı veya eski telefonunuzu (QR ile) doğrudan sensör paneline çevirebilirsiniz.",
      q4_t: "Windows 11 Bellek Bütünlüğü (Core Isolation / HVCI) açıkken çalışır mı?",
      q4_d: "Evet. Eski WinRing0 sürücüleri HVCI tarafından engellenirken, OnMon kurulum sırasında veya Tanılama sekmesinden imzalı PawnIO sürücüsünü arka planda sessizce kurarak tam uyumlu çalışır.",
      q5_t: "Konum bilgisi veya arka plan telemetrisi topluyor mu?",
      q5_d: "Hayır. Hiçbir kullanım verisi veya telemetri dışarıya gönderilmez. Wi-Fi kartını okurken Windows konum bildirimini tetiklemez; şehir bazlı hava durumu ve namaz vakitleri ise varsayılan olarak kapalıdır ve yalnızca kullanıcı isterse açılır.",
      foot_desc: "Native C# / GDI+ Windows Donanım ve FPS Monitörü",
      foot_pro: "Pro ($4.99)"
    },
    en: {
      nav_fps: "FPS & Telemetry",
      nav_feat: "Features",
      nav_cmp: "Compare",
      nav_price: "Free / Pro",
      nav_faq: "FAQ",
      nav_dl: "Download",
      hero_badge: "WINDOWS 10/11 x64 · NATIVE C# / GDI+ · NO RTSS OR DLL INJECTION",
      hero_title: "True FPS and hardware telemetry without injecting into games.",
      hero_sub: "Measure real FPS, 1% Low, and frame times across DirectX 9–12, Vulkan, and OpenGL using Windows ETW (PresentMon method). Anti-cheat friendly; runs on a 2nd monitor, click-through Mini HUD, phone via QR, or OBS Browser Source.",
      cta_dl: "Download — v60 (.exe)",
      cta_gh: "GitHub Source",
      cta_store: "Pro: $4.99 on Steam & MS Store (Soon)",
      m_fps: "RTSS-Free FPS & 1% Low",
      m_cpu: "Idle CPU Overhead",
      m_drv: "Silent PawnIO Driver",
      m_api: "Anti-Cheat Safe",
      sim_dash: "2nd Screen",
      sim_hud: "Mini HUD",
      sim_obs: "OBS Overlay",
      sim_fps_h: "ETW REALTIME FPS · GAME SESSION",
      sim_low1: "1% Low",
      sim_ft: "Frame Time",
      sim_per_h: "DEVICES & AUDIO",
      sim_prof: "Profile: Gaming",
      sim_hud_note: "Uses a WS_EX_TRANSPARENT layer so mouse clicks pass straight to your game. Works over fullscreen titles even on single-monitor PCs.",
      fps_kicker: "FPS ENGINE",
      fps_t: "Why ETW-Based FPS Instead of RTSS?",
      fps_s: "Traditional OSD overlays inject DLLs into game processes. OnMon reads DXGI/D3D frame events externally from the Windows kernel.",
      fp1_t: "Zero Injection, Anti-Cheat Friendly",
      fp1_d: "Never touches game memory or hooks DirectX/Vulkan in Vanguard, FACEIT, Easy Anti-Cheat, or BattlEye titles. Supports DX9–12, Vulkan, and OpenGL.",
      fp2_t: "True 1% Low & Frame Time (ms)",
      fp2_d: "Average FPS hides micro-stutters. OnMon tracks per-frame milliseconds to compute true 1% Low and automatically logs 1+ minute sessions to CSV.",
      fp3_t: "Automatic Gaming Mode & Audio Switch",
      fp3_d: "When a game launches, OnMon can switch your 2nd monitor to Gaming HUD and activate your headset audio profile, restoring everything on exit.",
      feat_kicker: "HARDWARE & CONTROL",
      feat_t: "More Than Numbers — Complete Control Center",
      feat_s: "Zero Electron/Chromium bloat. All hardware sensors, layouts, audio routing, and wireless peripherals in one native ~20 MB executable.",
      f1_t: "2nd Monitor, Case Screen & Win+D Desktop Mode",
      f1_d: "Scales to any screen from 1080p monitors to 800×480 / 1024×600 internal case displays. Desktop mode stays pinned above the wallpaper and ignores Win+D.",
      f2_t: "Phone / Tablet 2nd Screen (LAN + QR)",
      f2_d: "Enable LAN sharing in Settings to generate an offline QR code. Scan with any phone or tablet on your Wi-Fi for an instant wireless sensor screen.",
      f3_t: "Windows 11 Core Isolation (HVCI) Compatible",
      f3_d: "Legacy WinRing0 drivers are blocked on Windows 11. OnMon silently installs the signed PawnIO driver in the background so CPU power and fan RPMs work with HVCI on.",
      f4_t: "Multi-Brand Wireless Battery & Audio Mixer",
      f4_d: "Automatically reads battery levels from ASUS ROG, Razer, Corsair, Logitech, SteelSeries, and Bluetooth devices. One-click audio output switching and media controls.",
      f5_t: "S.M.A.R.T. Disk Health & TBW",
      f5_d: "Displays remaining drive life (%), total data written (TBW), and temperatures for NVMe/SATA drives inside the Disk Health widget.",
      f6_t: "Privacy First, Zero Unwanted Location Prompts",
      f6_d: "Reads network adapter state without triggering Windows Location notifications. City-based weather and prayer times are off by default unless you opt in.",
      cmp_kicker: "ALTERNATIVES COMPARISON",
      cmp_t: "How OnMon Compares to Popular Tools",
      cmp_s: "Key differences for users searching for MSI Afterburner + RTSS, AIDA64 SensorPanel, HWiNFO, CapFrameX, or NZXT CAM alternatives.",
      c_col: "Feature",
      c_r1: "FPS Measurement (DLL Injection)",
      c_etw: "ETW (No Injection)",
      c_hook: "RTSS DLL Hook",
      c_rtss_req: "Requires RTSS",
      c_rtss_req2: "Requires RTSS",
      c_mix: "ETW / Hook",
      c_r2: "1% Low + Frametime + Session CSV",
      c_builtin: "Built-in Automatic",
      c_manual: "Manual Hotkey Setup",
      c_no: "No",
      c_no2: "Plugin Required",
      c_cap_only: "CapFrameX Only",
      c_r3: "2nd Screen + Mini HUD + Phone QR + OBS",
      c_all4: "All 4 Built-In",
      c_osd: "OSD Only",
      c_sp: "Panel Only",
      c_rm: "Desktop Skins",
      c_cam: "Desktop Only",
      c_r4: "Win 11 Core Isolation (HVCI)",
      c_pawn: "Silent PawnIO",
      c_part: "Partial",
      c_ok: "Supported",
      c_ok2: "Supported",
      c_ok3: "Supported",
      c_r5: "Audio Profiles, Battery & RAM Usage",
      c_light: "~20 MB · Built-In",
      c_none: "None · Light",
      c_none2: "None · Light",
      c_plug: "Plugins Required",
      c_heavy: "~250+ MB (Electron)",
      c_r6: "Pricing Model",
      c_price: "Free / $4.99 Pro",
      c_free_c: "Freeware (Closed)",
      c_aida_p: "$59.95 / Year",
      c_free_l: "Free / Pro",
      c_free_cam: "Free (Account)",
      pr_kicker: "TRANSPARENT PRICING",
      pr_t: "Core Monitoring Free, Pro One-Time $4.99",
      pr_s: "No subscriptions. We never paywall hardware sensors; Pro unlocks advanced layout customization, multi-device screens, and automation.",
      pf_sub: "GitHub Open-Source Edition",
      pf_1: "All CPU, GPU, RAM, Fan, Network & S.M.A.R.T. sensors",
      pf_2: "ETW / PresentMon true FPS, 1% Low & frame time",
      pf_3: "Single-monitor Mini HUD & 2nd-monitor Desktop Mode",
      pf_4: "4 starter layouts (Classic, Bento, Zen, Gaming HUD) + 4 themes",
      pf_5: "Multi-brand wireless headset/mouse battery indicator",
      pf_6: "Audio output switcher, power timer & thermal alerts",
      pf_btn: "Download Free from GitHub",
      pp_sub: "Steam & Microsoft Store full edition (or license key)",
      pp_1: "3-Panel Visual Layout Studio & unlimited .onmon templates",
      pp_2: "14+ built-in layouts, 21+ themes & Community Gallery",
      pp_3: "Phone / Tablet 2nd Screen (LAN + QR Code)",
      pp_4: "OBS Streamer Overlay (/overlay transparent Browser Source)",
      pp_5: "Auto Game Audio Profile, Auto Night Mode & Live Tray °C",
      pp_6: "CSV session export & full .onmonbak backup/restore",
      pp_soon: "Steam & Microsoft Store — $4.99 (Coming Soon)",
      pp_btn: "Follow Releases on GitHub",
      faq_kicker: "FREQUENTLY ASKED QUESTIONS",
      faq_t: "Common Questions from Search",
      q1_t: "How does OnMon measure FPS without RivaTuner (RTSS) or MSI Afterburner?",
      q1_d: "OnMon uses Microsoft's PresentMon ETW (Event Tracing for Windows) approach to observe DXGI/D3D frame presentation events from the Windows kernel—measuring real FPS, 1% Low, and frame time with zero DLL injection.",
      q2_t: "Is it safe with Anti-Cheat (Valorant, CS2, FACEIT, EAC)?",
      q2_d: "Yes. Unlike hooking overlays, OnMon never injects DLLs or modifies game memory. The Mini HUD is a standard WS_EX_TRANSPARENT click-through Windows overlay window.",
      q3_t: "Can OnMon replace AIDA64 SensorPanel or HWiNFO?",
      q3_d: "Yes. It bundles LibreHardwareMonitor, NVML, and silent PawnIO support out of the box. You can drive a 2nd monitor, an internal 5\"/7\" case screen, or a phone/tablet via QR.",
      q4_t: "Does it work with Windows 11 Memory Integrity (HVCI) enabled?",
      q4_d: "Yes. Legacy WinRing0 drivers fail under HVCI, whereas OnMon silently installs the signed PawnIO driver so CPU wattage and motherboard fan RPMs work cleanly.",
      q5_t: "Does it collect telemetry or trigger Windows location prompts?",
      q5_d: "No. Zero analytics or usage telemetry leaves your PC. Network reading avoids wlanapi location triggers, and city-based weather/prayer features stay off unless you explicitly enable them.",
      foot_desc: "Native C# / GDI+ Windows Hardware & FPS Monitor",
      foot_pro: "Pro ($4.99)"
    }
  };

  var themes = {
    frost: { a1: "#00c8ff", a2: "#38bdf8" },
    rog: { a1: "#ff4a00", a2: "#ffa21a" },
    cyber: { a1: "#fcee0a", a2: "#00f0ff" },
    nzxt: { a1: "#8b5cf6", a2: "#d08bff" },
    oled: { a1: "#38bdf8", a2: "#22c55e" }
  };

  function setLang(lang) {
    var dict = T[lang] || T.tr;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem("onmon_lang", lang); } catch (e) {}
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
  });

  var curAccent = "#00c8ff";
  document.querySelectorAll(".swatch").forEach(function (sw) {
    sw.addEventListener("click", function () {
      var id = sw.getAttribute("data-theme");
      var th = themes[id] || themes.frost;
      curAccent = th.a1;
      document.documentElement.style.setProperty("--sim-a1", th.a1);
      document.documentElement.style.setProperty("--sim-a2", th.a2);
      document.querySelectorAll(".swatch").forEach(function (x) { x.classList.remove("active"); });
      sw.classList.add("active");
      drawChart();
    });
  });

  document.querySelectorAll(".mode-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-simmode");
      document.querySelectorAll(".mode-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      document.getElementById("simDash").classList.toggle("hidden", mode !== "dash");
      document.getElementById("simHud").classList.toggle("hidden", mode !== "hud");
      document.getElementById("simObs").classList.toggle("hidden", mode !== "obs");
    });
  });

  // Live FPS + Frame-Time Sparkline
  var fpsHistory = [];
  for (var i = 0; i < 36; i++) fpsHistory.push(152 + Math.round(Math.sin(i * 0.45) * 14));

  function drawChart() {
    var cv = document.getElementById("fpsChart");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d");
    var w = cv.width, h = cv.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle horizontal guide lines
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (var g = 1; g <= 3; g++) {
      var gy = Math.round((h / 4) * g) + 0.5;
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    var minF = 110, maxF = 195;
    var step = w / (fpsHistory.length - 1);

    ctx.beginPath();
    for (var j = 0; j < fpsHistory.length; j++) {
      var x = j * step;
      var norm = Math.max(0, Math.min(1, (fpsHistory[j] - minF) / (maxF - minF)));
      var y = h - 6 - norm * (h - 14);
      if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = curAccent;
    ctx.lineWidth = 2.2;
    ctx.lineJoin = "round";
    ctx.stroke();

    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    var grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgba(0, 200, 255, 0.22)");
    grad.addColorStop(1, "rgba(0, 200, 255, 0.0)");
    ctx.fillStyle = grad;
    ctx.fill();
  }

  var tick = 0;
  function stepSim() {
    tick++;
    var cpuL = 26 + Math.round(Math.sin(tick * 0.7) * 7 + (tick % 3));
    var cpuT = 52 + Math.round(cpuL * 0.14);
    var gpuL = 78 + Math.round(Math.cos(tick * 0.5) * 9);
    var gpuT = 60 + Math.round(gpuL * 0.08);
    var fps = 160 + Math.round(Math.sin(tick * 0.6) * 16 + (Math.random() * 8 - 4));
    var low1 = Math.max(96, fps - 24 - (tick % 5));
    var ft = (1000 / fps).toFixed(1);
    var ram = 45 + (tick % 3);

    fpsHistory.shift();
    fpsHistory.push(fps);
    drawChart();

    document.getElementById("sFps").textContent = fps;
    document.getElementById("sLow1").textContent = low1;
    document.getElementById("sFrame").textContent = ft + " ms";
    document.getElementById("sCpuL").textContent = cpuL + "%";
    document.getElementById("sCpuT").textContent = cpuT + "°C";
    document.getElementById("sCpuW").textContent = (36 + Math.round(cpuL * 0.45)) + " W";
    document.getElementById("bCpu").style.width = cpuL + "%";
    document.getElementById("sGpuL").textContent = gpuL + "%";
    document.getElementById("sGpuT").textContent = gpuT + "°C";
    document.getElementById("sGpuW").textContent = (145 + Math.round(gpuL * 0.75)) + " W";
    document.getElementById("bGpu").style.width = gpuL + "%";
    document.getElementById("sRam").textContent = ram + "%";
    document.getElementById("bRam").style.width = ram + "%";

    document.getElementById("hFps").textContent = fps + " FPS (" + low1 + ")";
    document.getElementById("hCpu").textContent = "CPU " + cpuT + "°C " + cpuL + "%";
    document.getElementById("hGpu").textContent = "GPU " + gpuT + "°C " + gpuL + "%";
    document.getElementById("hRam").textContent = "RAM " + ram + "%";

    document.getElementById("oFps").textContent = fps;
    document.getElementById("oLow").textContent = "(" + low1 + ")";
    document.getElementById("oCpuT").textContent = cpuT + "°C";
    document.getElementById("oCpuL").textContent = cpuL + "%";
    document.getElementById("oGpuT").textContent = gpuT + "°C";
    document.getElementById("oGpuL").textContent = gpuL + "%";
    document.getElementById("oRam").textContent = ram + "%";
  }

  var saved = null;
  try { saved = localStorage.getItem("onmon_lang"); } catch (e) {}
  if (!saved && navigator.language && !navigator.language.toLowerCase().startsWith("tr")) saved = "en";
  setLang(saved || "tr");

  drawChart();
  setInterval(stepSim, 1300);
})();
