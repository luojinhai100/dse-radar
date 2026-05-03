const GRADES = ["5**", "5*", "5", "4", "3", "2", "1", "U"];
const CSD_GRADES = ["Attained", "Not Attained"];
const ELECTIVE_SUBJECTS = [
  "Physics",
  "Chemistry",
  "Biology",
  "Economics",
  "BAFS",
  "ICT",
  "Geography",
  "History",
  "Chinese History",
  "Literature",
  "Visual Arts",
];

const gradePoints = {
  "5**": 7,
  "5*": 6,
  "5": 5,
  "4": 4,
  "3": 3,
  "2": 2,
  "1": 1,
  U: 0,
};

const CURRICULUM_LINKS = {
  "hku-js6456": "https://www.med.hku.hk/en/Teaching-and-Learning/Undergraduate-Studies/MBBS",
  "hku-js6810": "https://www.law.hku.hk/llb/",
  "hku-js6951": "https://engg.hku.hk/Academics/Undergraduate/Programmes",
  "hku-js6729": "https://www.scifac.hku.hk/prospective/ug/programmes",
  "cuhk-js4501": "https://www.med.cuhk.edu.hk/study/prospective-students/undergraduate-study/programme-and-admission/mbchb-and-gps",
  "cuhk-js4416": "https://www.cse.cuhk.edu.hk/admissions/undergraduate/",
  "cuhk-js4202": "https://ug.bschool.cuhk.edu.hk/programmes/integrated-bba/",
  "cuhk-js4801": "https://www.socsc.cuhk.edu.hk/undergraduate/",
  "hkust-js5200": "https://seng.hkust.edu.hk/academics/undergraduate",
  "hkust-js5312": "https://cse.hkust.edu.hk/ug/",
  "hkust-js5813": "https://bm.ust.hk/programs/undergraduate-programs",
  "hkust-js5102": "https://science.hkust.edu.hk/academics/undergraduate",
  "cityu-js1071": "https://www.cs.cityu.edu.hk/programmes/undergraduate-programmes",
  "cityu-js1022": "https://www.ds.cityu.edu.hk/programmes/undergraduate-programmes",
  "cityu-js1005": "https://www.cb.cityu.edu.hk/programmes/undergraduate",
  "cityu-js1102": "https://www.scm.cityu.edu.hk/programmes/undergraduate",
  "polyu-js3636": "https://www.polyu.edu.hk/rs/study/undergraduate-programmes/",
  "polyu-js3868": "https://www.polyu.edu.hk/sn/study/undergraduate-programmes/",
  "polyu-js3180": "https://www.polyu.edu.hk/feng/study/undergraduate-programmes/",
  "polyu-js3060": "https://www.polyu.edu.hk/af/study/undergraduate-programmes/",
};

const PROGRAMME_NAMES_ZH = {
  "hku-js6456": "內外全科醫學士",
  "hku-js6810": "法學士",
  "hku-js6951": "工學學士",
  "hku-js6729": "理學士",
  "cuhk-js4501": "醫學課程",
  "cuhk-js4416": "計算機科學",
  "cuhk-js4202": "工商管理學士綜合課程",
  "cuhk-js4801": "社會科學",
  "hkust-js5200": "工程學",
  "hkust-js5312": "計算機科學與工程",
  "hkust-js5813": "工商管理",
  "hkust-js5102": "理學 A 組",
  "cityu-js1071": "計算機科學",
  "cityu-js1022": "數據科學",
  "cityu-js1005": "商業經濟學",
  "cityu-js1102": "創意媒體",
  "polyu-js3636": "物理治療",
  "polyu-js3868": "護理學",
  "polyu-js3180": "工程學",
  "polyu-js3060": "會計學",
};

const PROGRAMME_INTROS_ZH = {
  "hku-js6456": "医学课程训练学生掌握临床医学、基础科学、沟通与诊断能力，适合科学基础强、愿意长期投入专业训练的学生。",
  "hku-js6810": "法学士聚焦法律制度、案例分析、法律写作和论证能力，适合英文强、阅读量大、逻辑表达能力突出的学生。",
  "hku-js6951": "工程课程涵盖数学、物理、设计、编程和工程实践，适合数学及科学科目强、喜欢解决实际问题的学生。",
  "hku-js6729": "理学课程覆盖生命科学、化学、物理、数学、地球科学等方向，适合科学科目基础稳、仍想保留专业探索空间的学生。",
  "cuhk-js4501": "医学课程强调临床训练、医学科学和病人照护，适合 Chemistry / Biology / English 强并有清晰医疗志向的学生。",
  "cuhk-js4416": "计算机科学重视编程、算法、系统、人工智能和软件开发，适合数学强、喜欢抽象思考和动手做项目的学生。",
  "cuhk-js4202": "综合工商管理覆盖管理、市场、金融、会计、商业分析等方向，适合 English、Maths、Econ 或 BAFS 表现较好的学生。",
  "cuhk-js4801": "社会科学关注社会、经济、政治、地理与公共议题，适合语言表达、数据理解和人文社科兴趣较强的学生。",
  "hkust-js5200": "工程课程重视数学、科学、计算和跨学科设计，适合 Maths / Physics / M1/M2 有优势的学生。",
  "hkust-js5312": "计算机科学与工程结合算法、硬件系统、软件工程和 AI，适合数学强、对科技产品和系统构建有兴趣的学生。",
  "hkust-js5813": "工商管理课程覆盖商业核心、金融、市场、营运和管理，适合英文、数学、经济或商业科目较强的学生。",
  "hkust-js5102": "Science Group A 偏数学和物理科学方向，适合 Maths、Physics、Chemistry 等科学科目表现突出的学生。",
  "cityu-js1071": "计算机科学课程训练编程、数据库、网络、AI 和软件项目能力，适合 Maths、ICT 或 Physics 较好的学生。",
  "cityu-js1022": "数据科学强调统计、编程、机器学习和数据应用，适合 Maths 强、喜欢用数据解决问题的学生。",
  "cityu-js1005": "商业经济学结合经济理论、数据分析和商业应用，适合 Economics、Maths、English 表现较好的学生。",
  "cityu-js1102": "创意媒体结合艺术、设计、科技和互动媒体，适合有视觉表达、创作项目或媒体科技兴趣的学生。",
  "polyu-js3636": "物理治疗训练人体科学、复康治疗、临床评估与病人照护，适合 Biology / Chemistry / English 基础好的学生。",
  "polyu-js3868": "护理学课程涵盖健康科学、临床照护、沟通和实习训练，适合有医疗照护兴趣且愿意面对临床工作的学生。",
  "polyu-js3180": "工程课程强调应用技术、设计和行业实践，适合数学、物理或 M1/M2 表现稳定的学生。",
  "polyu-js3060": "会计学训练财务报告、审计、税务、商业法规和数据分析，适合 BAFS、Maths、English 较强的学生。",
};

