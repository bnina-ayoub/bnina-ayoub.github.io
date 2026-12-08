/* ==========================================================================
   AYOUB BNINA — BILINGUAL I18N DICTIONARY (EN ↔ TR)
   ========================================================================== */

window.PORTFOLIO_I18N = {
  en: {
    meta: {
      title: 'Ayoub Bnina — Embedded Robotics, RTOS Firmware & Real-Time Autonomy',
      description: 'Dark interactive engineering portfolio of Ayoub Bnina — Embedded Robotics, Zephyr/FreeRTOS/ThreadX Firmware, Counter-UAS HIL Autonomy, ROS 2 / micro-ROS & Edge AI.'
    },
    text: {
      'nav.aerotrack': 'AeroTrack',
      'nav.teknofest': 'Teknofest',
      'nav.systems': 'Systems',
      'nav.career': 'Career',
      'nav.awards': 'Awards',
      'nav.contact': 'Contact',
      'nav.terminal': 'Terminal',
      'nav.pdf': 'PDF Dossier ↓',

      'hero.livePill': 'Samsun, Türkiye · Open to Embedded & Autonomy Roles',
      'hero.ctaExplore': 'Explore AeroTrack HIL →',
      'hero.ctaPdf': 'View A4 PDF ↗',
      'hero.trustZephyr': '✓ Zephyr RTOS Merged PR',
      'hero.trustIeee': '◉ IEEE Sensors (Under Review)',
      'hero.trustTeknofest': '✈ Team Leader · OMÜ SUNGUR (TEKNOFEST)',
      'hero.trustLangs': '🇹🇷 TR · EN · FR · AR',

      'deck.oscLabel': 'PID VISUAL SERVOING ERROR TRACE (EMA α=0.60)',
      'deck.oscStatus': 'CONVERGED · 8.35 ms',
      'deck.engSub': 'MSc CompEng · OMU · ENSI MSc',

      'kpi.speedLbl': 'AeroTrack Speed',
      'kpi.speedSub': '2.9 ms min · −52.3% GFLOPs',
      'kpi.hilLbl': 'C-UAS HIL Loop',
      'kpi.hilSub': '85.1% IDF1 · Dual TensorRT',
      'kpi.zephyrVal': 'Merged',
      'kpi.zephyrLbl': 'Zephyr RTOS PR',
      'kpi.zephyrSub': 'NXP MCXA eQDC Sensor API',
      'kpi.podiumLbl': 'Contests & Hackathons',
      'kpi.podiumSub': '1st & 2nd ECPC · 3rd · 3/5 TWISE',
      'kpi.ieeeLbl': 'Sensors Journal',
      'kpi.ieeeSub': 'Submitted · Under Review',

      'at.eyebrow': '01 / Flagship Architecture',
      'at.title': 'AeroTrack Counter-UAS HIL Workbench',
      'at.note': 'Cleanly organized across three interactive views: inspect the 4-node real-time bus, toggle Workstation vs. Jetson benchmarks, or watch the synced simulation-to-hardware demo.',
      'at.ieeeBadge': 'IEEE SENSORS JOURNAL · UNDER REVIEW',
      'at.repoBtn': 'AeroTrack Repo ↗',
      'at.tabArch': '01 · Interactive 4-Node Bus',
      'at.tabBench': '02 · Paper Benchmarks (Table V)',
      'at.tabMedia': '03 · Live HIL Video & Diagrams',

      'at.n1Step': 'NODE 01',
      'at.n1Title': 'Isaac Sim Digital Twin',
      'at.n1Sub': '20-UAV swarm + EMA + PID servoing',
      'at.n2Step': 'NODE 02',
      'at.n2Bus': 'EDGE AI',
      'at.n2Title': 'AeroTrack TensorRT',
      'at.n2Sub': 'P3 early-exit gate · 13.46 GFLOPs',
      'at.n3Step': 'NODE 03',
      'at.n3Bus': 'GATEWAY',
      'at.n3Title': 'STM32F4 micro-ROS',
      'at.n3Sub': 'JointState → 8-byte DMA struct',
      'at.n4Step': 'NODE 04',
      'at.n4Bus': 'ACTUATION',
      'at.n4Title': 'NXP FRDM-MCXA Zephyr',
      'at.n4Sub': 'LPUART ISR → 4:1/3:1 geared steppers',

      'at.benchTitle': 'Quantified Latency, Throughput & Energy Gains',
      'at.benchSub': 'Switch hardware profiles to compare Baseline vs. AeroTrack P3 Early-Exit + NWD.',
      'at.btnWs': 'Workstation RTX',
      'at.btnJetson': 'NVIDIA Jetson Edge',

      'at.watchBtn': '▶ Watch Full HD HIL Demo (41s)',
      'at.figArch': 'Paper Architecture Diagram',
      'at.figRig': 'Physical Rig + Defended Thesis',
      'at.zoom': 'Zoom ⤢',

      'tf.eyebrow': '02 / Active Mission in Türkiye',
      'tf.title': 'TEKNOFEST · Team OMÜ SUNGUR',
      'tf.note': "Leading our robotics & aerospace squad in Samsun, Türkiye — integrating embedded avionics, RTOS control loops, and onboard perception for Türkiye's premier aerospace festival.",
      'tf.pill': '● TEAM LEADER · SAMSUN, TÜRKİYE',
      'tf.heading': 'Leading Flight-Ready Autonomy with Team OMÜ SUNGUR',

      'sys.eyebrow': '03 / Firmware, Drivers & Hardware Demos',
      'sys.title': 'Selected Engineering Systems',
      'sys.note': 'Hover over any video card for an instant live preview, or click to inspect the full-resolution bench demo and code repository.',
      'sys.fAll': 'All [9]',
      'sys.fRtos': 'RTOS & Drivers',
      'sys.fCuas': 'C-UAS & Robotics',
      'sys.fProto': 'Bare-Metal & Buses',
      'sys.fEdge': 'Edge AI & IoT',

      'sys.1.badge': '✓ UPSTREAM MERGED · HOVER TO PREVIEW',
      'sys.1.play': '▶ Watch FRDM-MCXA156 Demo',
      'sys.1.title': 'The Zephyr Project — Upstream NXP MCXA eQDC Driver',
      'sys.1.btnPlay': '▶ Play Bench Video',
      'sys.1.pr1': 'Merged PR #111927 ↗',
      'sys.1.pr2': 'HW PR #111977 ↗',

      'sys.2.badge': 'DUAL-MCU STACK',
      'sys.2.title': 'C-UAS STM32 + Zephyr Stack',
      'sys.2.ref': '2 REPOS',

      'sys.3.badge': '● LIVE SWV TRACE · HOVER TO PREVIEW',
      'sys.3.play': '▶ Watch ThreadX + SWV Demo',
      'sys.3.title': 'ROS 2 + ThreadX RTOS Pan-Tilt Visual Tracker',
      'sys.3.ref': 'CLOSED-LOOP',
      'sys.3.btnPlay': '▶ Play Demo Video',

      'sys.4.badge': '● CAN BUS DEMO',
      'sys.4.play': '▶ Watch CAN Demo',
      'sys.4.title': '3-Node STM32 CAN Bus Network',
      'sys.4.btnPlay': '▶ Play Video',
      'sys.4.repo': 'Repo ↗',

      'sys.5.badge': 'TIMER INPUT CAPTURE',
      'sys.5.title': 'Auto-UART Baudrate Detector',
      'sys.5.desc': 'Dual-edge Timer Input Capture firmware on STM32F401RE measuring incoming RX bit pulse intervals to infer unknown baud rates dynamically without prior handshake.',
      'sys.5.repo': 'View Repo ↗',

      'sys.6.badge': 'ZERO-HAL REGISTERS',
      'sys.6.title': 'Bare-Metal GPIO & ECPC',
      'sys.6.ref': '2 REPOS',
      'sys.6.desc': 'Custom register-level STM32F4 GPIO driver engineered from the ST Reference Manual paired with 1st-place NRW ECPC non-blocking UART/SPI/I2C firmware challenges.',

      'sys.7.title': 'Quadruped RL Locomotion',
      'sys.7.desc': 'Reinforcement learning gait experiments in MuJoCo using a custom Gymnasium environment for the Unitree Go1, benchmarking torque vs. position policies.',
      'sys.7.repo': 'View Repo ↗',

      'sys.8.badge': '● 7★ GITHUB · HOVER TO PREVIEW',
      'sys.8.play': '▶ Watch ESP32 Actuation Demo',
      'sys.8.title': 'JARVIS — ESP32 Voice-Actuated IoT System',
      'sys.8.btnPlay': '▶ Play Video',
      'sys.8.repo': 'View Repo ↗',

      'sys.9.badge': '3★ GITHUB · RPI 4',
      'sys.9.title': 'Intelligent Surveillance & Access',
      'sys.9.desc': 'Embedded dual-factor facial recognition and student-card verification access control deployed on Raspberry Pi 4 with Azure Cognitive Services.',
      'sys.9.repo': 'View Repo ↗',

      'car.eyebrow': '04 / Experience, Education & Stack',
      'car.title': 'Structured Career Dossier',
      'car.note': 'Cleanly organized into four focused tabs — separating paid industry internships from degrees, voluntary leadership, and verified certifications.',
      'car.tExp': 'Industry Experience [3]',
      'car.tEdu': 'Education & Research [4]',
      'car.tLead': 'Leadership & Teaching [6]',
      'car.tStack': 'Tech Stack & Certs',

      'exp.1.role': 'Embedded Robotics Engineer Intern',
      'exp.1.date': 'FEB 2025 – JUL 2025',
      'exp.1.org': 'OORB (Open Organic Robotics) · Sousse, Tunisia',
      'exp.2.role': 'Robotic Software Developer Intern',
      'exp.2.date': 'JUL 2024 – SEP 2024',
      'exp.2.org': 'SEABOT SARL (MareCustos) · Lac 1, Tunis, Tunisia',
      'exp.3.role': 'Embedded Software Developer Intern',
      'exp.3.date': 'FEB 2024 – JUN 2024',
      'exp.3.org': 'Food4Future (SPIRAW) — ActInCube · ACTIA Engineering Services · Tunisia',
      'exp.lab1': 'SEABOT / MareCustos Lab',
      'exp.lab2': 'Industrial PLC & VFD Lab',

      'edu.1.deg': 'MSc in Computer Engineering (Bilgisayar Mühendisliği)',
      'edu.1.date': 'OCT 2025 – PRESENT',
      'edu.1.org': 'Ondokuz Mayıs University (OMU) · Samsun, Türkiye',
      'edu.2.deg': 'MSc Research in Smart Systems (M2 — AIS)',
      'edu.2.date': 'DEFENDED SEP 2026',
      'edu.2.org': "ENSI — Ecole Nationale des Sciences de l'Informatique · Tunisia",
      'edu.3.deg': 'M1 Research Master — Data Science & Information Retrieval',
      'edu.3.date': 'SEP 2024 – JUN 2025',
      'edu.3.org': 'ISAMM — University of Manouba · Tunisia',
      'edu.4.deg': 'BSc in Computer Engineering (IoT & Embedded Systems)',
      'edu.4.date': 'SEP 2021 – JUL 2024',
      'edu.4.org': 'FST — University of Tunis El Manar · Tunisia',
      'edu.p1': 'OMU · Samsun, Türkiye',
      'edu.p2': 'ENSI MSc Defense',
      'edu.p3': 'FST BSc Graduation',

      'lead.1.title': 'NVIDIA DLI Certified Instructor',
      'lead.1.org': 'NVIDIA · Jan 2025 – Present',
      'lead.2.title': 'Technical AI/ML Lead',
      'lead.2.org': 'GDG On Campus ISAMM · Nov 2024 – Apr 2025',
      'lead.3.title': 'STM32 & Robotics Trainer',
      'lead.3.org': 'Club Robotique ISAMM · Voluntary',
      'lead.3.desc': 'Delivered hands-on microcontroller bring-up, register/HAL coding, and robotics workshops.',
      'lead.4.title': 'Guest PyTorch Instructor',
      'lead.4.org': 'ORBYX ENSI Club · Dec 2025',
      'lead.5.title': 'Head of ML / Tech Member',
      'lead.5.org': 'GDSC ENIT (23–24) & GDSC FST (22–23)',
      'lead.6.title': 'Honorary Student Ambassador',
      'lead.6.org': 'DataCamp Donates · 2024–2025',
      'lead.6.desc': 'Expanded free DataCamp Classrooms AI & data science access across Tunisian universities.',

      'stk.1': '01 · Silicon & Bare-Metal',
      'stk.2': '02 · RTOS, Middleware & Buses',
      'stk.3': '03 · Edge AI, Sim2Real & Control',
      'cert.1.ttl': 'Embedded Systems Essentials with Arm',
      'cert.1.meta': 'Apr 2025 · ID: e48baa42f28c4468a41866d579e5c543',
      'cert.1.badge': 'Verified',
      'cert.2.ttl': 'Certified Instructor: CV Models with Synthetic Data',
      'cert.2.meta': 'Jan 2025 · ID: IMCDpHziQxuX-TfAMHqypw',
      'cert.verify': 'Verify ↗',
      'cert.3.ttl': 'Disaster Risk Monitoring Using Satellite Imagery',
      'cert.3.meta': 'United Nations Satellite Centre Competency',
      'cert.3.badge': 'Aerospace',
      'cert.4.iss': 'TUNSA · Tunisian Space Association',
      'cert.4.ttl': 'Space Summer School — CubeSat Engineering',
      'cert.4.meta': 'Aug 2025 · ADCS, Structure, Space Comms & Power',
      'cert.4.badge': 'Space',
      'cert.5.ttl': 'Industrial Electrical Installations & Schneider PLC',
      'cert.5.meta': 'Written & Oral Exam Certified · VFDs & Power Quality',
      'cert.5.badge': 'Industrial',
      'cert.6.ttl': 'STM32 CAN Bus Engineering Workshop (28 Hours)',
      'cert.6.meta': 'Apr – May 2024 · Multi-Node Hardware Bring-Up',
      'cert.6.badge': 'Embedded',
      'cert.7.iss': 'AWS & Udacity Nanodegree Scholarship',
      'cert.7.ttl': 'AWS ML Fundamentals & AI Programming w/ Python',
      'cert.7.meta': 'Dec 2023 – Aug 2024 · Dual Verified Nanodegrees',
      'cert.8.ttl': 'Azure AI/DP/AZ-900 · Pro Data Scientist · Embedded C',
      'cert.8.meta': 'Verified Credly & DataCamp Credentials (2023–2024)',

      'aw.eyebrow': '05 / Competitions & Honors',
      'aw.title': 'Proven Under Live Hardware Pressure',
      'aw.note': 'National IEEE embedded programming podiums, Horizon Europe hackathon hat-trick, and international scholarship recognition. Click any photo to zoom.',
      'aw.1.rank': '1st Place · 1500 DT',
      'aw.1.meta': 'JUN 2024 · IEEE RAS INSAT × STMICROELECTRONICS × ACTIA',
      'aw.1.title': 'NRW 6.0 — Embedded Programming Champion',
      'aw.2.rank': '2nd Place · 1000 DT',
      'aw.2.meta': '2025 · IEEE RAS INSAT × CSF · 1 PT BEHIND 1ST',
      'aw.2.title': 'NRW 7.0 — ECPC 2.0 Runner-Up',
      'aw.2.desc': 'Back-to-back national podium across advanced real-time STM32 embedded firmware tasks, finishing just one point shy of defending the title.',
      'aw.3.rank': 'Hat-Trick · Won 3/5',
      'aw.3.meta': 'FEB 2025 · HORIZON EUROPE EU GRANT · MASTERMINDS',
      'aw.3.title': 'TWISE Night — Industry Challenge Hat-Trick',
      'aw.3.desc': 'Only team to conquer 3 of 5 challenges: low-connectivity edge AI fetal monitoring (INSAT LISI), predictive risk ML, and computer vision mobile inspection.',
      'aw.4.rank': '3rd Place · Podium',
      'aw.4.title': 'ECPP — Embedded Contest Podium',
      'aw.4.desc': 'Secured 3rd Place implementing STM32 timer input-capture, serial protocol inference, and interrupt-driven algorithms.',
      'aw.5.rank': 'YTB Gov Scholar',
      'aw.5.meta': '2025 – PRESENT · PRESIDENCY FOR TURKS ABROAD (YTB)',
      'aw.5.title': 'Türkiye Bursları & 10th Antalya Camp',
      'aw.5.desc': 'Full Turkish government MSc scholarship (honored by Ambassador Ahmet Misbah Demircan); selected among 180 delegates from 59 countries.',
      'aw.6.rank': '4th · SWAFYTHON',
      'aw.6.title': 'SWAFYTHON & High-Pressure Execution',
      'aw.6.desc': 'Placed 4th at the EU-funded SWAFYTHON Hackathon (ANPR) shipping working prototypes under strict 24-hour delivery constraints.',

      'ex.1.t': 'TUNSA Space Summer School',
      'ex.1.s': 'CubeSat ADCS · Space Comms & Power',
      'ex.2.t': 'Industrial PLC & Power Systems',
      'ex.2.s': 'Schneider Electric · VFDs · P3EI Exam',
      'ex.3.t': '37th COMAR 21.1 km Half-Marathon',
      'ex.3.s': 'Endurance & discipline beyond the bench',

      'ct.eyebrow': '06 / Direct Channel',
      'ct.title': 'Ready to Ship Mission-Critical Firmware & Autonomy.',
      'ct.pdf': 'Download 4-Page A4 PDF ↓',
      'ct.copy': 'Copy Email',
      'ct.term': 'Open Terminal ⌘K',
      'ct.email': 'EMAIL',
      'ct.phone': 'PHONE (TR)'
    },
    html: {
      'hero.h1': 'Embedded Robotics &amp;<br><span class="gradient-text">Real-Time Autonomy.</span>',
      'hero.desc': 'I engineer deterministic <strong>bare-metal &amp; RTOS firmware</strong> and bridge it with <strong>photorealistic Sim-to-Real perception</strong> across <strong>STM32, NXP MCX, NVIDIA Jetson, Zephyr, FreeRTOS, ThreadX, and ROS 2 / micro-ROS</strong>. I am a <strong>Türkiye Bursları (YTB)</strong> MSc Scholar at Ondokuz Mayıs University and the <strong>Team Leader of TEKNOFEST Team OMÜ SUNGUR</strong>.',
      'at.ieeeText': '<strong>AeroTrack: Active Perception &amp; Closed-Loop Control for UAV Swarm Tracking</strong> — ENSI Research MSc Thesis (Defended Sep 2026)',
      'tf.desc': 'Alongside my YTB-funded MSc in Computer Engineering at Ondokuz Mayıs University, I lead <strong>Team OMÜ SUNGUR</strong> in preparation for <strong>TEKNOFEST</strong> — coordinating hardware architecture and real-time integration inside OMU\'s dedicated prototyping workshop (<em>Enerji İstasyonu / Lazer &amp; 3B Üretim</em>).',
      'tf.b1': '<strong>Deterministic Embedded Control:</strong> Applying Zephyr/FreeRTOS scheduling, hardware-in-the-loop verification, and sensor integration to competition hardware.',
      'tf.b2': '<strong>Full Bench-to-Field Workflow:</strong> Rapid hardware bring-up, electrical power instrumentation, and mechanical prototyping inside OMU\'s engineering facility.',
      'tf.b3': '<strong>Seamless Team Integration:</strong> Fluent in <strong>Turkish (C1)</strong>, English (C1), French (C2), and Arabic — ready for immediate contribution to Turkish defense &amp; robotics teams.',
      'sys.1.desc': 'Co-developed a Zephyr Sensor API driver wrapper with an <strong>NXP Semiconductors</strong> engineer binding MCUXpresso HAL + INPUTMUX for the Enhanced Quadrature Decoder (eQDC) peripheral across FRDM-MCXA153/156/266/344/346/366 silicon. Verified live on physical FRDM-MCXA156 hardware.',
      'sys.2.desc': '<strong>STM32F4 FreeRTOS</strong> micro-ROS gateway offloading 8-byte <code>joints_t</code> velocity packets via UART DMA to an <strong>NXP FRDM Zephyr</strong> node driving 4:1/3:1 geared steppers via LPUART ISR + 50% PWM.',
      'sys.3.desc': 'Real-time pan-tilt tracking turret combining <strong>ROS 2 Humble</strong>, <strong>Azure RTOS ThreadX</strong> multi-threaded X/Y control tasks, <strong>micro-ROS</strong> geometry topics, STM32 Timer PWM servo actuation, and real-time PID tuning via SWV Data Trace.',
      'sys.4.desc': 'Multi-node CAN Bus topology across 3× STM32F407 boards with hardware transceivers, gateway <code>StdId</code> acceptance filtering, ADC sampling, and EXTI triggers.',
      'sys.8.desc': 'End-to-end natural-language smart-home platform integrating <strong>ESP32</strong> C++ hardware firmware, relay modules, PIR motion sensors, Microsoft Azure Speech, OpenAI LLM intent parsing, and Firestore cloud sync.',
      'exp.1.b1': 'Engineered embedded control firmware for a dynamic <strong>quadruped robot</strong> spanning <strong>STM32</strong> and <strong>Raspberry Pi</strong>.',
      'exp.1.b2': 'Resolved <strong>DDS and SPI integration bottlenecks</strong> to establish low-jitter <strong>micro-ROS</strong> communication for dynamic locomotion.',
      'exp.1.b3': 'Delivered milestones via daily stand-ups and weekly Agile/Scrum sprints.',
      'exp.2.b1': 'Implemented <strong>Azure RTOS ThreadX</strong> on <strong>STM32U5</strong> for underwater autonomous robot control.',
      'exp.2.b2': 'Deployed <strong>ROS 2</strong> on <strong>NVIDIA Jetson</strong> and architected real-time <strong>micro-ROS</strong> IPC for sensor processing and autonomous navigation.',
      'exp.2.b3': 'Tracked sprint deliverables and issues with Atlassian Jira and Git.',
      'exp.3.b1': 'Developed real-time <strong>FreeRTOS</strong> embedded C/C++ firmware on <strong>STM32H7B3I-DK</strong> for an automated Spirulina cultivation system.',
      'exp.3.b2': 'Built the touchscreen HMI in <strong>TouchGFX</strong> and integrated <strong>ESP8266 Wi-Fi</strong> AT-command telemetry.',
      'edu.1.b1': 'Fully funded <strong>Türkiye Scholarships (YTB)</strong> Government Scholar selected for academic excellence.',
      'edu.1.b2': 'Active embedded autonomy researcher &amp; <strong>Team Leader of TEKNOFEST Team OMÜ SUNGUR</strong>.',
      'edu.2.b1': 'Thesis: <em>AeroTrack: Active Perception &amp; Closed-Loop Control for UAV Swarm Tracking</em> (Prof. Chadlia Jerad).',
      'edu.2.b2': 'Resulting paper submitted to <strong>IEEE Sensors Journal</strong> (currently under review).',
      'lead.1.desc': 'Officially certified to deliver instructor-led workshops on <em>Bootstrapping Computer Vision Models with Synthetic Data</em>.',
      'lead.2.desc': 'Launched the <em>ML Math Club</em> optimization series and directed annual technical workshops.',
      'lead.4.desc': 'Taught <em>Hands-On Artificial Neural Networks with PyTorch</em> with live implementations at ENSI.',
      'lead.5.desc': 'Led multi-campus ML workshops (ENIT × FST) and co-organized the <em>ML Night</em> hackathon.',
      'aw.1.desc': 'Led Team <em>The Callback</em> to 1st Place solving timed STM32F407 bare-metal, UART, SPI, and I2C firmware challenges under live hardware evaluation.',
      'ct.desc': 'Based in Samsun, Türkiye — fluent in <strong>Turkish (C1), English (C1), French (C2), and Arabic</strong>. Available for embedded software, avionics firmware, HIL simulation, and edge-AI robotics engineering roles.',
      'foot.left': '<strong style="color:var(--text)">AYOUB BNINA</strong> · Embedded Robotics · RTOS Firmware · Real-Time Autonomy',
      'foot.right': 'Press <kbd style="padding:2px 6px;border-radius:4px;background:rgba(255,255,255,.08);color:var(--accent)">⌘K</kbd> / <kbd style="padding:2px 6px;border-radius:4px;background:rgba(255,255,255,.08);color:var(--accent)">Ctrl+K</kbd> for Interactive Engineer Terminal · 2026'
    },
    placeholders: {
      cmdInput: 'Type a command (help, whoami, aerotrack, zephyr, teknofest, awards, lang, pdf, contact)...'
    },
    titles: {
      openCmdBtn: 'Open Interactive Engineer Terminal'
    },
    typewriter: [
      'Zephyr RTOS Upstream Silicon Contributor (NXP MCXA eQDC)',
      'AeroTrack C-UAS HIL Architect · 130.7 FPS / 2.9 ms BCET',
      'Team Leader · TEKNOFEST Team OMÜ SUNGUR',
      'IEEE Sensors Journal Manuscript · Currently Under Review',
      'STM32 · NXP MCX · FreeRTOS · ThreadX · ROS 2 / micro-ROS'
    ],
    radar: {
      modeEarlyBtn: 'P3-Exit',
      modeFullBtn: 'Full-FPN',
      gateEarly: 'GATE: P3 EARLY-EXIT',
      gateFull: 'GATE: FULL P3/P4/P5',
      flopsEarly: '13.46 GFLOPs (−52%)',
      flopsFull: '28.24 GFLOPs (100%)',
      fpsEarly: '130.7 FPS',
      fpsFull: '117.9 FPS',
      latEarly: 'BCET 2.9 ms',
      latFull: 'MEAN 8.5 ms',
      lockPrefix: 'LOCK',
      cursorIdle: 'HOVER TO LOCK TARGET',
      cursorAuto: 'AUTO NWD LOCK',
      cursorTracking: 'TRACKING'
    },
    kpis: {
      podiumSuffix: '× Podium'
    },
    hil: [
      {
        title: 'Node 01 · NVIDIA Isaac Sim + ROS 2 Digital Twin',
        desc: 'Photorealistic Counter-UAS simulation spawning 20 kamikaze drones with physics-based pan-tilt actuation. Bridges synthetic telemetry to AeroTrack, runs EMA smoothing (α = 0.60), and executes asymmetrical PID visual servoing.',
        tags: ['NVIDIA Isaac Sim', 'ROS 2', 'EMA α=0.60', 'Asymmetrical PID', '85.1% IDF1'],
        code: `TOPIC: /anti_uav/joint_command\nTYPE : sensor_msgs/msg/JointState\nCTRL : Pan=Velocity | Tilt=Position\nLOOP : 8.35 ms E2E (119.8 FPS)`,
        url: 'https://github.com/bnina-ayoub/Autonomous-CUAS-HIL',
        label: 'Autonomous-CUAS-HIL ↗'
      },
      {
        title: 'Node 02 · AeroTrack Dual-Engine TensorRT Perception',
        desc: 'Edge-optimized UAV swarm tracker built on YOLOX CSP-ECA + ByteTrack with a P3/stride8 Dynamic Spatial Gate. Skips deep P4/P5 compute on clear/confident frames (28.24 → 13.46 GFLOPs) while NWD preserves IDs through swarm crossings.',
        tags: ['TensorRT FP16', 'P3 Early-Exit', 'NWD Association', '130.7 FPS', '−23.4% Jetson Energy'],
        code: `EXIT_GATE  : P3/stride8 (α-IoU Head)\nFULL_PATH  : 28.24 GFLOPs (8.5 ms)\nEARLY_EXIT : 13.46 GFLOPs (2.9 ms)\nPAPER      : IEEE Sensors (Under Review)`,
        url: 'https://github.com/bnina-ayoub/AeroTrack',
        label: 'AeroTrack Repo ↗'
      },
      {
        title: 'Node 03 · STM32F4 FreeRTOS micro-ROS Gateway',
        desc: 'Deterministic communication bridge running stm32_subscriber_node on FreeRTOS. Uses OS thread flags and UART DMA (huart1) to offload 8-byte velocity structs without blocking real-time control.',
        tags: ['STM32F4', 'FreeRTOS', 'micro-ROS Client', 'UART DMA', 'OS Thread Flags'],
        code: `typedef struct __attribute__((packed)) {\n  float pan_velocity;   // 4 bytes\n  float tilt_velocity;  // 4 bytes\n} joints_t;             // 8-byte DMA\nHAL_UART_Transmit_DMA(&huart1, ...);`,
        url: 'https://github.com/bnina-ayoub/CUAS-Actuation-STM32',
        label: 'CUAS-Actuation-STM32 ↗'
      },
      {
        title: 'Node 04 · NXP FRDM-MCXA Zephyr RTOS Actuation Node',
        desc: 'Physical motor execution node on NXP FRDM silicon running Zephyr RTOS. Receives 8-byte joints_t payloads over flexcomm0_lpuart0 ISR, drives 4:1 pan & 3:1 tilt steppers at 50%-duty PWM, and closes position feedback via the upstreamed NXP eQDC driver.',
        tags: ['Zephyr RTOS', 'NXP FRDM-MCXA', 'LPUART ISR', '4:1 & 3:1 Gears', 'Upstream eQDC'],
        code: `f_step = |v| * 254.7 * GEAR_RATIO\nT_pwm  = 1.5 * (1e9 / f_step) ns\nDUTY   = T_pwm / 2  (50% STEP edge)\nUPSTRM : zephyr PR #111927 MERGED`,
        url: 'https://github.com/bnina-ayoub/CUAS-Gateway-Zephyr',
        label: 'CUAS-Gateway-Zephyr ↗'
      }
    ],
    bench: {
      headers: ['Arch', 'Dist', 'Min', 'Mean', 'FPS', 'Energy'],
      workstation: {
        rows: [
          ['Baseline', 'IoU', '6.7 ms', '8.5 ms', '117.2', '1983.9 J', false],
          ['Baseline', 'NWD', '6.4 ms', '8.5 ms', '117.9', '1983.9 J', false],
          ['Early Exit', 'IoU', '2.9 ms', '7.7 ms', '130.7', '1807.1 J', false],
          ['AeroTrack', 'NWD', '2.9 ms', '7.7 ms', '130.7', '1821.6 J', true]
        ],
        bars: [
          ['Compute Reduction (28.24 → 13.46 GFLOPs)', '−52.3% FLOPs', 88],
          ['Best-Case Latency (6.7 → 2.9 ms)', '2.31× Faster', 94],
          ['Throughput Gain (117.2 → 130.7 FPS)', '+11.5% FPS', 76]
        ]
      },
      jetson: {
        rows: [
          ['Baseline', 'IoU', '178.1 ms', '187.9 ms', '5.3', '8924.9 J', false],
          ['Baseline', 'NWD', '188.5 ms', '199.1 ms', '5.0', '9641.3 J', false],
          ['Early Exit', 'IoU', '68.6 ms', '157.1 ms', '6.4', '7754.4 J', false],
          ['AeroTrack', 'NWD', '65.8 ms', '152.6 ms', '6.6', '7389.6 J', true]
        ],
        bars: [
          ['Edge Best-Case Latency (188.5 → 65.8 ms)', '2.86× Faster', 96],
          ['Total Edge Energy Saved (9641 → 7389 J)', '−23.4% Energy', 84],
          ['Edge Throughput Gain (5.0 → 6.6 FPS)', '+32.0% FPS', 89]
        ]
      }
    },
    tfGallery: [
      {
        img: 'assets/images/teknofest-akinci.jpg',
        label: 'Team OMÜ SUNGUR · Bayraktar AKINCI Monument',
        title: 'TEKNOFEST Team OMÜ SUNGUR — Bayraktar AKINCI',
        caption: 'Team OMÜ SUNGUR standing beneath the Baykar Bayraktar AKINCI UCAV monument while preparing our autonomous systems stack for TEKNOFEST.',
        cardTitle: 'Team OMÜ SUNGUR',
        cardSub: 'Bayraktar AKINCI'
      },
      {
        img: 'assets/images/teknofest-workshop.jpg',
        label: 'OMU Workshop · Enerji İstasyonu & 3B Üretim',
        title: 'OMU Engineering Workshop — Enerji İstasyonu',
        caption: 'Dedicated electronics bench, power instrumentation, and laser/3D fabrication lab for TEKNOFEST prototyping.',
        cardTitle: 'Engineering Workshop',
        cardSub: 'Enerji İstasyonu'
      }
    ],
    lightbox: {
      'aerotrack-demo': {
        title: 'AeroTrack Counter-UAS Hardware-in-the-Loop Demo',
        caption: '20-UAV swarm tracking in NVIDIA Isaac Sim (top-left), photorealistic pan-tilt digital twin (center), and physical STM32 + NXP FRDM turret synced in real time (bottom-right).'
      },
      'aerotrack-arch': {
        title: 'AeroTrack P3 Dynamic Early-Exit Architecture',
        caption: 'YOLOX CSP-ECA backbone with P3/stride8 early-exit head and routing gate reducing compute from 28.24 to 13.46 GFLOPs on clear/confident frames.'
      },
      'aerotrack-rig': {
        title: "Physical C-UAS Turret & ENSI Research Master's Thesis",
        caption: 'Physical 3D-printed pan-tilt turret, STM32 + NXP FRDM boards, and defended ENSI Research MSc Thesis.'
      },
      'eqdc-demo': {
        title: 'Upstream Zephyr RTOS — NXP MCXA eQDC Hardware Demo',
        caption: 'Physical FRDM-MCXA156 streaming 12,500+ RPM and absolute encoder position through the co-developed Zephyr Sensor API eQDC driver.'
      },
      'cuas-rig': {
        title: 'C-UAS Dual-MCU Actuation Stack',
        caption: 'STM32F4 FreeRTOS micro-ROS client streaming 8-byte velocity structs via UART DMA to NXP FRDM Zephyr RTOS stepper actuation node.'
      },
      'pantilt-demo': {
        title: 'ROS 2 Humble + ThreadX RTOS Pan-Tilt Aircraft Tracker',
        caption: 'YOLO visual lock on fighter jet target, Azure ThreadX X/Y threads on STM32, live SWV Data Trace error curves, and outdoor pan-tilt turret actuation.'
      },
      'canbus-demo': {
        title: '3-Node STM32F407 CAN Bus Gateway Network',
        caption: 'Three Open407V-D STM32F407 boards networked over twisted-pair CAN transceivers with StdId filtering, ADC potentiometers, EXTI interrupts, and Live Expressions.'
      },
      'jarvis-demo': {
        title: 'JARVIS — ESP32 Voice-Controlled Smart Home System',
        caption: 'Voice-actuated smart relays, motion sensors, and automated window shutters integrating ESP32 C++, Azure Speech STT/TTS, OpenAI LLM, and Firestore.'
      },
      'marecustos': {
        title: 'SEABOT SARL (MareCustos) — micro-ROS on STM32U5',
        caption: 'Engineering lab during the underwater robotics internship bridging ROS 2 on NVIDIA Jetson with micro-ROS on STM32U5.'
      },
      'plc-lab': {
        title: 'Industrial PLC & Electrical Lab (P3EI / Schneider Electric)',
        caption: 'Hands-on industrial automation, VFD motor efficiency, and Schneider Electric PLC lab certification.'
      },
      'omu': {
        title: 'Ondokuz Mayıs University — Samsun, Türkiye',
        caption: 'Starting my YTB-funded MSc in Computer Engineering in Türkiye.'
      },
      'ensi': {
        title: "ENSI Research Master's Defense — Sep 2026",
        caption: 'Defending AeroTrack alongside supervisor Prof. Chadlia Jerad and jury.'
      },
      'fst': {
        title: 'BSc Graduation — FST University of Tunis El Manar',
        caption: 'Computer Engineering (IoT & Embedded Systems) graduation.'
      },
      'nrw6': {
        title: '1st Place — NRW 6.0 Embedded Competitive Programming Contest',
        caption: 'Team The Callback winning 1st Place (1500 DT) in STM32 UART/SPI/I2C live hardware challenges (IEEE RAS INSAT × STMicroelectronics × ACTIA, Jun 2024).'
      },
      'nrw7': {
        title: '2nd Place — NRW 7.0 ECPC 2.0 Runner-Up',
        caption: 'Back-to-back national podium for Team The Callback (1,000 DT), finishing just 1 point behind 1st place (2025).'
      },
      'twise': {
        title: 'Triple Champion (3/5 Hat-Trick) — TWISE Night Challenge',
        caption: 'Team MasterMinds holding the Horizon Europe TWISE Night Challenge trophy — the ONLY team to win 3 out of 5 industry challenges.'
      },
      'ecpp': {
        title: '3rd Place — ECPP Embedded Preparation Contest',
        caption: 'Team The Callback placing 3rd at ECPP organized by IEEE INSAT RAS & CSF.'
      },
      'ytb': {
        title: 'Türkiye Bursları (YTB) Scholar & 10th Antalya Camp',
        caption: 'Representing Tunisia among 180 scholars from 59 countries at the 10th YTB Antalya Youth Camp with YTB President A. Hadi Turus.'
      },
      'swafython': {
        title: 'Rapid Prototyping & SWAFYTHON 4th Place',
        caption: 'Overnight prototyping execution alongside 4th Place at EU4Youth SWAFYTHON Hackathon (ANPR).'
      },
      'tunsa': {
        title: 'TUNSA Space Summer School 2025',
        caption: 'Trained in CubeSat Structure, Space Communications, Satellite ADCS, and Space Power Systems.'
      },
      'p3ei': {
        title: 'P3EI Industrial Electrical & PLC Certification',
        caption: 'Passed written & oral exams for Schneider Electric PLC, VFDs, and industrial energy systems.'
      },
      'marathon': {
        title: '37th COMAR 21.1 km Half-Marathon Finisher',
        caption: 'Completed the 21.1 km COMAR Semi-Marathon — endurance & grit beyond the lab.'
      }
    },
    terminal: {
      welcome: [
        '<span class="cmd-ok">AYOUB BNINA // EMBEDDED ROBOTICS INTERACTIVE SHELL v2.0</span>',
        'Type <span class="cmd-prompt">help</span> or click a quick command below.'
      ],
      unknown: cmd => `<span class="cmd-warn">Unknown command "${cmd}". Type "help" for available commands.</span>`,
      langHint: '<span class="cmd-ok">✓ Switched interface language to English (EN).</span>',
      help: [
        '<span class="cmd-ok">Available commands:</span>',
        '  whoami     — Engineer summary, location &amp; languages',
        '  aerotrack  — Flagship C-UAS HIL architecture &amp; IEEE Sensors paper',
        '  zephyr     — Upstream Zephyr RTOS NXP MCXA eQDC contribution',
        '  teknofest  — Active TEKNOFEST Team OMÜ SUNGUR mission',
        '  awards     — National IEEE embedded &amp; EU hackathon podiums',
        '  stack      — Hardware-to-AI capability layers',
        '  contact    — Direct email, phone, GitHub &amp; LinkedIn',
        '  lang [tr|en] — Switch UI language',
        '  pdf        — Open/download 4-page A4 engineering portfolio PDF',
        '  clear      — Clear terminal output'
      ],
      whoami: [
        '<span class="cmd-ok">AYOUB BNINA</span> // Embedded Robotics &amp; Real-Time Autonomy Engineer',
        'Base      : Samsun, Türkiye (Türkiye Scholarships / YTB MSc Scholar at OMU)',
        'Research  : Defended ENSI MSc Research (Sep 2026) · IEEE Sensors (Under Review)',
        'Languages : Arabic (Native) · French (C2) · English (C1) · Turkish (C1)'
      ],
      aerotrack: [
        '<span class="cmd-ok">AEROTRACK C-UAS HIL STACK</span> [4-Node Closed-Loop Visual Servoing]',
        'Throughput: 130.7 FPS (2.9 ms min) · −52.3% FLOPs (28.24 → 13.46 GFLOPs)',
        'Jetson    : −23.4% Energy (9641 J → 7389 J) · 8.35 ms HIL · 85.1% IDF1',
        'Hardware  : Isaac Sim + TensorRT → STM32F4 FreeRTOS DMA → NXP MCXA Zephyr'
      ],
      zephyr: [
        '<span class="cmd-ok">THE ZEPHYR PROJECT — UPSTREAM CONTRIBUTOR</span>',
        'Driver    : NXP MCXA Enhanced Quadrature Decoder (eQDC) Sensor API Wrapper',
        'Collab    : Co-developed with NXP Semiconductors engineer (MCUXpresso HAL + INPUTMUX)',
        'PRs       : zephyrproject-rtos/zephyr #111927 (MERGED) &amp; #111977 (FRDM-MCXA156)'
      ],
      teknofest: [
        '<span class="cmd-warn">ACTIVE MISSION: TEAM LEADER · TEKNOFEST TEAM OMÜ SUNGUR</span>',
        'Location  : Ondokuz Mayıs University (Enerji İstasyonu &amp; 3B Üretim Lab)',
        'Focus     : Leading flight-grade RTOS firmware, HIL verification &amp; onboard perception'
      ],
      awards: [
        '<span class="cmd-ok">PODIUM RECORD:</span>',
        '  1st Place — NRW 6.0 ECPC (STM32 UART/SPI/I2C · STMicroelectronics / ACTIA)',
        '  2nd Place — NRW 7.0 ECPC 2.0 (1 point behind 1st · IEEE RAS INSAT)',
        '  Hat-Trick — TWISE Night Challenge (Won 3/5 industry challenges · Horizon Europe)',
        '  3rd Place — ECPP Embedded Contest · 4th Place — SWAFYTHON (EU4Youth)'
      ],
      stack: [
        'L1 Silicon : STM32 (F4/H7/U5), NXP MCXA, ARM Cortex-M, ESP32, Bare-Metal C/C++',
        'L2 RTOS/Bus: Zephyr RTOS, FreeRTOS, ThreadX, ROS 2/micro-ROS, CAN, UART/SPI/I2C, PLC',
        'L3 Edge AI : NVIDIA Isaac Sim, TensorRT FP16, Jetson, PyTorch, YOLOX, NWD, MuJoCo'
      ],
      contact: [
        'Email    : bninayoub.pro@gmail.com',
        'Phone    : +90 501 631 10 31',
        'GitHub   : https://github.com/bnina-ayoub',
        'LinkedIn : https://www.linkedin.com/in/ayoub-bnina'
      ],
      pdf: '<span class="cmd-ok">✓ Launching Ayoub_Bnina_Engineering_Portfolio.pdf...</span>'
    },
    toast: {
      copied: '✓ Copied bninayoub.pro@gmail.com',
      langSwitched: '✓ Language switched to English'
    }
  },

  tr: {
    meta: {
      title: 'Ayoub Bnina — Gömülü Robotik, RTOS Yazılımı ve Gerçek Zamanlı Otonomi',
      description: 'Ayoub Bnina interaktif mühendislik portfolyosu — Gömülü Robotik, Zephyr/FreeRTOS/ThreadX RTOS, Counter-UAS HIL Otonomi, ROS 2 / micro-ROS ve Uç Yapay Zeka.'
    },
    text: {
      'nav.aerotrack': 'AeroTrack',
      'nav.teknofest': 'Teknofest',
      'nav.systems': 'Sistemler',
      'nav.career': 'Kariyer',
      'nav.awards': 'Ödüller',
      'nav.contact': 'İletişim',
      'nav.terminal': 'Terminal',
      'nav.pdf': 'PDF Dosyası ↓',

      'hero.livePill': 'Samsun, Türkiye · Gömülü Sistem & Otonomi Rollerine Açık',
      'hero.ctaExplore': 'AeroTrack HIL İncele →',
      'hero.ctaPdf': 'A4 PDF Aç ↗',
      'hero.trustZephyr': '✓ Zephyr RTOS Upstream Katkıcı',
      'hero.trustIeee': '◉ IEEE Sensors (Hakem Sürecinde)',
      'hero.trustTeknofest': '✈ Takım Lideri · OMÜ SUNGUR (TEKNOFEST)',
      'hero.trustLangs': '🇹🇷 TR · EN · FR · AR',

      'deck.oscLabel': 'PID GÖRSEL SERVO HATA İZİ (EMA α=0.60)',
      'deck.oscStatus': 'YAKINSADI · 8.35 ms',
      'deck.engSub': 'Bilgisayar Müh. YL · OMÜ · ENSI YL',

      'kpi.speedLbl': 'AeroTrack Hızı',
      'kpi.speedSub': '2.9 ms min · −%52.3 GFLOPs',
      'kpi.hilLbl': 'C-UAS HIL Döngüsü',
      'kpi.hilSub': '%85.1 IDF1 · Çift TensorRT',
      'kpi.zephyrVal': 'Onaylandı',
      'kpi.zephyrLbl': 'Zephyr RTOS PR',
      'kpi.zephyrSub': 'NXP MCXA eQDC Sensör API',
      'kpi.podiumLbl': 'Yarışma ve Hackathon',
      'kpi.podiumSub': '1. & 2. ECPC · 3. · 3/5 TWISE',
      'kpi.ieeeLbl': 'Sensors Dergisi',
      'kpi.ieeeSub': 'Gönderildi · Hakem İncelemesinde',

      'at.eyebrow': '01 / Amiral Gemisi Mimari',
      'at.title': 'AeroTrack Counter-UAS HIL Çalışma Tezgahı',
      'at.note': 'Üç etkileşimli görünümde yapılandırıldı: 4 düğümlü gerçek zamanlı veri yolunu inceleyin, İş İstasyonu ve Jetson kıyaslamalarını değiştirin veya eşzamanlı simülasyon-donanım demosunu izleyin.',
      'at.ieeeBadge': 'IEEE SENSORS JOURNAL · HAKEM İNCELEMESİNDE',
      'at.repoBtn': 'AeroTrack Reposu ↗',
      'at.tabArch': '01 · İnteraktif 4-Düğüm Veriyolu',
      'at.tabBench': '02 · Makale Kıyaslamaları (Tablo V)',
      'at.tabMedia': '03 · Canlı HIL Videosu & Diyagramlar',

      'at.n1Step': 'DÜĞÜM 01',
      'at.n1Title': 'Isaac Sim Dijital İkiz',
      'at.n1Sub': '20-İHA sürüsü + EMA + PID servo kontrol',
      'at.n2Step': 'DÜĞÜM 02',
      'at.n2Bus': 'UÇ YAPAY ZEKA',
      'at.n2Title': 'AeroTrack TensorRT',
      'at.n2Sub': 'P3 erken çıkış kapısı · 13.46 GFLOPs',
      'at.n3Step': 'DÜĞÜM 03',
      'at.n3Bus': 'AĞ GEÇİDİ',
      'at.n3Title': 'STM32F4 micro-ROS',
      'at.n3Sub': 'JointState → 8-bayt DMA paketi',
      'at.n4Step': 'DÜĞÜM 04',
      'at.n4Bus': 'EYLEYİCİ',
      'at.n4Title': 'NXP FRDM-MCXA Zephyr',
      'at.n4Sub': 'LPUART ISR → 4:1/3:1 redüksiyonlu step',

      'at.benchTitle': 'Ölçümlenmiş Gecikme, İşlem Hızı ve Enerji Kazanımları',
      'at.benchSub': 'Taban model ile AeroTrack P3 Erken Çıkış + NWD sonuçlarını karşılaştırmak için donanım profilini seçin.',
      'at.btnWs': 'İş İstasyonu RTX',
      'at.btnJetson': 'NVIDIA Jetson Uç',

      'at.watchBtn': '▶ Full HD HIL Demosunu İzle (41 sn)',
      'at.figArch': 'Makale Mimari Diyagramı',
      'at.figRig': 'Fiziksel Düzenek + Savunulan Tez',
      'at.zoom': 'Büyüt ⤢',

      'tf.eyebrow': '02 / Türkiye’de Aktif Görev',
      'tf.title': 'TEKNOFEST · Takım OMÜ SUNGUR',
      'tf.note': 'Samsun, Türkiye’de robotik ve havacılık takımımıza liderlik ediyorum — TEKNOFEST için gömülü aviyonik, RTOS kontrol döngüleri ve yerleşik algılama sistemlerini entegre ediyoruz.',
      'tf.pill': '● TAKIM LİDERİ · SAMSUN, TÜRKİYE',
      'tf.heading': 'Takım OMÜ SUNGUR ile Uçuşa Hazır Otonomi Liderliği',

      'sys.eyebrow': '03 / Donanım Yazılımı, Sürücüler ve Demolar',
      'sys.title': 'Seçili Mühendislik Sistemleri',
      'sys.note': 'Anlık önizleme için video kartlarının üzerine gelin veya tam çözünürlüklü laboratuvar demosunu ve kod deposunu incelemek için tıklayın.',
      'sys.fAll': 'Tümü [9]',
      'sys.fRtos': 'RTOS & Sürücüler',
      'sys.fCuas': 'C-UAS & Robotik',
      'sys.fProto': 'Bare-Metal & Haberleşme',
      'sys.fEdge': 'Uç Yapay Zeka & IoT',

      'sys.1.badge': '✓ UPSTREAM ONAYLI · ÖNİZLEME İÇİN ÜZERİNE GELİN',
      'sys.1.play': '▶ FRDM-MCXA156 Demosunu İzle',
      'sys.1.title': 'The Zephyr Project — Upstream NXP MCXA eQDC Sürücüsü',
      'sys.1.btnPlay': '▶ Test Videosunu Oynat',
      'sys.1.pr1': 'Birleştirilen PR #111927 ↗',
      'sys.1.pr2': 'Donanım PR #111977 ↗',

      'sys.2.badge': 'ÇİFT-MCU MİMARİ',
      'sys.2.title': 'C-UAS STM32 + Zephyr Yığını',
      'sys.2.ref': '2 REPO',

      'sys.3.badge': '● CANLI SWV İZİ · ÖNİZLEME İÇİN ÜZERİNE GELİN',
      'sys.3.play': '▶ ThreadX + SWV Demosunu İzle',
      'sys.3.title': 'ROS 2 + ThreadX RTOS Pan-Tilt Görsel Takip Sistemi',
      'sys.3.ref': 'KAPALI DÖNGÜ',
      'sys.3.btnPlay': '▶ Demo Videosunu Oynat',

      'sys.4.badge': '● CAN BUS DEMOSU',
      'sys.4.play': '▶ CAN Demosunu İzle',
      'sys.4.title': '3 Düğümlü STM32 CAN Bus Ağı',
      'sys.4.btnPlay': '▶ Videoyu Oynat',
      'sys.4.repo': 'Repo ↗',

      'sys.5.badge': 'TIMER INPUT CAPTURE',
      'sys.5.title': 'Otomatik UART Baud Hızı Algılayıcı',
      'sys.5.desc': 'STM32F401RE üzerinde ön el sıkışma olmaksızın gelen RX bit darbe aralıklarını ölçerek bilinmeyen baud hızlarını dinamik çıkaran çift kenarlı Timer Input Capture yazılımı.',
      'sys.5.repo': 'Repoyu Gör ↗',

      'sys.6.badge': 'HAL-SIZ REGISTER SÜRÜCÜ',
      'sys.6.title': 'Bare-Metal GPIO & ECPC Çözümleri',
      'sys.6.ref': '2 REPO',
      'sys.6.desc': 'ST Referans Kılavuzu üzerinden sıfırdan yazılmış yazmaç düzeyinde STM32F4 GPIO sürücüsü ve NRW ECPC 1.’lik getiren kesmesiz UART/SPI/I2C çözümleri.',

      'sys.7.title': 'Dört Ayaklı Robot RL Hareket Kontrolü',
      'sys.7.desc': 'Unitree Go1 için özel Gymnasium ortamında MuJoCo pekiştirmeli öğrenme (RL) yürüyüş deneyleri; tork ve konum kontrol politikalarının kıyaslanması.',
      'sys.7.repo': 'Repoyu Gör ↗',

      'sys.8.badge': '● 7★ GITHUB · ÖNİZLEME İÇİN ÜZERİNE GELİN',
      'sys.8.play': '▶ ESP32 Eylem Demosunu İzle',
      'sys.8.title': 'JARVIS — ESP32 Sesli Komut IoT Sistemi',
      'sys.8.btnPlay': '▶ Videoyu Oynat',
      'sys.8.repo': 'Repoyu Gör ↗',

      'sys.9.badge': '3★ GITHUB · RPI 4',
      'sys.9.title': 'Akıllı Gözetim ve Geçiş Kontrolü',
      'sys.9.desc': 'Raspberry Pi 4 ve Azure Cognitive Services kullanılarak geliştirilmiş çift faktörlü yüz tanıma ve öğrenci kimlik kartı doğrulama güvenlik sistemi.',
      'sys.9.repo': 'Repoyu Gör ↗',

      'car.eyebrow': '04 / Deneyim, Eğitim ve Teknoloji Yığını',
      'car.title': 'Yapılandırılmış Kariyer Dosyası',
      'car.note': 'Dört odaklı sekmede düzenlendi — endüstri stajları akademik derecelerden, gönüllü liderlikten ve doğrulanmış sertifikalardan net şekilde ayrıldı.',
      'car.tExp': 'Endüstri Deneyimi [3]',
      'car.tEdu': 'Eğitim ve Araştırma [4]',
      'car.tLead': 'Liderlik ve Eğitmenlik [6]',
      'car.tStack': 'Teknoloji Yığını & Sertifikalar',

      'exp.1.role': 'Gömülü Robotik Mühendisi Stajyeri',
      'exp.1.date': 'ŞUB 2025 – TEM 2025',
      'exp.1.org': 'OORB (Open Organic Robotics) · Sousse, Tunus',
      'exp.2.role': 'Robotik Yazılım Geliştirici Stajyeri',
      'exp.2.date': 'TEM 2024 – EYL 2024',
      'exp.2.org': 'SEABOT SARL (MareCustos) · Lac 1, Tunus',
      'exp.3.role': 'Gömülü Yazılım Geliştirici Stajyeri',
      'exp.3.date': 'ŞUB 2024 – HAZ 2024',
      'exp.3.org': 'Food4Future (SPIRAW) — ActInCube · ACTIA Engineering Services · Tunus',
      'exp.lab1': 'SEABOT / MareCustos Lab',
      'exp.lab2': 'Endüstriyel PLC & VFD Lab',

      'edu.1.deg': 'Bilgisayar Mühendisliği Yüksek Lisans (Tezli)',
      'edu.1.date': 'EKİ 2025 – DEVAM EDİYOR',
      'edu.1.org': 'Ondokuz Mayıs Üniversitesi (OMÜ) · Samsun, Türkiye',
      'edu.2.deg': 'Akıllı Sistemler Araştırma Yüksek Lisansı (M2 — AIS)',
      'edu.2.date': 'EYL 2026 SAVUNULDU',
      'edu.2.org': 'ENSI — Ulusal Bilgisayar Bilimleri Okulu · Tunus',
      'edu.3.deg': 'M1 Araştırma Yüksek Lisansı — Veri Bilimi & Bilgi Erişimi',
      'edu.3.date': 'EYL 2024 – HAZ 2025',
      'edu.3.org': 'ISAMM — Manouba Üniversitesi · Tunus',
      'edu.4.deg': 'Bilgisayar Mühendisliği Lisans (IoT ve Gömülü Sistemler)',
      'edu.4.date': 'EYL 2021 – TEM 2024',
      'edu.4.org': 'FST — Tunis El Manar Üniversitesi · Tunus',
      'edu.p1': 'OMÜ · Samsun, Türkiye',
      'edu.p2': 'ENSI YL Savunması',
      'edu.p3': 'FST Lisans Mezuniyeti',

      'lead.1.title': 'NVIDIA DLI Sertifikalı Eğitmeni',
      'lead.1.org': 'NVIDIA · Oca 2025 – Günümüz',
      'lead.2.title': 'Teknik Yapay Zeka / ML Lideri',
      'lead.2.org': 'GDG On Campus ISAMM · Kas 2024 – Nis 2025',
      'lead.3.title': 'STM32 ve Robotik Eğitmeni',
      'lead.3.org': 'Club Robotique ISAMM · Gönüllü',
      'lead.3.desc': 'Mikrodenetleyici devreye alma, register/HAL programlama ve gömülü robotik üzerine uygulamalı atölyeler verdim.',
      'lead.4.title': 'Konuk PyTorch Eğitmeni',
      'lead.4.org': 'ORBYX ENSI Kulübü · Ara 2025',
      'lead.5.title': 'Makine Öğrenmesi Bölüm Başkanı / Üye',
      'lead.5.org': 'GDSC ENIT (23–24) & GDSC FST (22–23)',
      'lead.6.title': 'Onursal Öğrenci Elçisi',
      'lead.6.org': 'DataCamp Donates · 2024–2025',
      'lead.6.desc': 'Tunus üniversitelerinde ücretsiz DataCamp Classrooms yapay zeka ve veri bilimi erişimini yaygınlaştırdım.',

      'stk.1': '01 · Silikon ve Bare-Metal',
      'stk.2': '02 · RTOS, Ara Katman & Veriyolları',
      'stk.3': '03 · Uç Yapay Zeka, Sim2Real & Kontrol',
      'cert.1.ttl': 'Arm ile Gömülü Sistemlerin Temelleri',
      'cert.1.meta': 'Nis 2025 · Kimlik: e48baa42f28c4468a41866d579e5c543',
      'cert.1.badge': 'Doğrulandı',
      'cert.2.ttl': 'Sertifikalı Eğitmen: Sentetik Veri ile Bilgisayarlı Görü',
      'cert.2.meta': 'Oca 2025 · Kimlik: IMCDpHziQxuX-TfAMHqypw',
      'cert.verify': 'Doğrula ↗',
      'cert.3.ttl': 'Uydu Görüntüleri ile Afet Riski İzleme',
      'cert.3.meta': 'Birleşmiş Milletler Uydu Merkezi Yetkinlik Belgesi',
      'cert.3.badge': 'Havacılık',
      'cert.4.iss': 'TUNSA · Tunus Uzay Derneği',
      'cert.4.ttl': 'Uzay Yaz Okulu — CubeSat Mühendisliği',
      'cert.4.meta': 'Ağu 2025 · ADCS, Yapısal, Uzay Haberleşmesi & Güç',
      'cert.4.badge': 'Uzay',
      'cert.5.ttl': 'Endüstriyel Elektrik Tesisatları & Schneider PLC',
      'cert.5.meta': 'Yazılı & Sözlü Sınav Onaylı · VFD ve Güç Kalitesi',
      'cert.5.badge': 'Endüstriyel',
      'cert.6.ttl': 'STM32 CAN Bus Mühendislik Atölyesi (28 Saat)',
      'cert.6.meta': 'Nis – May 2024 · Çok Düğümlü Donanım Devreye Alma',
      'cert.6.badge': 'Gömülü',
      'cert.7.iss': 'AWS & Udacity Nanodegree Bursu',
      'cert.7.ttl': 'AWS ML Temelleri & Python ile Yapay Zeka Programlama',
      'cert.7.meta': 'Ara 2023 – Ağu 2024 · Çift Doğrulanmış Nanodegree',
      'cert.8.ttl': 'Azure AI/DP/AZ-900 · Pro Veri Bilimci · Gömülü C',
      'cert.8.meta': 'Doğrulanmış Credly & DataCamp Belgeleri (2023–2024)',

      'aw.eyebrow': '05 / Yarışmalar ve Başarılar',
      'aw.title': 'Canlı Donanım Baskısı Altında Kanıtlandı',
      'aw.note': 'Ulusal IEEE gömülü programlama dereceleri, Horizon Europe hackathon üçlemesi ve uluslararası burs kabulleri. Büyütmek için fotoğraflara tıklayın.',
      'aw.1.rank': '1.’lik · 1500 DT',
      'aw.1.meta': 'HAZ 2024 · IEEE RAS INSAT × STMICROELECTRONICS × ACTIA',
      'aw.1.title': 'NRW 6.0 — Gömülü Programlama Şampiyonu',
      'aw.2.rank': '2.’lik · 1000 DT',
      'aw.2.meta': '2025 · IEEE RAS INSAT × CSF · 1.’NİN 1 PUAN GERİSİNDE',
      'aw.2.title': 'NRW 7.0 — ECPC 2.0 İkinciliği',
      'aw.2.desc': 'İleri seviye gerçek zamanlı STM32 gömülü yazılım görevlerinde üst üste ikinci ulusal kürsü; şampiyonluğu yalnızca tek puanla kaçırdık.',
      'aw.3.rank': 'Hat-Trick · 3/5 Zafer',
      'aw.3.meta': 'ŞUB 2025 · HORIZON EUROPE AB HİBESİ · MASTERMINDS',
      'aw.3.title': 'TWISE Night — Endüstri Yarışması Üçlemesi',
      'aw.3.desc': '5 endüstri görevinden 3’ünü kazanan tek takım: düşük bant genişlikli uç YZ fetal izleme (INSAT LISI), risk tahmini ve görsel mobil denetim.',
      'aw.4.rank': '3.’lük · Kürsü',
      'aw.4.title': 'ECPP — Gömülü Hazırlık Yarışması',
      'aw.4.desc': 'STM32 timer input-capture, seri protokol çıkarımı ve kesme tabanlı algoritmalarla 3.’lük derecesi elde edildi.',
      'aw.5.rank': 'YTB Devlet Bursu',
      'aw.5.meta': '2025 – GÜNÜMÜZ · YURTDIŞI TÜRKLER BAŞKANLIĞI (YTB)',
      'aw.5.title': 'Türkiye Bursları ve 10. Antalya Kampı',
      'aw.5.desc': 'Tam kapsamlı Türkiye Cumhuriyeti YL bursu (Büyükelçi Ahmet Misbah Demircan tarafından taltif edildi); 59 ülkeden 180 delege arasına seçildi.',
      'aw.6.rank': '4.’lük · SWAFYTHON',
      'aw.6.title': 'SWAFYTHON & Yüksek Baskı Altında Teslimat',
      'aw.6.desc': 'AB destekli SWAFYTHON Hackathon’da (ANPR) sıkı 24 saatlik teslim süresi içinde çalışan prototipler geliştirerek 4. oldu.',

      'ex.1.t': 'TUNSA Uzay Yaz Okulu',
      'ex.1.s': 'CubeSat ADCS · Uzay Haberleşmesi & Güç',
      'ex.2.t': 'Endüstriyel PLC ve Güç Sistemleri',
      'ex.2.s': 'Schneider Electric · VFD · P3EI Sınav Onaylı',
      'ex.3.t': '37. COMAR 21.1 km Yarı Maratonu',
      'ex.3.s': 'Tezgah ötesinde dayanıklılık ve disiplin',

      'ct.eyebrow': '06 / Doğrudan İletişim',
      'ct.title': 'Görev Kritik Gömülü Yazılım ve Otonomiye Hazırım.',
      'ct.pdf': '4 Sayfa A4 PDF İndir ↓',
      'ct.copy': 'E-postayı Kopyala',
      'ct.term': 'Terminali Aç ⌘K',
      'ct.email': 'E-POSTA',
      'ct.phone': 'TELEFON (TR)'
    },
    html: {
      'hero.h1': 'Gömülü Robotik ve<br><span class="gradient-text">Gerçek Zamanlı Otonomi.</span>',
      'hero.desc': '<strong>STM32, NXP MCX, NVIDIA Jetson, Zephyr, FreeRTOS, ThreadX ve ROS 2 / micro-ROS</strong> üzerinde deterministik <strong>bare-metal &amp; RTOS gömülü yazılımlar</strong> geliştiriyor ve bunları <strong>fotogerçekçi Sim-to-Real algılama</strong> mimarileriyle birleştiriyorum. Ondokuz Mayıs Üniversitesi’nde <strong>Türkiye Bursları (YTB)</strong> yüksek lisans bursiyeri ve <strong>TEKNOFEST Takım OMÜ SUNGUR’un Takım Lideriyim</strong>.',
      'at.ieeeText': '<strong>AeroTrack: İHA Sürü Takibi için Aktif Algılama ve Kapalı Döngü Kontrol</strong> — ENSI Araştırma Yüksek Lisans Tezi (Eyl 2026 Savunuldu)',
      'tf.desc': 'Ondokuz Mayıs Üniversitesi’ndeki YTB burslu Bilgisayar Mühendisliği yüksek lisansımın yanında, <strong>TEKNOFEST</strong> hazırlıklarında <strong>Takım OMÜ SUNGUR’a liderlik ediyorum</strong> — OMÜ’nün prototipleme atölyesinde (<em>Enerji İstasyonu / Lazer &amp; 3B Üretim</em>) donanım mimarisi ve gerçek zamanlı entegrasyonu yönetiyorum.',
      'tf.b1': '<strong>Deterministik Gömülü Kontrol:</strong> Zephyr/FreeRTOS zamanlama, donanım döngüsünde (HIL) doğrulama ve sensör füzyonunu yarışma donanımına uyguluyoruz.',
      'tf.b2': '<strong>Tezgahtan Sahaya İş Akışı:</strong> OMÜ mühendislik tesisinde hızlı donanım devreye alma, güç enstrümantasyonu ve mekanik prototipleme.',
      'tf.b3': '<strong>Hızlı Takım Entegrasyonu:</strong> Akıcı <strong>Türkçe (C1)</strong>, İngilizce (C1), Fransızca (C2) ve Arapça — Türk savunma ve robotik AR-GE ekiplerine anında katkı sunmaya hazır.',
      'sys.1.desc': '<strong>NXP Semiconductors</strong> mühendisiyle birlikte FRDM-MCXA153/156/266/344/346/366 işlemcilerindeki Gelişmiş Kuadratür Kod Çözücü (eQDC) birimi için MCUXpresso HAL + INPUTMUX’ı standart Zephyr Sensör API’sine bağlayan sürücü sarmalayıcısını geliştirdim. Fiziksel FRDM-MCXA156 üzerinde doğrulandı.',
      'sys.2.desc': '<strong>STM32F4 FreeRTOS</strong> micro-ROS ağ geçidi, 8-bayt <code>joints_t</code> hız paketlerini UART DMA üzerinden LPUART ISR + %50 PWM ile 4:1/3:1 redüksiyonlu step motor süren <strong>NXP FRDM Zephyr</strong> düğümüne aktarır.',
      'sys.3.desc': '<strong>ROS 2 Humble</strong>, <strong>Azure RTOS ThreadX</strong> çok iş parçacıklı X/Y kontrol görevleri, <strong>micro-ROS</strong> geometri mesajları, STM32 Timer PWM servo sürme ve SWV Data Trace üzerinden canlı PID ayarını birleştiren gerçek zamanlı takip kulesi.',
      'sys.4.desc': 'Donanım alıcı-vericileri, ağ geçidi <code>StdId</code> kabul filtrelemesi, ADC örnekleme ve EXTI kesme tetikleyicileri ile 3× STM32F407 kartı arasında çok düğümlü CAN Bus topolojisi.',
      'sys.8.desc': '<strong>ESP32</strong> C++ gömülü yazılımı, röle modülleri, PIR hareket sensörleri, Microsoft Azure Speech, OpenAI LLM niyet ayrıştırma ve Firestore bulut senkronizasyonunu birleştiren uçtan uca sesli akıllı ev platformu.',
      'exp.1.b1': '<strong>STM32</strong> ve <strong>Raspberry Pi</strong> üzerinde çalışan dinamik <strong>dört ayaklı robot</strong> için gömülü kontrol yazılımı geliştirdim.',
      'exp.1.b2': 'Dinamik hareket kabiliyeti için düşük gecikmeli <strong>micro-ROS</strong> haberleşmesini sağlamak üzere <strong>DDS ve SPI darboğazlarını</strong> çözdüm.',
      'exp.1.b3': 'Günlük stand-up’lar ve haftalık Agile/Scrum sprint’leri ile hedeflenen teslimatları tamamladım.',
      'exp.2.b1': 'Sualtı otonom robot kontrolü için <strong>STM32U5</strong> mikrodenetleyicisi üzerinde <strong>Azure RTOS ThreadX</strong> gerçek zamanlı işletim sistemini devreye aldım.',
      'exp.2.b2': '<strong>NVIDIA Jetson</strong> üzerinde <strong>ROS 2</strong> kurulumunu yapıp sensör işleme ve otonom navigasyon için gerçek zamanlı <strong>micro-ROS</strong> haberleşme mimarisini kurdum.',
      'exp.2.b3': 'Atlassian Jira ve Git üzerinden sprint görevlerini ve kod teslimatlarını yönettim.',
      'exp.3.b1': 'Otomatik Spirulina yetiştirme sistemi için <strong>STM32H7B3I-DK</strong> platformunda C/C++ ile gerçek zamanlı <strong>FreeRTOS</strong> gömülü yazılımı geliştirdim.',
      'exp.3.b2': '<strong>TouchGFX</strong> ile dokunmatik ekran arayüzünü tasarladım ve uzaktan telemetri için <strong>ESP8266 Wi-Fi</strong> AT-komut sürücülerini entegre ettim.',
      'edu.1.b1': 'Akademik başarı bursu kapsamında tam kapsamlı <strong>Türkiye Bursları (YTB)</strong> devlet bursiyeri.',
      'edu.1.b2': 'Aktif gömülü otonomi araştırmacısı ve <strong>TEKNOFEST Takım OMÜ SUNGUR Takım Lideri</strong>.',
      'edu.2.b1': 'Tez: <em>AeroTrack: İHA Sürü Takibi için Aktif Algılama ve Kapalı Döngü Kontrol</em> (Prof. Chadlia Jerad).',
      'edu.2.b2': 'İlgili makale <strong>IEEE Sensors Journal</strong> dergisine gönderildi (hakem incelemesinde).',
      'lead.1.desc': '<em>Sentetik Veri ile Bilgisayarlı Görü Modellerini Eğitme</em> konulu eğitmen liderliğinde atölyeler vermek üzere resmi NVIDIA sertifikasına sahibim.',
      'lead.2.desc': '<em>ML Math Club</em> optimizasyon serisini başlattım ve yıllık teknik atölyeleri yönettim.',
      'lead.4.desc': 'ENSI’de canlı kod uygulamalarıyla <em>PyTorch ile Uygulamalı Yapay Sinir Ağları</em> eğitimini verdim.',
      'lead.5.desc': 'Kampüsler arası ML atölyelerini (ENIT × FST) yönettim ve <em>ML Night</em> hackathonunu düzenledim.',
      'aw.1.desc': '<em>The Callback</em> takımına liderlik ederek canlı donanım değerlendirmesi altında süreli STM32F407 bare-metal, UART, SPI ve I2C yazılım görevlerinde 1.’lik kazandırdım.',
      'ct.desc': 'Samsun, Türkiye merkezliyim — akıcı <strong>Türkçe (C1), İngilizce (C1), Fransızca (C2) ve Arapça</strong> biliyorum. Gömülü yazılım, aviyonik yazılımı, HIL simülasyonu ve uç yapay zeka robotik mühendisliği rollerine hazırım.',
      'foot.left': '<strong style="color:var(--text)">AYOUB BNINA</strong> · Gömülü Robotik · RTOS Yazılımı · Gerçek Zamanlı Otonomi',
      'foot.right': 'İnteraktif Mühendis Terminali için <kbd style="padding:2px 6px;border-radius:4px;background:rgba(255,255,255,.08);color:var(--accent)">⌘K</kbd> / <kbd style="padding:2px 6px;border-radius:4px;background:rgba(255,255,255,.08);color:var(--accent)">Ctrl+K</kbd> tuşlarına basın · 2026'
    },
    placeholders: {
      cmdInput: 'Komut yazın (help, whoami, aerotrack, zephyr, teknofest, awards, lang, pdf, contact)...'
    },
    titles: {
      openCmdBtn: 'İnteraktif Mühendis Terminalini Aç'
    },
    typewriter: [
      'Zephyr RTOS Upstream Silikon Sürücü Katkıcısı (NXP MCXA eQDC)',
      'AeroTrack C-UAS HIL Mimarı · 130.7 FPS / 2.9 ms BCET',
      'Takım Lideri · TEKNOFEST Takım OMÜ SUNGUR',
      'IEEE Sensors Journal Makalesi · Hakem İncelemesinde',
      'STM32 · NXP MCX · FreeRTOS · ThreadX · ROS 2 / micro-ROS'
    ],
    radar: {
      modeEarlyBtn: 'P3-Çıkış',
      modeFullBtn: 'Tam-FPN',
      gateEarly: 'KAPI: P3 ERKEN ÇIKIŞ',
      gateFull: 'KAPI: TAM P3/P4/P5',
      flopsEarly: '13.46 GFLOPs (−%52)',
      flopsFull: '28.24 GFLOPs (%100)',
      fpsEarly: '130.7 FPS',
      fpsFull: '117.9 FPS',
      latEarly: 'EN İYİ 2.9 ms',
      latFull: 'ORT 8.5 ms',
      lockPrefix: 'KİLİT',
      cursorIdle: 'HEDEF KİLİDİ İÇİN GEZİN',
      cursorAuto: 'OTO NWD KİLİDİ',
      cursorTracking: 'TAKİPTE'
    },
    kpis: {
      podiumSuffix: '× Derece'
    },
    hil: [
      {
        title: 'Düğüm 01 · NVIDIA Isaac Sim + ROS 2 Dijital İkiz',
        desc: 'Fizik tabanlı pan-tilt eyleyicili ve 20 kamikaze İHA içeren fotogerçekçi Counter-UAS simülasyonu. Sentetik telemetriyi AeroTrack’e aktarır, EMA filtreleme (α = 0.60) ve asimetrik PID görsel servo kontrolü yürütür.',
        tags: ['NVIDIA Isaac Sim', 'ROS 2', 'EMA α=0.60', 'Asimetrik PID', '%85.1 IDF1'],
        code: `TOPIC: /anti_uav/joint_command\nTYPE : sensor_msgs/msg/JointState\nCTRL : Pan=Velocity | Tilt=Position\nLOOP : 8.35 ms E2E (119.8 FPS)`,
        url: 'https://github.com/bnina-ayoub/Autonomous-CUAS-HIL',
        label: 'Autonomous-CUAS-HIL ↗'
      },
      {
        title: 'Düğüm 02 · AeroTrack Çift Motorlu TensorRT Algılama',
        desc: 'P3/stride8 Dinamik Uzamsal Kapılı YOLOX CSP-ECA + ByteTrack tabanlı İHA sürü takipçisi. Net/kolay karelerde derin P4/P5 katmanlarını atlar (28.24 → 13.46 GFLOPs); NWD ise sürü kesişimlerinde kimlik kararlılığını korur.',
        tags: ['TensorRT FP16', 'P3 Erken Çıkış', 'NWD İlişkilendirme', '130.7 FPS', '−%23.4 Jetson Enerji'],
        code: `EXIT_GATE  : P3/stride8 (α-IoU Head)\nFULL_PATH  : 28.24 GFLOPs (8.5 ms)\nEARLY_EXIT : 13.46 GFLOPs (2.9 ms)\nPAPER      : IEEE Sensors (Hakem Sürecinde)`,
        url: 'https://github.com/bnina-ayoub/AeroTrack',
        label: 'AeroTrack Reposu ↗'
      },
      {
        title: 'Düğüm 03 · STM32F4 FreeRTOS micro-ROS Ağ Geçidi',
        desc: 'FreeRTOS üzerinde stm32_subscriber_node çalıştıran deterministik haberleşme köprüsü. Gerçek zamanlı kontrolü bloklamadan 8-bayt hız yapılarını UART DMA (huart1) ile aktarmak için OS thread flag mekanizmasını kullanır.',
        tags: ['STM32F4', 'FreeRTOS', 'micro-ROS İstemci', 'UART DMA', 'OS Thread Flags'],
        code: `typedef struct __attribute__((packed)) {\n  float pan_velocity;   // 4 bytes\n  float tilt_velocity;  // 4 bytes\n} joints_t;             // 8-byte DMA\nHAL_UART_Transmit_DMA(&huart1, ...);`,
        url: 'https://github.com/bnina-ayoub/CUAS-Actuation-STM32',
        label: 'CUAS-Actuation-STM32 ↗'
      },
      {
        title: 'Düğüm 04 · NXP FRDM-MCXA Zephyr RTOS Eyleyici Düğümü',
        desc: 'Zephyr RTOS çalıştıran NXP FRDM silikonu üzerindeki fiziksel motor kontrol düğümü. flexcomm0_lpuart0 ISR üzerinden 8-bayt joints_t paketlerini alır, 4:1 pan ve 3:1 tilt step motorlarını %50 duty PWM ile sürer ve upstream NXP eQDC sürücüsüyle konum geri beslemesini kapatır.',
        tags: ['Zephyr RTOS', 'NXP FRDM-MCXA', 'LPUART ISR', '4:1 & 3:1 Dişli', 'Upstream eQDC'],
        code: `f_step = |v| * 254.7 * GEAR_RATIO\nT_pwm  = 1.5 * (1e9 / f_step) ns\nDUTY   = T_pwm / 2  (50% STEP edge)\nUPSTRM : zephyr PR #111927 MERGED`,
        url: 'https://github.com/bnina-ayoub/CUAS-Gateway-Zephyr',
        label: 'CUAS-Gateway-Zephyr ↗'
      }
    ],
    bench: {
      headers: ['Mimari', 'Mesafe', 'Min', 'Ort', 'FPS', 'Enerji'],
      workstation: {
        rows: [
          ['Taban (Baseline)', 'IoU', '6.7 ms', '8.5 ms', '117.2', '1983.9 J', false],
          ['Taban (Baseline)', 'NWD', '6.4 ms', '8.5 ms', '117.9', '1983.9 J', false],
          ['Erken Çıkış', 'IoU', '2.9 ms', '7.7 ms', '130.7', '1807.1 J', false],
          ['AeroTrack', 'NWD', '2.9 ms', '7.7 ms', '130.7', '1821.6 J', true]
        ],
        bars: [
          ['Hesaplama Azalımı (28.24 → 13.46 GFLOPs)', '−%52.3 FLOPs', 88],
          ['En İyi Durum Gecikmesi (6.7 → 2.9 ms)', '2.31× Daha Hızlı', 94],
          ['İşlem Hızı Artışı (117.2 → 130.7 FPS)', '+%11.5 FPS', 76]
        ]
      },
      jetson: {
        rows: [
          ['Taban (Baseline)', 'IoU', '178.1 ms', '187.9 ms', '5.3', '8924.9 J', false],
          ['Taban (Baseline)', 'NWD', '188.5 ms', '199.1 ms', '5.0', '9641.3 J', false],
          ['Erken Çıkış', 'IoU', '68.6 ms', '157.1 ms', '6.4', '7754.4 J', false],
          ['AeroTrack', 'NWD', '65.8 ms', '152.6 ms', '6.6', '7389.6 J', true]
        ],
        bars: [
          ['Uç En İyi Gecikme (188.5 → 65.8 ms)', '2.86× Daha Hızlı', 96],
          ['Toplam Uç Enerji Tasarrufu (9641 → 7389 J)', '−%23.4 Enerji', 84],
          ['Uç İşlem Hızı Artışı (5.0 → 6.6 FPS)', '+%32.0 FPS', 89]
        ]
      }
    },
    tfGallery: [
      {
        img: 'assets/images/teknofest-akinci.jpg',
        label: 'Takım OMÜ SUNGUR · Bayraktar AKINCI Anıtı',
        title: 'TEKNOFEST Takım OMÜ SUNGUR — Bayraktar AKINCI',
        caption: 'TEKNOFEST için otonom sistemlerimizi hazırlarken Baykar Bayraktar AKINCI TİHA anıtı altında Takım OMÜ SUNGUR ile birlikte.',
        cardTitle: 'Takım OMÜ SUNGUR',
        cardSub: 'Bayraktar AKINCI'
      },
      {
        img: 'assets/images/teknofest-workshop.jpg',
        label: 'OMÜ Atölyesi · Enerji İstasyonu & 3B Üretim',
        title: 'OMÜ Mühendislik Atölyesi — Enerji İstasyonu',
        caption: 'TEKNOFEST prototipleme çalışmaları için elektronik tezgahı, güç enstrümantasyonu ve lazer/3B üretim laboratuvarımız.',
        cardTitle: 'Mühendislik Atölyesi',
        cardSub: 'Enerji İstasyonu'
      }
    ],
    lightbox: {
      'aerotrack-demo': {
        title: 'AeroTrack Counter-UAS Donanım Döngüsünde (HIL) Canlı Demo',
        caption: 'NVIDIA Isaac Sim’de 20 İHA sürü takibi (sol üst), fotogerçekçi pan-tilt dijital ikizi (orta) ve gerçek zamanlı senkronize çalışan fiziksel STM32 + NXP FRDM kulesi (sağ alt).'
      },
      'aerotrack-arch': {
        title: 'AeroTrack P3 Dinamik Erken Çıkış Mimarisi',
        caption: 'YOLOX CSP-ECA omurgası, P3/stride8 erken çıkış başlığı ve net karelerde işlem yükünü 28.24’ten 13.46 GFLOPs’a düşüren yönlendirme kapısı.'
      },
      'aerotrack-rig': {
        title: 'Fiziksel C-UAS Kulesi ve ENSI Araştırma Yüksek Lisans Tezi',
        caption: '3B yazıcıdan üretilen fiziksel pan-tilt kulesi, STM32 + NXP FRDM kartları ve savunulan ENSI Araştırma YL Tezi.'
      },
      'eqdc-demo': {
        title: 'Upstream Zephyr RTOS — NXP MCXA eQDC Donanım Demosu',
        caption: 'Ortak geliştirdiğimiz Zephyr Sensör API eQDC sürücüsü üzerinden saniyede 12.500+ RPM ve mutlak enkoder pozisyonu aktaran fiziksel FRDM-MCXA156.'
      },
      'cuas-rig': {
        title: 'C-UAS Çift-MCU Eyleyici Yığını',
        caption: 'STM32F4 FreeRTOS micro-ROS istemcisi, 8-bayt hız yapılarını UART DMA üzerinden NXP FRDM Zephyr RTOS step kontrol düğümüne aktarır.'
      },
      'pantilt-demo': {
        title: 'ROS 2 Humble + ThreadX RTOS Pan-Tilt Uçak Takip Sistemi',
        caption: 'Savaş uçağı hedefi üzerinde YOLO görsel kilit, STM32 üzerinde Azure ThreadX X/Y iş parçacıkları, canlı SWV Data Trace hata grafikleri ve dış mekan kule takibi.'
      },
      'canbus-demo': {
        title: '3 Düğümlü STM32F407 CAN Bus Ağ Geçidi Ağı',
        caption: 'StdId donanım filtreleme, ADC potansiyometre, EXTI kesmeleri ve Live Expressions ile çift bükümlü CAN alıcı-vericileri üzerinden bağlanan 3 adet Open407V-D STM32F407 kartı.'
      },
      'jarvis-demo': {
        title: 'JARVIS — ESP32 Sesli Komut Akıllı Ev Sistemi',
        caption: 'ESP32 C++, Azure Speech STT/TTS, OpenAI LLM ve Firestore entegrasyonu ile sesli kontrol edilen röleler, hareket sensörleri ve otomatik panjur sistemi.'
      },
      'marecustos': {
        title: 'SEABOT SARL (MareCustos) — STM32U5 Üzerinde micro-ROS',
        caption: 'NVIDIA Jetson üzerindeki ROS 2 ile STM32U5 üzerindeki micro-ROS’u birleştiren sualtı robotik stajı mühendislik laboratuvarı.'
      },
      'plc-lab': {
        title: 'Endüstriyel PLC & Elektrik Laboratuvarı (P3EI / Schneider Electric)',
        caption: 'Uygulamalı endüstriyel otomasyon, VFD motor verimliliği ve Schneider Electric PLC laboratuvar sertifikasyonu.'
      },
      'omu': {
        title: 'Ondokuz Mayıs Üniversitesi — Samsun, Türkiye',
        caption: 'Türkiye’de YTB burslu Bilgisayar Mühendisliği Yüksek Lisans başlangıcı.'
      },
      'ensi': {
        title: 'ENSI Araştırma Yüksek Lisans Savunması — Eyl 2026',
        caption: 'Danışman Prof. Chadlia Jerad ve jüri önünde AeroTrack tez savunması.'
      },
      'fst': {
        title: 'Lisans Mezuniyeti — FST Tunis El Manar Üniversitesi',
        caption: 'Bilgisayar Mühendisliği (IoT ve Gömülü Sistemler) mezuniyeti.'
      },
      'nrw6': {
        title: '1.’lik — NRW 6.0 Gömülü Rekabetçi Programlama Yarışması',
        caption: 'The Callback takımı STM32 UART/SPI/I2C canlı donanım görevlerinde 1.’lik (1500 DT) kazanırken (IEEE RAS INSAT × STMicroelectronics × ACTIA, Haz 2024).'
      },
      'nrw7': {
        title: '2.’lik — NRW 7.0 ECPC 2.0 İkinciliği',
        caption: 'The Callback takımı için üst üste ikinci ulusal kürsü (1.000 DT) — 1.’nin yalnızca 1 puan gerisinde (2025).'
      },
      'twise': {
        title: 'Üçlü Şampiyon (3/5 Hat-Trick) — TWISE Night Challenge',
        caption: 'MasterMinds takımı Horizon Europe TWISE Night kupasıyla — 5 endüstri görevinden 3’ünü kazanan TEK takım.'
      },
      'ecpp': {
        title: '3.’lük — ECPP Gömülü Hazırlık Yarışması',
        caption: 'IEEE INSAT RAS ve CSF tarafından düzenlenen ECPP yarışmasında The Callback takımı 3.’lük derecesi.'
      },
      'ytb': {
        title: 'Türkiye Bursları (YTB) Bursiyeri & 10. Antalya Kampı',
        caption: '59 ülkeden 180 bursiyer arasında Tunus’u temsilen 10. YTB Antalya Gençlik Kampı’nda YTB Başkanı A. Hadi Turus ile.'
      },
      'swafython': {
        title: 'Hızlı Prototipleme ve SWAFYTHON 4.’lüğü',
        caption: 'EU4Youth SWAFYTHON Hackathon (ANPR) 4.’lüğü ve gece boyu prototipleme çalışması.'
      },
      'tunsa': {
        title: 'TUNSA Uzay Yaz Okulu 2025',
        caption: 'CubeSat Yapısal Mühendisliği, Uzay Haberleşmesi, Uydu ADCS ve Uzay Güç Sistemleri eğitimi.'
      },
      'p3ei': {
        title: 'P3EI Endüstriyel Elektrik & PLC Sertifikası',
        caption: 'Schneider Electric PLC, VFD’ler ve endüstriyel enerji sistemleri yazılı ve sözlü sınavları başarıyla geçildi.'
      },
      'marathon': {
        title: '37. COMAR 21.1 km Yarı Maratonu',
        caption: '21.1 km COMAR Yarı Maratonu tamamlandı — laboratuvar ötesinde dayanıklılık ve disiplin.'
      }
    },
    terminal: {
      welcome: [
        '<span class="cmd-ok">AYOUB BNINA // GÖMÜLÜ ROBOTİK İNTERAKTİF KABUĞU v2.0</span>',
        'Komutları görmek için <span class="cmd-prompt">help</span> yazın veya aşağıdaki hızlı butonlara tıklayın.'
      ],
      unknown: cmd => `<span class="cmd-warn">Bilinmeyen komut "${cmd}". Mevcut komutlar için "help" yazın.</span>`,
      langHint: '<span class="cmd-ok">✓ Arayüz dili Türkçe (TR) olarak değiştirildi.</span>',
      help: [
        '<span class="cmd-ok">Kullanılabilir komutlar:</span>',
        '  whoami     — Mühendis özeti, konum ve diller',
        '  aerotrack  — Amiral gemisi C-UAS HIL mimarisi &amp; IEEE Sensors makalesi',
        '  zephyr     — Upstream Zephyr RTOS NXP MCXA eQDC katkısı',
        '  teknofest  — Aktif TEKNOFEST Takım OMÜ SUNGUR görevi',
        '  awards     — Ulusal IEEE gömülü &amp; AB hackathon dereceleri',
        '  stack      — Donanımdan Yapay Zekaya yetkinlik katmanları',
        '  contact    — Doğrudan e-posta, telefon, GitHub &amp; LinkedIn',
        '  lang [tr|en] — Arayüz dilini değiştir',
        '  pdf        — 4 sayfalık A4 mühendislik portfolyosu PDF’ini aç/indir',
        '  clear      — Terminal çıktısını temizle'
      ],
      whoami: [
        '<span class="cmd-ok">AYOUB BNINA</span> // Gömülü Robotik &amp; Gerçek Zamanlı Otonomi Mühendisi',
        'Konum     : Samsun, Türkiye (OMÜ Bilgisayar Müh. YL · YTB Bursiyeri)',
        'Araştırma : ENSI Araştırma YL Savunuldu (Eyl 2026) · IEEE Sensors (İncelemede)',
        'Diller    : Arapça (Anadil) · Fransızca (C2) · İngilizce (C1) · Türkçe (C1)'
      ],
      aerotrack: [
        '<span class="cmd-ok">AEROTRACK C-UAS HIL YIĞINI</span> [4-Düğüm Kapalı Döngü Görsel Servo]',
        'Hız       : 130.7 FPS (2.9 ms min) · −%52.3 FLOPs (28.24 → 13.46 GFLOPs)',
        'Jetson    : −%23.4 Enerji (9641 J → 7389 J) · 8.35 ms HIL · %85.1 IDF1',
        'Donanım   : Isaac Sim + TensorRT → STM32F4 FreeRTOS DMA → NXP MCXA Zephyr'
      ],
      zephyr: [
        '<span class="cmd-ok">THE ZEPHYR PROJECT — UPSTREAM KATKICI</span>',
        'Sürücü    : NXP MCXA Gelişmiş Kuadratür Kod Çözücü (eQDC) Sensör API Sarmalayıcı',
        'İşbirliği : NXP Semiconductors mühendisiyle ortak geliştirme (MCUXpresso HAL + INPUTMUX)',
        'PR’lar    : zephyrproject-rtos/zephyr #111927 (ONAYLI) &amp; #111977 (FRDM-MCXA156)'
      ],
      teknofest: [
        '<span class="cmd-warn">AKTİF GÖREV: TAKIM LİDERİ · TEKNOFEST TAKIM OMÜ SUNGUR</span>',
        'Konum     : Ondokuz Mayıs Üniversitesi (Enerji İstasyonu &amp; 3B Üretim Lab)',
        'Odak      : Uçuş sınıfı RTOS gömülü yazılımı, HIL doğrulama ve yerleşik algılama liderliği'
      ],
      awards: [
        '<span class="cmd-ok">KÜRSÜ GEÇMİŞİ:</span>',
        '  1.’lik    — NRW 6.0 ECPC (STM32 UART/SPI/I2C · STMicroelectronics / ACTIA)',
        '  2.’lik    — NRW 7.0 ECPC 2.0 (1.’nin 1 puan gerisinde · IEEE RAS INSAT)',
        '  Hat-Trick — TWISE Night Challenge (5 görevden 3’ü kazanıldı · Horizon Europe)',
        '  3.’lük    — ECPP Gömülü Yarışması · 4.’lük — SWAFYTHON (EU4Youth)'
      ],
      stack: [
        'K1 Silikon : STM32 (F4/H7/U5), NXP MCXA, ARM Cortex-M, ESP32, Bare-Metal C/C++',
        'K2 RTOS/Bus: Zephyr RTOS, FreeRTOS, ThreadX, ROS 2/micro-ROS, CAN, UART/SPI/I2C, PLC',
        'K3 Uç YZ   : NVIDIA Isaac Sim, TensorRT FP16, Jetson, PyTorch, YOLOX, NWD, MuJoCo'
      ],
      contact: [
        'E-posta  : bninayoub.pro@gmail.com',
        'Telefon  : +90 501 631 10 31',
        'GitHub   : https://github.com/bnina-ayoub',
        'LinkedIn : https://www.linkedin.com/in/ayoub-bnina'
      ],
      pdf: '<span class="cmd-ok">✓ Ayoub_Bnina_Engineering_Portfolio.pdf açılıyor...</span>'
    },
    toast: {
      copied: '✓ Kopyalandı: bninayoub.pro@gmail.com',
      langSwitched: '✓ Arayüz dili Türkçe olarak ayarlandı'
    }
  }
};