const programmes = [
  programme("hku-js6456", "HKU", "JS6456", "Bachelor of Medicine and Bachelor of Surgery", "Medicine", 44, 46, 48, req(4, 4, 3, 2, [{ subject: "Chemistry", min: 3 }]), weighted([
    sub("English", 1.5),
    sub("Chinese", 1),
    sub("Maths", 1),
    sub("Chemistry", 1.5),
    best("BestElective", 1.5),
    best("SecondBestElective", 1),
  ])),
  programme("hku-js6810", "HKU", "JS6810", "Bachelor of Laws", "Law", 36, 39, 42, req(4, 5, 3, 2), weighted([
    sub("English", 2),
    sub("Chinese", 1.5),
    sub("Maths", 1),
    best("BestElective", 1),
    best("SecondBestElective", 1),
  ])),
  programme("hku-js6951", "HKU", "JS6951", "Bachelor of Engineering", "Engineering", 32, 35, 38, req(3, 3, 3, 2), weighted([
    sub("English", 1),
    sub("Chinese", 1),
    sub("Maths", 1.5),
    best("BestScience", 1.5),
    best("BestElective", 1),
  ])),
  programme("hku-js6729", "HKU", "JS6729", "Bachelor of Science", "Science", 30, 33, 36, req(3, 3, 2, 2), weightedBest(5, {
    Maths: 1.2,
    Physics: 1.3,
    Chemistry: 1.3,
    Biology: 1.3,
  })),

  programme("cuhk-js4501", "CUHK", "JS4501", "Medicine", "Medicine", 43, 46, 48, req(4, 4, 3, 2, [{ subject: "Chemistry", min: 3 }]), weighted([
    sub("English", 1.5),
    sub("Chinese", 1),
    sub("Maths", 1),
    sub("Chemistry", 1.5),
    best("BestElective", 1.5),
    best("SecondBestElective", 1),
  ])),
  programme("cuhk-js4416", "CUHK", "JS4416", "Computer Science", "Computer Science", 34, 37, 40, req(3, 3, 3, 2), weighted([
    sub("Maths", 2),
    sub("English", 1),
    sub("Chinese", 1),
    best("BestScience", 1.5),
    best("BestElective", 1),
  ])),
  programme("cuhk-js4202", "CUHK", "JS4202", "Integrated BBA", "Business", 31, 34, 37, req(3, 3, 2, 2), weightedBest(5, {
    English: 1.3,
    Maths: 1.2,
    Economics: 1.3,
    BAFS: 1.3,
  })),
  programme("cuhk-js4801", "CUHK", "JS4801", "Social Science", "Social Science", 28, 31, 34, req(3, 3, 2, 2), weightedBest(5, {
    English: 1.2,
    Chinese: 1.1,
    Economics: 1.2,
    Geography: 1.2,
    History: 1.2,
  })),

  programme("hkust-js5200", "HKUST", "JS5200", "Engineering", "Engineering", 33, 35, 38, req(3, 3, 3, 2), weighted([
    sub("Maths", 2),
    sub("English", 1),
    best("BestScience", 1.5),
    best("BestElective", 1),
    sub("Chinese", 1),
  ])),
  programme("hkust-js5312", "HKUST", "JS5312", "Computer Science and Engineering", "Computer Science", 35, 38, 41, req(3, 3, 3, 2), weighted([
    sub("Maths", 2),
    best("BestScience", 1.5),
    sub("English", 1.2),
    best("BestElective", 1),
    sub("Chinese", 0.8),
  ])),
  programme("hkust-js5813", "HKUST", "JS5813", "Business and Management", "Business", 30, 33, 36, req(3, 3, 2, 2), weightedBest(5, {
    English: 1.2,
    Maths: 1.2,
    Economics: 1.2,
    BAFS: 1.2,
  })),
  programme("hkust-js5102", "HKUST", "JS5102", "Science Group A", "Science", 29, 32, 35, req(3, 3, 2, 2), weightedBest(6, {
    Maths: 1.2,
    Physics: 1.3,
    Chemistry: 1.3,
    Biology: 1.3,
    M1: 1.2,
    M2: 1.2,
  })),

  programme("cityu-js1071", "CityU", "JS1071", "Computer Science", "Computer Science", 30, 33, 36, req(3, 3, 2, 2), weighted([
    sub("Maths", 1.5),
    sub("English", 1),
    best("BestElective", 1.5),
    best("SecondBestElective", 1),
    sub("Chinese", 1),
  ])),
  programme("cityu-js1022", "CityU", "JS1022", "Data Science", "Data Science", 31, 33, 36, req(3, 3, 3, 2), weighted([
    sub("Maths", 2),
    sub("English", 1),
    best("BestElective", 1.5),
    sub("Chinese", 1),
  ])),
  programme("cityu-js1005", "CityU", "JS1005", "Business Economics", "Business", 27, 30, 33, req(3, 3, 2, 2), weightedBest(5, {
    English: 1.2,
    Maths: 1.2,
    Economics: 1.5,
    BAFS: 1.2,
  })),
  programme("cityu-js1102", "CityU", "JS1102", "Creative Media", "Arts", 25, 28, 31, req(3, 3, 2, 2), formula("core_plus_best_electives", {
    electiveCount: 2,
    subjectWeights: {
      English: 1.2,
      VisualArts: 1.5,
      Literature: 1.2,
    },
  })),

  programme("polyu-js3636", "PolyU", "JS3636", "Physiotherapy", "Healthcare", 35, 37, 40, req(3, 3, 3, 2, [{ subject: "Biology", min: 3 }]), weighted([
    sub("English", 1.3),
    sub("Maths", 1),
    best("BestScience", 1.5),
    best("BestElective", 1),
    sub("Chinese", 1),
  ])),
  programme("polyu-js3868", "PolyU", "JS3868", "Nursing", "Healthcare", 28, 31, 34, req(3, 3, 2, 2), weightedBest(5, {
    English: 1.2,
    Biology: 1.5,
    Chemistry: 1.2,
  })),
  programme("polyu-js3180", "PolyU", "JS3180", "Engineering", "Engineering", 27, 30, 33, req(3, 3, 2, 2), weighted([
    sub("Maths", 1.5),
    best("BestScience", 1.3),
    sub("English", 1),
    sub("Chinese", 1),
    best("BestElective", 1),
  ])),
  programme("polyu-js3060", "PolyU", "JS3060", "Accountancy", "Business", 29, 32, 35, req(3, 3, 2, 2), weightedBest(5, {
    English: 1.2,
    Maths: 1.2,
    Economics: 1.2,
    BAFS: 1.5,
  })),
];

const statusOrder = {
  Reach: 0,
  Safe: 1,
  Backup: 2,
  "Not Recommended": 3,
};

const STORAGE_KEY = "jupas-score-radar-profile";
const RECALC_PRICE = 99;
const LANGUAGE_KEY = "jupas-score-radar-language";

const I18N = {
  en: {
    navSources: "Data Sources",
    heroEyebrow: "DSE Programme Matcher",
    heroTitle: "Enter DSE grades once. Compare programmes across Hong Kong's top universities.",
    heroSubtitle: "Calculate sample programme scores for HKU, CUHK, HKUST, CityUHK and PolyU, compare 2025 reference scores, and generate Reach / Safe / Backup ranking suggestions.",
    startInput: "Start Input",
    viewResults: "View Results",
    valueTitle: "One score profile, one cross-university decision radar.",
    valueBody: "This tool brings JUPAS scores, programme formulas, subject requirements and curriculum links into one decision dashboard, helping students see which choices are worth reaching for, which are safer, and which require caution.",
    step1Title: "Enter Predicted Grades",
    step1Body: "Fill in Chinese, English, Maths, CSD, M1/M2 and electives, or use natural input such as: Chi4 Eng5 Maths5* M2 5 Physics5 Chemistry4 Econ5*.",
    step2Title: "Read The Match",
    step2Body: "Focus on Reach / Safe / Backup / Not Recommended, band advice, subject fit and the detailed calculation link for each programme.",
    step3Title: "Verify Official Sources",
    step3Body: "Before submitting JUPAS choices, open official and curriculum links to verify latest scores, subject weights, required subjects, interviews and programme structure.",
    profileTitle: "Predicted Grade Input",
    quickInput: "Quick Input",
    quickPlaceholder: "Example: Chi4 Eng5 Maths5* M2 5 Physics5 Chemistry4 Econ5*",
    parse: "Parse",
    coreSubjects: "Core Subjects",
    extendedMath: "Extended Maths",
    paidRecalculate: "Pay HK$99 and Recalculate",
    loadSample: "Load Sample",
    saveProfile: "Save Profile",
    saved: "Saved",
    adTitle: "Hong Kong Admissions Posters",
    adNote: "Unofficial ad space for quick access to official admissions pages.",
    radarTitle: "Opportunity Radar",
    directionRadar: "Direction Radar",
    subjectRecommendations: "Subject-based Picks",
    bandAdvice: "JUPAS Band Advice",
    sensitivity: "One-grade Impact Simulator",
    resultsTitle: "Programme Match Results",
    demoNote: "This demo uses sample programme data. Before launch, verify every score, PDF, official page and scoring formula.",
    university: "University",
    faculty: "Faculty",
    status: "Status",
    sort: "Sort",
    exportCsv: "Export CSV",
    tableUniversity: "University",
    tableProgramme: "Programme",
    tableScore: "My Score",
    tableGap: "Gap",
    tableRanking: "Ranking",
    tableBand: "Band Advice",
    tableFit: "Fit",
    tableWeights: "Weights",
    tableCourse: "Intro",
    sourcesTitle: "Data Sources & Disclaimer",
    disclaimer1: "This tool is for JUPAS planning reference only and does not guarantee admission. Actual outcomes depend on band choice, interviews, subject requirements, competition and special consideration.",
    disclaimer2: "For production, maintain structured verified data for every programme: minimum requirements, formula, lower quartile, median, upper quartile and official source links.",
    paymentTitle: "Pay HK$99 to unlock this recalculation",
    paymentIncludes: "This service includes",
    paymentBody: "Recalculate programme matches, update Reach / Safe / Backup picks, refresh subject fit, band advice, sensitivity analysis and CSV export.",
    paymentDemo: "This is a demo payment flow and will not charge you. In production, connect WeChat Pay, Alipay, Stripe or another provider and verify the order server-side.",
    confirmPayment: "Simulate Paid, Start Calculation",
    paymentComplete: "Paid. Calculation Complete",
    cancel: "Cancel",
    detailCalc: "Detailed calculation",
    intro: "Programme intro",
    courseIntro: "Details",
    rankingReach: "Reach",
    rankingSafe: "Safe",
    rankingBackup: "Backup",
    rankingNotRecommended: "Not Recommended",
    bandReach: "Band A3 / Band B",
    bandSafe: "Band A1 / A2",
    bandBackup: "Band B / Band C",
    bandNotRecommended: "Not recommended early",
  },
  zh: {
    navSources: "數據說明",
    heroEyebrow: "DSE 一鍵選科匹配器",
    heroTitle: "輸入一次 DSE 預測成績，橫掃五大港校專業機會。",
    heroSubtitle: "自動計算 HKU、CUHK、HKUST、CityUHK、PolyU 示例專業分數，按 2025 參考分數判斷穩妥、可衝、保底、不建議，並生成 JUPAS 排位建議。",
    startInput: "開始輸入成績",
    viewResults: "查看匹配結果",
    valueTitle: "一次輸入成績，統一比較五大港校專業。",
    valueBody: "這個工具把分散在 JUPAS、HKU、CUHK、HKUST、CityUHK、PolyU 頁面裡的入學分數、專業公式、學科要求和課程連結放到同一個決策台裡，幫助學生快速判斷哪些專業值得放前面，哪些只是可衝，哪些因為科目組合不合適要謹慎。",
    step1Title: "輸入預測成績",
    step1Body: "填寫 Chinese、English、Maths、CSD、M1/M2 和 electives；也可以用一句話輸入，例如「中4 英5 數5* M2 5 物理5 化學4 Econ 5*」。",
    step2Title: "查看匹配結果",
    step2Body: "重點看可衝 / 穩妥 / 保底 / 不建議、排位建議、學科匹配，以及每個專業的「查看詳細計算」。",
    step3Title: "核對官方資料",
    step3Body: "結果只作排位參考。正式填 JUPAS 前，要點開課程連結和官方來源，核對最新分數、權重、指定科目、interview 和課程結構。",
    profileTitle: "預測成績輸入",
    quickInput: "一句話輸入",
    quickPlaceholder: "例：中4 英5 數5* M2 5 物理5 化學4 Econ 5*",
    parse: "識別",
    coreSubjects: "核心科目",
    extendedMath: "延伸數學",
    paidRecalculate: "支付 99 元並重新計算",
    loadSample: "載入示例成績",
    saveProfile: "保存成績",
    saved: "已保存",
    adTitle: "香港八大招生海報",
    adNote: "非官方廣告位；用於快速跳轉院校官方招生資料。",
    radarTitle: "機會總覽",
    directionRadar: "專業方向雷達",
    subjectRecommendations: "按學科推薦",
    bandAdvice: "JUPAS 排位建議",
    sensitivity: "一分改變命運模擬",
    resultsTitle: "專業匹配結果",
    demoNote: "本 demo 使用示例專業數據，實際上線前應逐條核對官方 PDF、院校網頁和 scoring formula。",
    university: "大學",
    faculty: "學院",
    status: "狀態",
    sort: "排序",
    exportCsv: "導出 CSV",
    tableUniversity: "大學",
    tableProgramme: "專業",
    tableScore: "我的分數",
    tableGap: "差距",
    tableRanking: "專業排行",
    tableBand: "排位建議",
    tableFit: "學科匹配",
    tableWeights: "權重摘要",
    tableCourse: "課程",
    sourcesTitle: "數據與免責聲明",
    disclaimer1: "本系統只作 JUPAS 排位參考，不構成錄取保證。實際結果會受 Band choice、interview、subject requirements、competition、special consideration 等因素影響。",
    disclaimer2: "第一版建議以人工維護結構化資料庫為準：每個 programme 都應保存最低入學要求、計分公式、2025 lower quartile、median、upper quartile 和官方來源連結。",
    paymentTitle: "支付 99 元解鎖本次重新計算",
    paymentIncludes: "本次服務包含",
    paymentBody: "重新計算五大港校專業匹配、更新可衝 / 穩妥 / 保底推薦、刷新學科匹配、排位建議、敏感度分析和 CSV 導出結果。",
    paymentDemo: "當前為 demo 支付流程，不會真實扣款。正式上線時可接入微信支付、支付寶、Stripe 或其他支付服務，並在服務端校驗訂單後再解鎖計算。",
    confirmPayment: "模擬已支付，開始計算",
    paymentComplete: "已支付，計算完成",
    cancel: "取消",
    detailCalc: "查看詳細計算",
    intro: "專業介紹",
    courseIntro: "詳細介紹",
    rankingReach: "可衝 Reach",
    rankingSafe: "穩妥 Safe",
    rankingBackup: "保底 Backup",
    rankingNotRecommended: "不建議",
    bandReach: "Band A3 / Band B",
    bandSafe: "Band A1 / A2",
    bandBackup: "Band B / Band C",
    bandNotRecommended: "不建議前列",
  },
};

const ui = {
  form: document.getElementById("grade-form"),
  quickInput: document.getElementById("quick-input"),
  parseBtn: document.getElementById("parse-btn"),
  sampleBtn: document.getElementById("sample-btn"),
  saveProfileBtn: document.getElementById("save-profile-btn"),
  exportCsvBtn: document.getElementById("export-csv-btn"),
  heroCards: {
    reach: {
      title: document.getElementById("hero-reach-title"),
      meta: document.getElementById("hero-reach-meta"),
      detail: document.getElementById("hero-reach-detail"),
      course: document.getElementById("hero-reach-course"),
    },
    safe: {
      title: document.getElementById("hero-safe-title"),
      meta: document.getElementById("hero-safe-meta"),
      detail: document.getElementById("hero-safe-detail"),
      course: document.getElementById("hero-safe-course"),
    },
    backup: {
      title: document.getElementById("hero-backup-title"),
      meta: document.getElementById("hero-backup-meta"),
      detail: document.getElementById("hero-backup-detail"),
      course: document.getElementById("hero-backup-course"),
    },
  },
  mathModule: document.getElementById("math-module"),
  mathModuleGrade: document.getElementById("math-module-grade"),
  electives: document.getElementById("electives"),
  summaryCards: document.getElementById("summary-cards"),
  profileRadar: document.getElementById("profile-radar"),
  subjectRecommendations: document.getElementById("subject-recommendations"),
  bandAdvice: document.getElementById("band-advice"),
  sensitivityList: document.getElementById("sensitivity-list"),
  resultsBody: document.getElementById("results-body"),
  universityFilter: document.getElementById("university-filter"),
  facultyFilter: document.getElementById("faculty-filter"),
  statusFilter: document.getElementById("status-filter"),
  sortSelect: document.getElementById("sort-select"),
  modal: document.getElementById("programme-modal"),
  modalCode: document.getElementById("modal-code"),
  modalTitle: document.getElementById("modal-title"),
  modalContent: document.getElementById("modal-content"),
  closeModal: document.getElementById("close-modal"),
  paymentModal: document.getElementById("payment-modal"),
  closePaymentModal: document.getElementById("close-payment-modal"),
  confirmPaymentBtn: document.getElementById("confirm-payment-btn"),
  cancelPaymentBtn: document.getElementById("cancel-payment-btn"),
  langEn: document.getElementById("lang-en"),
  langZh: document.getElementById("lang-zh"),
};

let currentResults = [];
let pendingPaidAction = null;
let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || "zh";

bootstrap();

function bootstrap() {
  applyLanguage();
  fillGradeSelect(document.getElementById("chinese"), "4");
  fillGradeSelect(document.getElementById("english"), "5");
  fillGradeSelect(document.getElementById("maths"), "5*");
  fillSelect(document.getElementById("csd"), CSD_GRADES, "Attained");
  fillSelect(ui.mathModule, ["None", "M1", "M2"], "M2");
  fillGradeSelect(ui.mathModuleGrade, "5");
  buildElectiveRows();
  restoreSavedProfile();
  buildFilters();
  bindEvents();
  calculateAndRender();
}

function fillGradeSelect(select, selected = "4") {
  fillSelect(select, GRADES, selected);
}

function fillSelect(select, options, selected) {
  select.innerHTML = options.map((option) => `<option value="${option}">${option}</option>`).join("");
  select.value = selected;
}

function fillSelectPairs(select, options, selected) {
  select.innerHTML = options.map(([value, label]) => `<option value="${value}">${label}</option>`).join("");
  select.value = selected;
}

function buildElectiveRows() {
  const defaults = [
    ["Physics", "5"],
    ["Chemistry", "4"],
    ["Economics", "5*"],
    ["None", "U"],
  ];
  ui.electives.innerHTML = "";
  for (let index = 0; index < 4; index += 1) {
    const row = document.createElement("div");
    row.className = "elective-row";
    row.innerHTML = `
      <label>Subject
        <select class="elective-subject">
          <option value="None">None</option>
          ${ELECTIVE_SUBJECTS.map((subject) => `<option value="${subject}">${subject}</option>`).join("")}
        </select>
      </label>
      <label>Grade
        <select class="elective-grade"></select>
      </label>
    `;
    ui.electives.appendChild(row);
    row.querySelector(".elective-subject").value = defaults[index][0];
    fillGradeSelect(row.querySelector(".elective-grade"), defaults[index][1]);
  }
}

function buildFilters() {
  const universities = unique(programmes.map((item) => item.university));
  const faculties = unique(programmes.map((item) => item.faculty));
  fillSelect(ui.universityFilter, ["All", ...universities], "All");
  fillSelect(ui.facultyFilter, ["All", ...faculties], "All");
  fillSelectPairs(ui.statusFilter, [
    ["All", currentLanguage === "en" ? "All" : "全部"],
    ["Reach", t("rankingReach")],
    ["Safe", t("rankingSafe")],
    ["Backup", t("rankingBackup")],
    ["Not Recommended", t("rankingNotRecommended")],
  ], "All");
  fillSelectPairs(ui.sortSelect, [
    ["Recommendation order", currentLanguage === "en" ? "Recommendation order" : "推薦順序"],
    ["Best subject fit", currentLanguage === "en" ? "Best subject fit" : "學科最匹配"],
    ["Highest score", currentLanguage === "en" ? "Highest score" : "最高分"],
    ["Largest median gap", currentLanguage === "en" ? "Largest median gap" : "Median 差距最大"],
    ["University", currentLanguage === "en" ? "University" : "大學"],
  ], "Recommendation order");
}

function bindEvents() {
  ui.form.addEventListener("submit", (event) => {
    event.preventDefault();
    requestPaidCalculation(() => calculateAndRender());
  });
  ui.sampleBtn.addEventListener("click", () => {
    requestPaidCalculation(() => {
      loadSampleProfile();
      calculateAndRender();
    });
  });
  ui.saveProfileBtn.addEventListener("click", () => {
    saveProfile();
  });
  ui.exportCsvBtn.addEventListener("click", () => {
    exportResultsCsv();
  });
  ui.parseBtn.addEventListener("click", () => {
    requestPaidCalculation(() => {
      parseQuickInput(ui.quickInput.value);
      calculateAndRender();
    });
  });
  [ui.universityFilter, ui.facultyFilter, ui.statusFilter, ui.sortSelect].forEach((select) => {
    select.addEventListener("change", renderResults);
  });
  ui.closeModal.addEventListener("click", () => ui.modal.close());
  ui.closePaymentModal.addEventListener("click", closePaymentModal);
  ui.cancelPaymentBtn.addEventListener("click", closePaymentModal);
  ui.confirmPaymentBtn.addEventListener("click", () => {
    if (pendingPaidAction) {
      const action = pendingPaidAction;
      pendingPaidAction = null;
      ui.paymentModal.close();
      action();
      showPaymentComplete();
    }
  });
  ui.langEn.addEventListener("click", () => setLanguage("en"));
  ui.langZh.addEventListener("click", () => setLanguage("zh"));
}

function setLanguage(language) {
  currentLanguage = language;
  localStorage.setItem(LANGUAGE_KEY, language);
  applyLanguage();
  buildFilters();
  calculateAndRender();
}

function t(key) {
  return I18N[currentLanguage][key] || I18N.en[key] || key;
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage === "zh" ? "zh-HK" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  });
  ui.langEn.classList.toggle("active", currentLanguage === "en");
  ui.langZh.classList.toggle("active", currentLanguage === "zh");
}

function requestPaidCalculation(action) {
  pendingPaidAction = action;
  ui.paymentModal.showModal();
}

function closePaymentModal() {
  pendingPaidAction = null;
  ui.paymentModal.close();
}

function showPaymentComplete() {
  const originalText = ui.confirmPaymentBtn.textContent;
  ui.confirmPaymentBtn.textContent = t("paymentComplete");
  window.setTimeout(() => {
    ui.confirmPaymentBtn.textContent = originalText;
  }, 1200);
}

function loadSampleProfile() {
  document.getElementById("chinese").value = "4";
  document.getElementById("english").value = "5";
  document.getElementById("maths").value = "5*";
  document.getElementById("csd").value = "Attained";
  ui.mathModule.value = "M2";
  ui.mathModuleGrade.value = "5";
  const rows = [...document.querySelectorAll(".elective-row")];
  [
    ["Physics", "5"],
    ["Chemistry", "4"],
    ["Economics", "5*"],
    ["None", "U"],
  ].forEach(([subject, grade], index) => {
    rows[index].querySelector(".elective-subject").value = subject;
    rows[index].querySelector(".elective-grade").value = grade;
  });
}

function saveProfile() {
  const profile = readProfile();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  ui.saveProfileBtn.textContent = t("saved");
  window.setTimeout(() => {
    ui.saveProfileBtn.textContent = t("saveProfile");
  }, 1200);
}

function restoreSavedProfile() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  try {
    applyProfile(JSON.parse(saved));
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function applyProfile(profile) {
  if (!profile) return;
  document.getElementById("chinese").value = profile.Chinese || "4";
  document.getElementById("english").value = profile.English || "5";
  document.getElementById("maths").value = profile.Maths || "5*";
  document.getElementById("csd").value = profile.CSD || "Attained";

  const rows = [...document.querySelectorAll(".elective-row")];
  rows.forEach((row, index) => {
    const elective = (profile.electives || []).filter((item) => !item.isMathModule)[index];
    row.querySelector(".elective-subject").value = elective ? elective.subject : "None";
    row.querySelector(".elective-grade").value = elective ? elective.grade : "U";
  });

  const module = (profile.electives || []).find((item) => item.isMathModule);
  ui.mathModule.value = module ? module.subject : "None";
  ui.mathModuleGrade.value = module ? module.grade : "5";
}

function parseQuickInput(text) {
  const aliases = [
    ["Chinese", ["中", "中文", "chinese"]],
    ["English", ["英", "英文", "english", "eng"]],
    ["Maths", ["数", "數", "数学", "數學", "maths", "math"]],
    ["Physics", ["物理", "phy", "physics"]],
    ["Chemistry", ["化学", "化學", "chem", "chemistry"]],
    ["Biology", ["生物", "bio", "biology"]],
    ["Economics", ["经济", "經濟", "econ", "economics"]],
    ["BAFS", ["bafs"]],
    ["ICT", ["ict"]],
    ["Geography", ["地理", "geog", "geography"]],
    ["History", ["历史", "歷史", "history"]],
  ];
  const normalized = text.toLowerCase().replace(/\s+/g, " ");
  for (const [subject, names] of aliases) {
    for (const name of names) {
      const match = normalized.match(new RegExp(`${escapeRegExp(name.toLowerCase())}\\s*(5\\*\\*|5\\*|[1-5]|u)`, "i"));
      if (match) {
        setSubjectGrade(subject, match[1].toUpperCase());
        break;
      }
    }
  }
  const moduleMatch = normalized.match(/\b(m1|m2)\s*(5\*\*|5\*|[1-5]|u)/i);
  if (moduleMatch) {
    ui.mathModule.value = moduleMatch[1].toUpperCase();
    ui.mathModuleGrade.value = moduleMatch[2].toUpperCase();
  }
}

function setSubjectGrade(subject, grade) {
  const coreMap = {
    Chinese: "chinese",
    English: "english",
    Maths: "maths",
  };
  if (coreMap[subject]) {
    document.getElementById(coreMap[subject]).value = grade;
    return;
  }
  const rows = [...document.querySelectorAll(".elective-row")];
  const existing = rows.find((row) => row.querySelector(".elective-subject").value === subject);
  const target = existing || rows.find((row) => row.querySelector(".elective-subject").value === "None");
  if (target) {
    target.querySelector(".elective-subject").value = subject;
    target.querySelector(".elective-grade").value = grade;
  }
}

function calculateAndRender() {
  const profile = readProfile();
  currentResults = programmes.map((programmeItem) => evaluateProgramme(profile, programmeItem));
  assignRankingTiers(currentResults);
  renderSummary();
  renderHeroRecommendations();
  renderProfileRadar(profile);
  renderSubjectRecommendations();
  renderAdvice();
  renderSensitivity(profile);
  renderResults();
}

function readProfile() {
  const electives = [...document.querySelectorAll(".elective-row")]
    .map((row) => ({
      subject: row.querySelector(".elective-subject").value,
      grade: row.querySelector(".elective-grade").value,
    }))
    .filter((item) => item.subject !== "None");

  if (ui.mathModule.value !== "None") {
    electives.push({ subject: ui.mathModule.value, grade: ui.mathModuleGrade.value, isMathModule: true });
  }

  return {
    Chinese: document.getElementById("chinese").value,
    English: document.getElementById("english").value,
    Maths: document.getElementById("maths").value,
    CSD: document.getElementById("csd").value,
    electives,
  };
}

function evaluateProgramme(profile, programmeItem) {
  const eligibility = checkEligibility(profile, programmeItem.minimumRequirements);
  if (!eligibility.eligible) {
    const subjectFit = calculateSubjectFit(profile, programmeItem);
    return {
      programme: programmeItem,
      eligible: false,
      score: null,
      status: "Not Eligible",
      lowerGap: null,
      medianGap: null,
      subjectFit,
      steps: [],
      reason: eligibility.reasons.join("；"),
    };
  }

  const calculated = calculateScore(profile, programmeItem.formula);
  const subjectFit = calculateSubjectFit(profile, programmeItem);
  const lowerGap = round(calculated.score - programmeItem.scores2025.lowerQuartile);
  const medianGap = round(calculated.score - programmeItem.scores2025.median);
  const status = classify(calculated.score, programmeItem.scores2025);
  return {
    programme: programmeItem,
    eligible: true,
    score: calculated.score,
    status,
    lowerGap,
    medianGap,
    subjectFit,
    steps: calculated.steps,
    reason: explainResult(status, lowerGap, medianGap),
  };
}

function assignRankingTiers(results) {
  const recommended = results
    .filter((result) => result.eligible)
    .sort((a, b) => safeGap(a.medianGap) - safeGap(b.medianGap) || safeGap(a.lowerGap) - safeGap(b.lowerGap));
  const notRecommended = results
    .filter((result) => !result.eligible)
    .sort((a, b) => safeGap(b.lowerGap) - safeGap(a.lowerGap));

  const targetSize = Math.max(5, Math.floor(recommended.length / 3));
  recommended.forEach((result, index) => {
    if (index < targetSize) {
      setRankingTier(result, "Reach", t("rankingReach"));
    } else if (index < targetSize * 2) {
      setRankingTier(result, "Safe", t("rankingSafe"));
    } else {
      setRankingTier(result, "Backup", t("rankingBackup"));
    }
  });

  notRecommended.forEach((result) => {
    setRankingTier(result, "Not Recommended", t("rankingNotRecommended"));
  });
}

function setRankingTier(result, rankingStatus, rankingLabel) {
  result.rankingStatus = rankingStatus;
  result.rankingLabel = rankingLabel;
}

function checkEligibility(profile, requirements) {
  const reasons = [];
  if (points(profile.Chinese) < requirements.chinese) reasons.push(`Chinese 需要 Level ${requirements.chinese}`);
  if (points(profile.English) < requirements.english) reasons.push(`English 需要 Level ${requirements.english}`);
  if (points(profile.Maths) < requirements.maths) reasons.push(`Maths 需要 Level ${requirements.maths}`);
  if (profile.CSD !== "Attained") reasons.push("CSD 需要 Attained");
  const validElectives = profile.electives.filter((item) => points(item.grade) >= requirements.electiveMin);
  if (validElectives.length < requirements.electivesRequired) {
    reasons.push(`需要至少 ${requirements.electivesRequired} 科 elective 达 Level ${requirements.electiveMin}`);
  }
  for (const subjectRequirement of requirements.specificSubjects) {
    const subject = profile.electives.find((item) => item.subject === subjectRequirement.subject);
    if (!subject || points(subject.grade) < subjectRequirement.min) {
      reasons.push(`${subjectRequirement.subject} 需要 Level ${subjectRequirement.min}`);
    }
  }
  return { eligible: reasons.length === 0, reasons };
}

function calculateSubjectFit(profile, programmeItem) {
  const subjectScores = buildSubjectScores(profile);
  const strongSubjects = new Set(subjectScores.all.filter((item) => item.points >= 5).map((item) => normalizeSubject(item.subject)));
  const availableSubjects = new Set(subjectScores.all.filter((item) => item.points >= 3).map((item) => normalizeSubject(item.subject)));
  const focusSubjects = programmeFocusSubjects(programmeItem);
  const requiredSubjects = programmeItem.minimumRequirements.specificSubjects.map((item) => item.subject);
  const matchedFocus = focusSubjects.filter((subject) => strongSubjects.has(normalizeSubject(subject)));
  const coveredRequired = requiredSubjects.filter((subject) => availableSubjects.has(normalizeSubject(subject)));
  const missingRequired = requiredSubjects.filter((subject) => !availableSubjects.has(normalizeSubject(subject)));

  let score = 46;
  score += Math.min(30, matchedFocus.length * 12);
  score += coveredRequired.length * 12;
  score -= missingRequired.length * 28;

  if (strongSubjects.has("English") && ["Law", "Business", "Social Science", "Arts"].includes(programmeItem.faculty)) score += 8;
  if (strongSubjects.has("Maths") && ["Engineering", "Computer Science", "Data Science", "Business", "Science"].includes(programmeItem.faculty)) score += 8;
  if (strongSubjects.has("Chinese") && ["Law", "Social Science", "Arts", "Education"].includes(programmeItem.faculty)) score += 5;

  score = Math.max(0, Math.min(100, score));

  const reasons = [];
  if (matchedFocus.length) reasons.push(`强项匹配：${matchedFocus.slice(0, 4).join(" / ")}`);
  if (coveredRequired.length) reasons.push(`已覆盖指定科目：${coveredRequired.join(" / ")}`);
  if (missingRequired.length) reasons.push(`缺少指定科目：${missingRequired.join(" / ")}`);
  if (!reasons.length) reasons.push("科目组合中性，主要参考总分和最低要求。");

  return {
    score,
    label: fitLabel(score),
    focusSubjects,
    matchedFocus,
    missingRequired,
    reasons,
  };
}

function programmeFocusSubjects(programmeItem) {
  const subjects = new Set();
  for (const requirement of programmeItem.minimumRequirements.specificSubjects) {
    subjects.add(requirement.subject);
  }
  for (const [subject, weight] of Object.entries(formulaSubjectWeights(programmeItem.formula))) {
    if (weight > 1) subjects.add(subject);
  }
  for (const subject of facultyDefaultSubjects(programmeItem.faculty)) {
    subjects.add(subject);
  }
  return [...subjects];
}

function formulaSubjectWeights(scoreFormula) {
  if (scoreFormula.type === "weighted_subjects") {
    const weights = {};
    for (const rule of scoreFormula.rules) {
      if (!["BestElective", "SecondBestElective", "BestScience"].includes(rule.subject)) {
        weights[rule.subject] = Math.max(weights[rule.subject] || 1, rule.weight);
      }
      if (rule.subject === "BestScience") {
        for (const subject of ["Physics", "Chemistry", "Biology"]) {
          weights[subject] = Math.max(weights[subject] || 1, rule.weight);
        }
      }
    }
    return weights;
  }
  return scoreFormula.options?.subjectWeights || {};
}

function facultyDefaultSubjects(faculty) {
  const defaults = {
    Medicine: ["Chemistry", "Biology", "English"],
    Healthcare: ["Biology", "Chemistry", "English"],
    Engineering: ["Maths", "Physics", "M1", "M2"],
    "Computer Science": ["Maths", "Physics", "ICT", "M1", "M2"],
    "Data Science": ["Maths", "ICT", "Economics", "M1", "M2"],
    Business: ["English", "Maths", "Economics", "BAFS"],
    Law: ["English", "Chinese", "History"],
    Science: ["Maths", "Physics", "Chemistry", "Biology"],
    "Social Science": ["English", "Chinese", "Economics", "Geography", "History"],
    Arts: ["English", "Chinese", "Literature", "Visual Arts", "History"],
  };
  return defaults[faculty] || [];
}

function fitLabel(score) {
  if (currentLanguage === "en") {
    if (score >= 82) return "Excellent";
    if (score >= 66) return "Good";
    if (score >= 48) return "Fair";
    return "Weak";
  }
  if (score >= 82) return "高度匹配";
  if (score >= 66) return "匹配";
  if (score >= 48) return "一般";
  return "不匹配";
}

function calculateScore(profile, scoreFormula) {
  const subjectScores = buildSubjectScores(profile);
  if (scoreFormula.type === "best_5") {
    return bestN(subjectScores, 5, "Best 5");
  }
  if (scoreFormula.type === "best_6") {
    return bestN(subjectScores, 6, "Best 6");
  }
  if (scoreFormula.type === "weighted_best_subjects") {
    return weightedBestN(subjectScores, scoreFormula.options.count, scoreFormula.options.subjectWeights);
  }
  if (scoreFormula.type === "core_plus_best_electives") {
    const subjectWeights = scoreFormula.options.subjectWeights || {};
    const core = ["Chinese", "English", "Maths"].map((subject) => scoreStep(subject, points(profile[subject]), weightFor(subject, subjectWeights)));
    const electiveSteps = bestElectives(subjectScores.electives, scoreFormula.options.electiveCount, subjectWeights).map((item) => scoreStep(item.subject, item.points, weightFor(item.subject, subjectWeights)));
    return sumSteps([...core, ...electiveSteps], "4C + best electives");
  }
  return calculateWeighted(subjectScores, scoreFormula.rules);
}

function buildSubjectScores(profile) {
  return {
    core: [
      { subject: "Chinese", points: points(profile.Chinese) },
      { subject: "English", points: points(profile.English) },
      { subject: "Maths", points: points(profile.Maths) },
    ],
    electives: profile.electives.map((item) => ({ subject: item.subject, points: points(item.grade), grade: item.grade })),
    all: [
      { subject: "Chinese", points: points(profile.Chinese) },
      { subject: "English", points: points(profile.English) },
      { subject: "Maths", points: points(profile.Maths) },
      ...profile.electives.map((item) => ({ subject: item.subject, points: points(item.grade), grade: item.grade })),
    ],
  };
}

function bestN(subjectScores, count, label) {
  const steps = [...subjectScores.all]
    .sort((a, b) => b.points - a.points)
    .slice(0, count)
    .map((item) => scoreStep(item.subject, item.points, 1));
  return sumSteps(steps, label);
}

function weightedBestN(subjectScores, count, subjectWeights) {
  const steps = [...subjectScores.all]
    .map((item) => scoreStep(item.subject, item.points, weightFor(item.subject, subjectWeights)))
    .sort((a, b) => b.subtotal - a.subtotal)
    .slice(0, count);
  return sumSteps(steps, `Weighted Best ${count}`);
}

function calculateWeighted(subjectScores, rules) {
  const usedElectives = new Set();
  const steps = [];
  for (const rule of rules) {
    let selected = null;
    if (["Chinese", "English", "Maths"].includes(rule.subject)) {
      selected = subjectScores.core.find((item) => item.subject === rule.subject);
    } else if (rule.subject === "BestScience") {
      selected = pickBest(subjectScores.electives, usedElectives, ["Physics", "Chemistry", "Biology"]);
    } else if (rule.subject === "BestElective" || rule.subject === "SecondBestElective") {
      selected = pickBest(subjectScores.electives, usedElectives);
    } else {
      selected = subjectScores.electives.find((item) => item.subject === rule.subject);
      if (selected) usedElectives.add(selected.subject);
    }
    steps.push(scoreStep(rule.subject, selected ? selected.points : 0, rule.weight, selected ? selected.subject : "Missing"));
  }
  return sumSteps(steps, "Weighted subjects");
}

function pickBest(electives, used, allowedSubjects = null) {
  const candidates = electives
    .filter((item) => !used.has(item.subject))
    .filter((item) => !allowedSubjects || allowedSubjects.includes(item.subject))
    .sort((a, b) => b.points - a.points);
  const selected = candidates[0] || null;
  if (selected) used.add(selected.subject);
  return selected;
}

function bestElectives(electives, count, subjectWeights = {}) {
  return [...electives]
    .sort((a, b) => (b.points * weightFor(b.subject, subjectWeights)) - (a.points * weightFor(a.subject, subjectWeights)))
    .slice(0, count);
}

function scoreStep(label, rawPoints, weight, actualSubject = label) {
  return {
    label,
    actualSubject,
    rawPoints,
    weight,
    subtotal: round(rawPoints * weight),
  };
}

function sumSteps(steps, formulaLabel) {
  return {
    score: round(steps.reduce((total, step) => total + step.subtotal, 0)),
    steps,
    formulaLabel,
  };
}

function classify(score, scores) {
  if (score >= scores.median) return "Safe";
  if (score >= scores.lowerQuartile) return "Reach";
  if (score >= scores.lowerQuartile - 2) return "Borderline";
  return "Risky";
}

function explainResult(status, lowerGap, medianGap) {
  if (status === "Safe") return `高于 2025 median ${formatGap(medianGap)} 分，可作为 Band A 稳妥或中前段选择。`;
  if (status === "Reach") return `高于 lower quartile ${formatGap(lowerGap)} 分，但距离 median ${formatGap(medianGap)} 分，适合放入可冲组合。`;
  if (status === "Borderline") return `低于 lower quartile ${Math.abs(lowerGap)} 分，但已满足最低要求，可作为边缘选择。`;
  return `明显低于 2025 lower quartile ${Math.abs(lowerGap)} 分，排序时应谨慎。`;
}

function renderSummary() {
  const counts = [
    ["Reach", t("rankingReach")],
    ["Safe", t("rankingSafe")],
    ["Backup", t("rankingBackup")],
    ["Not Recommended", t("rankingNotRecommended")],
  ].map(([status, label]) => ({
    status,
    label,
    count: currentResults.filter((result) => result.rankingStatus === status).length,
  }));
  ui.summaryCards.innerHTML = counts.map((item) => `
    <div class="summary-card">
      <span>${item.label}</span>
      <strong>${item.count}</strong>
    </div>
  `).join("");
}

function renderHeroRecommendations() {
  const eligible = currentResults.filter((result) => result.eligible);
  const reach = eligible
    .filter((result) => result.rankingStatus === "Reach")
    .sort((a, b) => b.subjectFit.score - a.subjectFit.score || safeGap(b.medianGap) - safeGap(a.medianGap))[0]
    || eligible.filter((result) => result.rankingStatus === "Safe").sort((a, b) => b.subjectFit.score - a.subjectFit.score)[0];
  const safe = eligible
    .filter((result) => result.rankingStatus === "Safe")
    .sort((a, b) => safeGap(a.medianGap) - safeGap(b.medianGap) || b.subjectFit.score - a.subjectFit.score)[0];
  const backup = eligible
    .filter((result) => result.rankingStatus === "Backup")
    .sort((a, b) => safeGap(b.medianGap) - safeGap(a.medianGap) || b.subjectFit.score - a.subjectFit.score)[0]
    || eligible.sort((a, b) => safeGap(b.lowerGap) - safeGap(a.lowerGap))[0];

  updateHeroCard("reach", reach, currentLanguage === "en" ? "Suggested as a Reach choice" : "建議作為 A3 / Band B 可衝選擇");
  updateHeroCard("safe", safe, currentLanguage === "en" ? "Suggested as a Safe choice" : "建議作為 Band A2 / A3 穩妥選擇");
  updateHeroCard("backup", backup, currentLanguage === "en" ? "Suggested as a Backup choice" : "建議作為保險或後段選擇");
}

function updateHeroCard(type, result, fallbackText) {
  const card = ui.heroCards[type];
  if (!result) {
    card.title.textContent = currentLanguage === "en" ? "No match yet" : "暫無匹配專業";
    card.meta.textContent = currentLanguage === "en" ? "Adjust grades or add electives" : "請調整成績或補充 electives";
    card.detail.disabled = true;
    card.course.href = "#sources";
    return;
  }
  const item = result.programme;
  card.title.textContent = `${item.university} ${currentLanguage === "en" ? item.programmeName : item.programmeNameZh}`;
  card.meta.textContent = `${item.programmeCode} · ${result.status} · 学科匹配 ${result.subjectFit.score}/100 · ${fallbackText}`;
  card.detail.disabled = false;
  card.detail.onclick = () => openDetail(item.id);
  card.course.href = item.curriculumUrl;
  card.course.target = "_blank";
  card.course.rel = "noopener noreferrer";
}

function renderProfileRadar(profile) {
  const subjectScores = buildSubjectScores(profile);
  const strongSubjects = subjectScores.all
    .filter((item) => item.points >= 5)
    .sort((a, b) => b.points - a.points)
    .map((item) => item.subject);
  const weakCore = subjectScores.core
    .filter((item) => item.points < 4)
    .map((item) => item.subject);
  const directions = inferDirections(strongSubjects);

  ui.profileRadar.innerHTML = `
    <div class="radar-line">
      <strong>强项</strong>
      <span>${strongSubjects.length ? strongSubjects.join(" / ") : "暂无 Level 5 或以上科目"}</span>
    </div>
    <div class="radar-line">
      <strong>适合方向</strong>
      <span>${directions.length ? directions.join(" / ") : "可先用 Best 5 类专业作为探索池"}</span>
    </div>
    <div class="radar-line">
      <strong>风险提醒</strong>
      <span>${weakCore.length ? `${weakCore.join(" / ")} 未达 Level 4，顶尖专业或语言权重高的专业要谨慎。` : "核心科目没有明显短板，可重点比较指定科目要求。"}</span>
    </div>
  `;
}

function renderSubjectRecommendations() {
  const topMatches = currentResults
    .filter((result) => result.eligible)
    .sort((a, b) => (
      b.subjectFit.score - a.subjectFit.score
      || statusOrder[a.rankingStatus] - statusOrder[b.rankingStatus]
      || safeGap(b.medianGap) - safeGap(a.medianGap)
    ))
    .slice(0, 4);

  ui.subjectRecommendations.innerHTML = topMatches.map((result) => `
    <div class="advice-item">
      <strong>${result.programme.university} ${result.programme.programmeName}</strong><br>
      ${currentLanguage === "en" ? "Subject fit" : "學科匹配"}：${result.subjectFit.label} (${result.subjectFit.score}/100)<br>
      <span>${result.subjectFit.reasons.join("；")}</span>
    </div>
  `).join("");
}

function inferDirections(strongSubjects) {
  const directions = new Set();
  if (strongSubjects.includes("Maths") && hasAny(strongSubjects, ["Physics", "M1", "M2"])) {
    directions.add("Engineering");
    directions.add("Data Science");
  }
  if (strongSubjects.includes("Maths") && hasAny(strongSubjects, ["Economics", "BAFS"])) {
    directions.add("Business Analytics");
    directions.add("Quant Finance");
  }
  if (hasAny(strongSubjects, ["Chemistry", "Biology"])) {
    directions.add("Medicine / Healthcare");
    directions.add("Science");
  }
  if (hasAny(strongSubjects, ["English", "Chinese", "History", "Literature"])) {
    directions.add("Law / Social Science / Arts");
  }
  return [...directions];
}

function renderAdvice() {
  const eligible = currentResults.filter((result) => result.eligible);
  const a1 = eligible.filter((result) => result.rankingStatus === "Safe").slice(0, 5);
  const reach = eligible.filter((result) => result.rankingStatus === "Reach").slice(0, 5);
  const backup = eligible.filter((result) => result.rankingStatus === "Backup").slice(0, 5);
  const advice = [
    ["Band A1 / A2", a1, "优先放最想读且分数高于 median 的专业。"],
    ["Band A3 / Band B", reach, "可冲专业适合搭配 1-2 个稳妥选择。"],
    ["保险组合", backup, "保留分数差距较舒服、最低要求明确满足的专业。"],
  ];
  ui.bandAdvice.innerHTML = advice.map(([title, items, note]) => `
    <div class="advice-item">
      <strong>${title}</strong><br>
      ${items.length ? items.map((item) => `${item.programme.university} ${item.programme.programmeName}`).join(" / ") : "暂无匹配专业"}<br>
      <span>${note}</span>
    </div>
  `).join("");
}

function renderSensitivity(profile) {
  const baseline = summarizeOpportunity(currentResults);
  const candidates = buildUpgradeCandidates(profile)
    .map((candidate) => {
      const nextProfile = applyUpgrade(profile, candidate);
      const nextResults = programmes.map((programmeItem) => evaluateProgramme(nextProfile, programmeItem));
      assignRankingTiers(nextResults);
      const next = summarizeOpportunity(nextResults);
      return {
        ...candidate,
        safeGain: next.Safe - baseline.Safe,
        reachGain: next.Reach - baseline.Reach,
        opportunityGain: next.opportunityScore - baseline.opportunityScore,
      };
    })
    .filter((candidate) => candidate.opportunityGain > 0)
    .sort((a, b) => b.opportunityGain - a.opportunityGain || b.safeGain - a.safeGain)
    .slice(0, 4);

  if (!candidates.length) {
    ui.sensitivityList.innerHTML = `
      <div class="advice-item">
        当前示例数据下，单科升一级没有明显改变分类。可以优先检查目标专业的指定科目要求。
      </div>
    `;
    return;
  }

  ui.sensitivityList.innerHTML = candidates.map((candidate) => `
    <div class="advice-item">
      <span class="impact-score">+${candidate.opportunityGain}</span>
      <strong>${candidate.label}: ${candidate.from} → ${candidate.to}</strong><br>
      新增稳妥 ${candidate.safeGain} 个，可冲 ${candidate.reachGain} 个。
    </div>
  `).join("");
}

function buildUpgradeCandidates(profile) {
  const candidates = [
    { type: "core", subject: "Chinese", label: "Chinese", from: profile.Chinese },
    { type: "core", subject: "English", label: "English", from: profile.English },
    { type: "core", subject: "Maths", label: "Maths", from: profile.Maths },
    ...profile.electives.map((item, index) => ({
      type: "elective",
      index,
      subject: item.subject,
      label: item.subject,
      from: item.grade,
    })),
  ];
  return candidates
    .map((candidate) => ({ ...candidate, to: nextGrade(candidate.from) }))
    .filter((candidate) => candidate.to !== candidate.from);
}

function applyUpgrade(profile, candidate) {
  const nextProfile = {
    ...profile,
    electives: profile.electives.map((item) => ({ ...item })),
  };
  if (candidate.type === "core") {
    nextProfile[candidate.subject] = candidate.to;
  } else {
    nextProfile.electives[candidate.index].grade = candidate.to;
  }
  return nextProfile;
}

function summarizeOpportunity(results) {
  const summary = {
    Safe: results.filter((result) => result.rankingStatus === "Safe").length,
    Reach: results.filter((result) => result.rankingStatus === "Reach").length,
    Borderline: results.filter((result) => result.rankingStatus === "Backup").length,
  };
  summary.opportunityScore = summary.Safe * 3 + summary.Reach * 2 + summary.Borderline;
  return summary;
}

function renderResults() {
  const results = filteredAndSortedResults();
  ui.resultsBody.innerHTML = results.map((result) => {
    const item = result.programme;
    return `
      <tr>
        <td><strong>${item.university}</strong></td>
        <td>
          <a class="programme-name" href="${item.introUrl}" target="_blank" rel="noopener noreferrer" title="${item.programmeNameZh}" data-zh="${item.programmeNameZh}">${item.programmeName}</a>
          <span class="programme-meta">${item.programmeCode} · ${item.faculty}</span>
          <a class="intro-link" href="${item.introUrl}" target="_blank" rel="noopener noreferrer">${t("intro")}</a>
          <button class="inline-detail-btn" type="button" data-id="${item.id}">${t("detailCalc")}</button>
        </td>
        <td>${result.score === null ? "-" : result.score}</td>
        <td>${item.scores2025.lowerQuartile}</td>
        <td>${item.scores2025.median}</td>
        <td>${item.scores2025.upperQuartile}</td>
        <td>${result.lowerGap === null ? "-" : formatGap(result.lowerGap)}</td>
        <td><span class="status-pill ${statusClass(result.rankingStatus)}">${result.rankingLabel}</span></td>
        <td class="band-cell">${recommendBand(result)}</td>
        <td>${fitMeter(result.subjectFit)}</td>
        <td><span class="weight-summary">${formulaSummary(item.formula)}</span></td>
        <td>${courseLink(item)}</td>
      </tr>
    `;
  }).join("");
  document.querySelectorAll(".inline-detail-btn").forEach((button) => {
    button.addEventListener("click", () => openDetail(button.dataset.id));
  });
}

function exportResultsCsv() {
  const rows = filteredAndSortedResults();
  const headers = [
    "University",
    "Programme Code",
    "Programme Name",
    "Faculty",
    "My Score",
    "Lower Quartile",
    "Median",
    "Upper Quartile",
    "Lower Gap",
    "Ranking Tier",
    "Subject Fit",
    "Band Advice",
    "Intro URL",
    "Curriculum URL",
    "Reason",
  ];
  const csvRows = [
    headers,
    ...rows.map((result) => {
      const item = result.programme;
      return [
        item.university,
        item.programmeCode,
        item.programmeName,
        item.faculty,
        result.score ?? "",
        item.scores2025.lowerQuartile,
        item.scores2025.median,
        item.scores2025.upperQuartile,
        result.lowerGap ?? "",
        result.rankingLabel,
        `${result.subjectFit.label} (${result.subjectFit.score}/100)`,
        recommendBand(result),
        item.introUrl,
        item.curriculumUrl,
        result.reason,
      ];
    }),
  ];
  const csv = csvRows.map((row) => row.map(escapeCsv).join(",")).join("\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "jupas-score-radar-results.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function filteredAndSortedResults() {
  const university = ui.universityFilter.value;
  const faculty = ui.facultyFilter.value;
  const status = ui.statusFilter.value;
  const sort = ui.sortSelect.value;
  const filtered = currentResults.filter((result) => (
    (university === "All" || result.programme.university === university)
    && (faculty === "All" || result.programme.faculty === faculty)
    && (status === "All" || result.rankingStatus === status)
  ));
  return filtered.sort((a, b) => {
    if (sort === "Highest score") return safeScore(b) - safeScore(a);
    if (sort === "Best subject fit") return b.subjectFit.score - a.subjectFit.score || statusOrder[a.rankingStatus] - statusOrder[b.rankingStatus];
    if (sort === "Largest median gap") return safeGap(b.medianGap) - safeGap(a.medianGap);
    if (sort === "University") return a.programme.university.localeCompare(b.programme.university);
    return statusOrder[a.rankingStatus] - statusOrder[b.rankingStatus] || safeGap(a.medianGap) - safeGap(b.medianGap);
  });
}

function openDetail(id) {
  const result = currentResults.find((item) => item.programme.id === id);
  if (!result) return;
  const item = result.programme;
  ui.modalCode.textContent = `${item.university} ${item.programmeCode} · ${item.faculty}`;
  ui.modalTitle.textContent = `${item.programmeName} / ${item.programmeNameZh}`;
  ui.modalContent.innerHTML = `
    <div class="modal-stats">
      <div class="modal-stat"><span>我的分数</span><strong>${result.score === null ? "-" : result.score}</strong></div>
      <div class="modal-stat"><span>Lower Quartile</span><strong>${item.scores2025.lowerQuartile}</strong></div>
      <div class="modal-stat"><span>Median</span><strong>${item.scores2025.median}</strong></div>
      <div class="modal-stat"><span>Upper Quartile</span><strong>${item.scores2025.upperQuartile}</strong></div>
    </div>
    <div class="reason-box">
      <strong>${currentLanguage === "en" ? "Ranking" : "專業排行"}：${result.rankingLabel}</strong><br>
      ${currentLanguage === "en" ? "Band advice" : "排位建議"}：${recommendBand(result)}<br>
      学科匹配：${result.subjectFit.label} (${result.subjectFit.score}/100)<br>
      ${result.subjectFit.reasons.join("；")}<br>
      ${result.reason}
    </div>
    <div class="reason-box">
      <strong>${currentLanguage === "en" ? "Programme intro" : "專業簡介"}：</strong><br>
      ${item.programmeIntroZh}<br>
      <a class="course-link" href="${item.introUrl}" target="_blank" rel="noopener noreferrer">${currentLanguage === "en" ? "Open programme page" : "打開專業介紹頁面"}</a>
    </div>
    <div>
      <h3>${currentLanguage === "en" ? "Score Breakdown" : "計分過程"}</h3>
      ${result.steps.length ? `<ol class="calc-list">${result.steps.map((step) => `
        <li>${step.label}${step.actualSubject !== step.label ? ` (${step.actualSubject})` : ""}: ${step.rawPoints} × ${step.weight} = ${step.subtotal}</li>
      `).join("")}</ol>` : `<p class="fine-print">${result.reason}</p>`}
    </div>
    <div class="reason-box">
      <strong>${currentLanguage === "en" ? "Programme weights" : "專業權重"}：</strong><br>
      ${formulaSummary(item.formula)}<br>
      ${formulaDetail(item.formula)}
    </div>
    <div class="reason-box">
      <strong>${currentLanguage === "en" ? "Curriculum" : "未來課程"}：</strong><br>
      ${courseLink(item)}<br>
      <span class="fine-print">${currentLanguage === "en" ? "The link points to the official programme, curriculum or department page for curriculum structure, major requirements, study plans and electives." : "連結指向大學官方 programme / curriculum / department 頁面，用來核對課程結構、major requirements、study plan 和選修方向。"}</span>
    </div>
    <div class="reason-box">
      ${currentLanguage === "en" ? "Minimum requirements" : "最低要求"}：Chinese ${item.minimumRequirements.chinese}，English ${item.minimumRequirements.english}，Maths ${item.minimumRequirements.maths}，CSD Attained，Electives ${item.minimumRequirements.electivesRequired}
    </div>
    <div class="reason-box">
      ${currentLanguage === "en" ? "Data status" : "數據狀態"}：${item.dataStatus}<br>
      ${item.sourceNote}
    </div>
  `;
  ui.modal.showModal();
}

function programme(id, university, programmeCode, programmeName, faculty, lowerQuartile, median, upperQuartile, minimumRequirements, scoreFormula) {
  return {
    id,
    year: 2025,
    university,
    programmeCode,
    programmeName,
    programmeNameZh: PROGRAMME_NAMES_ZH[id] || programmeName,
    programmeIntroZh: PROGRAMME_INTROS_ZH[id] || "该专业介绍待补充。正式上线前应参考学友社、JUPAS 和大学官方 programme 页面整理中文简介。",
    faculty,
    minimumRequirements,
    formula: scoreFormula,
    scores2025: { lowerQuartile, median, upperQuartile },
    curriculumUrl: CURRICULUM_LINKS[id] || "#sources",
    introUrl: CURRICULUM_LINKS[id] || "#sources",
    dataStatus: "Sample data",
    sourceNote: "Demo placeholder. Replace with verified JUPAS and university admissions sources before production use.",
  };
}

function req(chinese, english, maths, electivesRequired, specificSubjects = []) {
  return {
    chinese,
    english,
    maths,
    csd: "Attained",
    electiveMin: 3,
    electivesRequired,
    specificSubjects,
  };
}

function formula(type, options = {}) {
  return { type, options, rules: [] };
}

function weightedBest(count, subjectWeights) {
  return {
    type: "weighted_best_subjects",
    options: {
      count,
      subjectWeights,
    },
    rules: [],
  };
}

function weighted(rules) {
  return { type: "weighted_subjects", options: {}, rules };
}

function sub(subject, weight) {
  return { subject, weight };
}

function best(subject, weight) {
  return { subject, weight };
}

function points(grade) {
  return gradePoints[grade] ?? 0;
}

function weightFor(subject, subjectWeights = {}) {
  const compactSubject = subject.replace(/\s+/g, "");
  return subjectWeights[subject] ?? subjectWeights[compactSubject] ?? 1;
}

function nextGrade(grade) {
  const ladder = ["U", "1", "2", "3", "4", "5", "5*", "5**"];
  const index = ladder.indexOf(grade);
  if (index < 0 || index === ladder.length - 1) return grade;
  return ladder[index + 1];
}

function round(value) {
  return Math.round(value * 10) / 10;
}

function formatGap(value) {
  if (value > 0) return `+${value}`;
  return `${value}`;
}

function safeScore(result) {
  return result.score ?? -999;
}

function safeGap(value) {
  return value ?? -999;
}

function countStatus(status) {
  return currentResults.filter((result) => result.status === status).length;
}

function unique(items) {
  return [...new Set(items)].sort();
}

function hasAny(items, candidates) {
  return candidates.some((candidate) => items.includes(candidate));
}

function statusClass(status) {
  return `status-${status.toLowerCase().replace(/\s+/g, "-")}`;
}

function fitMeter(subjectFit) {
  return `
    <div class="fit-meter" title="${subjectFit.reasons.join("；")}">
      <span class="fit-label">${subjectFit.score}%</span>
    </div>
  `;
}

function courseLink(programmeItem) {
  if (!programmeItem.curriculumUrl) return "-";
  return `<a class="course-link" href="${programmeItem.curriculumUrl}" target="_blank" rel="noopener noreferrer">${t("courseIntro")}</a>`;
}

function recommendBand(result) {
  if (!result.eligible) return currentLanguage === "en" ? "Do not apply" : "不建議填報";
  if (result.rankingStatus === "Reach") return t("bandReach");
  if (result.rankingStatus === "Safe") return t("bandSafe");
  if (result.rankingStatus === "Backup") return t("bandBackup");
  return t("bandNotRecommended");
}

function formulaSummary(scoreFormula) {
  if (scoreFormula.type === "weighted_subjects") {
    return "Programme-specific fixed weighted subjects";
  }
  if (scoreFormula.type === "weighted_best_subjects") {
    return `Weighted Best ${scoreFormula.options.count}`;
  }
  if (scoreFormula.type === "core_plus_best_electives") {
    return "Core + weighted best electives";
  }
  if (scoreFormula.type === "best_6") return "Best 6, equal weight";
  return "Best 5, equal weight";
}

function formulaDetail(scoreFormula) {
  if (scoreFormula.type === "weighted_subjects") {
    return scoreFormula.rules
      .map((rule) => `${rule.subject} × ${rule.weight}`)
      .join("；");
  }
  const subjectWeights = scoreFormula.options?.subjectWeights || {};
  const entries = Object.entries(subjectWeights);
  if (!entries.length) {
    return "没有指定科目加权，所有已计入科目默认 × 1。";
  }
  return entries
    .map(([subject, weight]) => `${subject} × ${weight}`)
    .join("；");
}

function normalizeSubject(subject) {
  return String(subject).replace(/\s+/g, "");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeCsv(value) {
  const text = String(value ?? "");
  if (/[",\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}
