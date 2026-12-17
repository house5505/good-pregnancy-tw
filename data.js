// 最後查核日期：2026-12-17（全部來源均經瀏覽器實地開啟官方網站驗證）
window.APP_META = {
  version: '5.0',
  verifiedDate: '2026-12-17',
  defaultDueDate: '2027-08-22', // 對應 2026-12-17 約 4~5 週，每位使用者可隨時修改
  defaultRemoteUrl: '', // 可填入發布到網路的 Google Sheets CSV 網址或遠端 JSON 網址
  userAreas: ['新屋', '楊梅', '中壢'],
  checklistEssentials: [
    '衛福部紙本「孕婦健康手冊（媽媽手冊）」',
    '孕媽咪本人身分證（或健保卡，多數門市限本人領）',
    '手機（裝好 LINE／各藥局 APP，並保持有網路）',
    '先拍好手冊「姓名頁＋預產期內頁」存手機，線上申請 30 秒搞定',
    '若要去媽媽餵領芬蘭箱：請開車並找家人陪同（84×79cm 無法放機車）'
  ],
  babySizeByWeek: [
    [4, '🌱 罌粟籽（約 2mm）'],
    [5, '✨ 芝麻粒（約 3mm）'],
    [6, '🫛 小扁豆（約 6mm）'],
    [7, '🫐 藍莓（約 1.3cm）'],
    [8, '🍇 覆盆子（約 1.6cm）'],
    [9, '🍒 櫻桃（約 2.3cm）'],
    [10, '🍓 草莓（約 3.1cm）'],
    [11, '🫒 無花果（約 4.1cm）'],
    [12, '🍋 萊姆（約 5.4cm）'],
    [14, '🍋 檸檬（約 8.7cm）'],
    [16, '🥑 酪梨（約 11.6cm）'],
    [18, '🫑 甜椒（約 14.2cm）'],
    [20, '🍌 香蕉（約 16.4cm）'],
    [24, '🌽 玉米（約 30cm）'],
    [28, '🍆 茄子（約 37.6cm）'],
    [32, '🥥 椰子（約 42.4cm）'],
    [36, '🍈 哈密瓜（約 47.4cm）'],
    [40, '🍉 小西瓜（約 51cm）']
  ],
  hospitalBagDefaults: [
    { id: 'bag-1', group: '🪪 必帶證件與金錢', text: '媽媽手冊、夫妻雙方身分證正本、健保卡' },
    { id: 'bag-2', group: '🪪 必帶證件與金錢', text: '提款卡／信用卡與少量現金（繳費＆停車場用）' },
    { id: 'bag-3', group: '🪪 必帶證件與金錢', text: '夫妻印章（辦理出生證明與後續補助備用）' },
    { id: 'bag-4', group: '👩 媽媽住院／待產用品', text: '產褥墊（看護墊）1 包 ＋ 產婦加長衛生棉／安睡褲' },
    { id: 'bag-5', group: '👩 媽媽住院／待產用品', text: '免洗內褲（高腰、買大 1～2 號，至少 10 件）' },
    { id: 'bag-6', group: '👩 媽媽住院／待產用品', text: '沖洗瓶（自然產會陰沖洗必備）＋ 衛生紙／濕紙巾' },
    { id: 'bag-7', group: '👩 媽媽住院／待產用品', text: '哺乳內衣、防溢乳墊、羊脂膏' },
    { id: 'bag-8', group: '👩 媽媽住院／待產用品', text: '保溫杯（附吸管）、拖鞋、出院寬鬆衣物與薄外套' },
    { id: 'bag-9', group: '👩 媽媽住院／待產用品', text: '手機長充電線（2 公尺最方便）＋ 行動電源' },
    { id: 'bag-10', group: '👶 寶寶出院用品', text: '新生兒紗布衣／蝴蝶衣 1 套 ＋ 包巾 1 條' },
    { id: 'bag-11', group: '👶 寶寶出院用品', text: '嬰兒提籃／安全汽車座椅（出院開車必裝！）' }
  ]
};

window.OFFERS_DATA = [
  // ======================== 1. 網友／Threads 爆推好康（新整合實測！） ========================
  {
    id: 'viral-grandma-feet',
    icon: '🦶',
    hot: true,
    title: '阿嬤的配方｜呵護雙腿好孕袋',
    subtitle: 'Threads 脆友必搶｜每月 5 號中午 12:00 限量 300 份',
    category: 'viral',
    categoryLabel: '網友爆推',
    stage: 'now_handbook',
    stageLabel: '每月 5 號中午 12:00 搶',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '2027-01-05',
    costBadge: '$0 免費',
    costLabel: '$0 免費領取（頁內無另收運費說明）',
    costType: 'free',
    valueHighlight: '台東紅烏龍黑足貼 3 雙',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'line',
    salesLabel: '純加官方 LINE@',
    validityStatus: 'verified_2027',
    validityLabel: '每月 5 號開放（下波 2027/01/05 12:00）',
    summary: 'Threads 與 Dcard 超高人氣孕媽咪舒緩足貼！每月 5 號中午 12:00 開放登記限量 300 份，免費領取「台東紅烏龍黑足貼 3 雙」，孕期腿部水腫超實用。',
    hiddenConditions: [
      '12 月名額已額滿，下波為 2027/01/05 中午 12:00 開搶，限量 300 份非常快額滿，建議提早設鬧鐘！',
      '須加入阿嬤的配方官方 LINE@（@grandmafeet）並透過 LINE 領取填表。'
    ],
    stores: [
      { name: '官方 LINE@ 線上登記領取', address: '每月 5 號中午 12:00 準時開搶' }
    ],
    links: [
      { label: '阿嬤的配方好孕袋活動頁', url: 'https://www.grandmatherapy.com/pages/happypregnancy' }
    ]
  },
  {
    id: 'viral-snowmilk',
    icon: '❄️',
    hot: true,
    title: '雪印 Snowmilk｜金鑽會員禮＋元氣身長尺',
    subtitle: 'Dcard／脆友大推｜雙重免費平信寄到家',
    category: 'viral',
    categoryLabel: '網友爆推',
    stage: 'now_handbook',
    stageLabel: '拿到手冊即可領',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '2027-06-30',
    costBadge: '$0 免運',
    costLabel: '$0（郵局平信免費寄送）',
    costType: 'free',
    valueHighlight: '葉酸體驗包＋85cm 可愛身高尺',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'line',
    salesLabel: '金鑽禮綁 LINE／身高尺免 LINE',
    validityStatus: 'verified_2027',
    validityLabel: '有效至 2027/06/30',
    summary: '兩個活動可同時免費拿：① 金鑽會員迎新禮送「雪印葉酸體驗包 2 日份＋LINE 點數 20 點」；② 免費索取「雪印元氣身長尺」（85×20cm，可量 60～140cm），免運平信寄到家！',
    hiddenConditions: [
      '金鑽會員禮須使用 LINE 快速登入並加雪印官方 LINE（@roa4299b），新增寶寶上傳媽媽手冊，約 4 週平信寄出。',
      '元氣身長尺免綁 LINE，直接填表上傳手冊（<=5MB），約 4～6 週平信寄出，每位寶寶限 1 份。'
    ],
    stores: [
      { name: '官網線上填單免運平信寄送', address: '兩個活動連結可分別申請' }
    ],
    links: [
      { label: '① 雪印金鑽會員禮（至 2027/6/30）', url: 'https://www.snowmilk.com.tw/Activity/Detail/66' },
      { label: '② 免費索取雪印元氣身長尺', url: 'https://www.snowmilk.com.tw/Activity/Detail/90' }
    ]
  },
  {
    id: 'viral-mamibuy',
    icon: '🎁',
    hot: true,
    title: '媽咪拜 MamiBuy｜300 份孕媽咪育兒箱抽獎',
    subtitle: '脆友熱推豪華抽獎箱｜本期至 2027/01/15 截止',
    category: 'viral',
    categoryLabel: '網友爆推',
    stage: 'now_handbook',
    stageLabel: '2027/01/15 前報名',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '2027-01-15',
    costBadge: '$0 抽獎',
    costLabel: '$0 免費抽獎（限量 300 位）',
    costType: 'free',
    valueHighlight: '7 樣組（船井魚油、益生菌、貝臣等）',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'line',
    salesLabel: '加FB社團＋2個LINE@（含行銷授權）',
    validityStatus: 'verified_2027',
    validityLabel: '2026/11/27～2027/01/15（1/20 公布）',
    summary: '本期抽出 300 位孕媽咪免費寄出 7 樣好禮：船井兒童 DHA 魚油、船井 2000 億益生菌、貝臣滋潤乳液、獅子寶寶護手霜、Dr.P 護墊、世華膠原蛋白 EX、晨淨浴廁消臭劑。',
    hiddenConditions: [
      '須製作並上傳「任務拼圖照」（加媽咪拜 FB 社團 Say Hi ＋ 加媽咪拜 LINE@ ＋ 加和和研 LINE@），拼圖錯誤會喪失資格。',
      '手冊預產期須晚於上傳日期且姓名與會員相符；報名視同授權媽咪拜與贊助廠商使用個資做母嬰行銷。'
    ],
    stores: [
      { name: '媽咪拜官網線上填表抽獎', address: '中獎後免費寄送到府' }
    ],
    links: [
      { label: '媽咪拜育兒箱活動主頁', url: 'https://mamibuy.com.tw/pregnancy/babypkg/' },
      { label: '直接前往本期報名表單', url: 'https://mamibuy.com.tw/Pregnancy/Babypkg/2026120101' }
    ]
  },
  {
    id: 'viral-momo-baby',
    icon: '🛍️',
    hot: true,
    title: 'momo 購物網｜嬰幼寵愛計畫（月月抽千元箱）',
    subtitle: '審核通過永久免登記月月抽＋現領尿布 9 折券',
    category: 'viral',
    categoryLabel: '網友爆推',
    stage: 'now_handbook',
    stageLabel: '拿到手冊立刻填',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '2026-12-31',
    costBadge: '$0 入會',
    costLabel: '$0 免費填問卷入會',
    costType: 'free',
    valueHighlight: '尿布 9 折券＋月抽 $3,458 禮箱',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'none',
    salesLabel: '無電訪（momo 會員）',
    validityStatus: 'verified_2026_12',
    validityLabel: '2026/12 活動有效・審核過永久享抽獎',
    summary: '填 7 題問卷並上傳媽媽手冊審核通過，立即領指定尿布 9 折券、滿額折 $100 券、指定品 85 折券，且「永久免登記」月月抽千元育兒大禮箱（10 組，含魚油、益生菌、尿布與濕巾）！',
    hiddenConditions: [
      '須先在 momo 網站設定完整帳密與會員中心收件資料，若未填地址導致退件不補發。',
      '第 6 題須上傳媽媽手冊（或寶寶手冊）照片；折價券須於 momo 消費達門檻方可使用。'
    ],
    stores: [
      { name: 'momo 購物網線上入會頁', address: '填完 7 題問卷即可享永久抽獎資格' }
    ],
    links: [
      { label: 'momo 嬰幼寵愛計畫入會頁', url: 'https://www.momoshop.com.tw/edm/cmmedm.jsp?lpn=O4EZI8PqzvC&n=1' }
    ]
  },
  {
    id: 'viral-funs',
    icon: '🥣',
    hot: false,
    title: '芳茲生技｜孕媽咪滴雞精＆燕窩 4 件試飲組',
    subtitle: '2026/11 最新更新｜4 款明星飲品一次試喝',
    category: 'viral',
    categoryLabel: '網友爆推',
    stage: 'now_handbook',
    stageLabel: '拿到手冊即可申請',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '處理費 $120',
    costLabel: '$120 人工處理費（含郵局掛號）',
    costType: 'conditional',
    valueHighlight: '滴雞精＋燕窩飲＋膠原＋卵磷脂各 1 包',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'line',
    salesLabel: '須加官方 LINE 回報匯款',
    validityStatus: 'ongoing',
    validityLabel: '官網 2026/11 更新進行中',
    summary: '憑媽媽手冊付 $120 人工處理費，一次試喝日月養生滴雞精、燕窩胜肽美妍飲、膠原蛋白、葉酸卵磷脂各 1 包（另官網提供免費線上媽媽教室，完課有報名禮與抽獎）。',
    hiddenConditions: [
      '填表後須於「3 個工作天內完成匯款」並至官方 LINE（@funs）回報匯款資訊，逾期視同放棄。',
      '採郵局掛號配送，若無人簽收退件重寄須「再付一次 $120」；1 年內每人限領 1 次。'
    ],
    stores: [
      { name: '官網填表掛號宅配 或 芳茲直營門市自取', address: '申請後 3 工作天內匯款核對' }
    ],
    links: [
      { label: '芳茲孕媽咪 $120 試飲申請頁', url: 'https://www.fun-s.com.tw/pages/mombabyexhibition-page' },
      { label: '芳茲免費線上媽媽教室', url: 'https://www.fun-s.com.tw/pages/mom-classroom' }
    ]
  },
  {
    id: 'viral-taoyuan-parking-toys',
    icon: '🅿️',
    hot: true,
    title: '桃園隱藏福利｜粉紅孕婦停車證＆親子館免費借玩具',
    subtitle: '桃園交通局 2026/08 確認｜停婦幼車格必看蓋章防罰',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'now_handbook',
    stageLabel: '拿到手冊立刻檢查',
    minWeek: 6,
    maxWeek: 60,
    deadlineDate: '',
    costBadge: '$0 免費',
    costLabel: '$0 免費（漏蓋章小心遭檢舉）',
    costType: 'free',
    valueHighlight: '婦幼專用停車格＋0 元借玩具',
    cashValue: 0,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷（市府服務）',
    validityStatus: 'verified_2027',
    validityLabel: '交通局 2026/08/20 最新確認有效',
    summary: '① 媽媽手冊內附粉紅孕婦停車識別證，全台公共停車場婦幼車格優先停！② 寶寶出生後，桃園各區親子館提供免費教玩具與圖書外借（0 元省下大筆玩具費）。',
    hiddenConditions: [
      '拿到媽媽手冊當下，請立刻檢查院所有沒有在粉紅停車證上蓋章！若漏蓋可帶手冊至桃園市府 1 樓或 9 處開單服務據點免費補蓋（遭檢舉也可憑手冊申請撤銷）。',
      '婦幼車格限「載有孕婦或 6 歲以下兒童」車輛停放；桃園親子館線上借玩具規則因育兒網 API 暫時異常，細節待確認。'
    ],
    stores: [
      { name: '桃園市府 1 樓綜合服務櫃台／9 處開單服務據點', address: '桃園市桃園區縣府路1號（漏蓋章免費補蓋）' }
    ],
    links: [
      { label: '桃園交通局停車證蓋章 Q&A', url: 'https://traffic.tycg.gov.tw/businessD/faq/upt.aspx?p0=48419&uid=0&cid2=0&con=1' },
      { label: '桃園親子館教玩具外借公告', url: 'https://dowcd.tycg.gov.tw/News_Content.aspx?n=16423&s=1178233' }
    ]
  },

  // ======================== 2. 政府補助與桃園好孕福利 ========================
  {
    id: 'gov-taoyuan-car',
    icon: '🚕',
    hot: true,
    title: '桃園「一生好運卡／好孕專車」',
    subtitle: '桃園市政府婦幼發展局｜拿到手冊立刻線上辦',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'now_handbook',
    stageLabel: '拿到手冊立刻辦',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '補助 $9,000',
    costLabel: '$0 申辦（單趟超額自付）',
    costType: 'free',
    valueHighlight: '乘車補助 $9,000（效期至產後 1 年）',
    cashValue: 9000,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷',
    validityStatus: 'verified_2027',
    validityLabel: '現行續行（115/12/9 最新QA）',
    summary: '每次懷孕補助 9,000 點（等值 $9,000），單趟最高折抵 $250，效期至預產期次日起算 1 年（產後回診、寶寶打疫苗都能搭）。可預約附兒童安全座椅專車（服務費市府吸收）。',
    hiddenConditions: [
      '新申請時務必同時勾選「配偶註記」免費！若領卡後 2027 年才補辦配偶註記須收工本費 $125。',
      '卡片兼悠遊卡功能，自費零錢包餘額若變負值會鎖卡、無法扣好孕點數。',
      '單趟超過 $250 須自付差額；付現金無法事後折抵；同車當日限刷 2 次且間隔需大於 10 分鐘。',
      '日後若遷出桃園市，未使用點數於次月 1 日起失效；補件限 14 日曆天內。'
    ],
    stores: [
      { name: '桃園育兒資源網（全面線上申辦，免跑臨櫃）', address: '線上申請＋郵寄到家（5 工作日內寄出）' }
    ],
    links: [
      { label: '線上申請入口（桃園育兒資源網）', url: 'https://babycare.tycg.gov.tw/#/pregnant-car' },
      { label: '婦幼發展局好孕專車專區', url: 'https://dowcd.tycg.gov.tw/News.aspx?n=18052&sms=18808' },
      { label: '最新 Q&A（115/12/9 更新）', url: 'https://dowcd.tycg.gov.tw/News_Content.aspx?n=18052&s=1557259' }
    ]
  },
  {
    id: 'gov-hpa-prenatal',
    icon: '🩺',
    hot: false,
    title: '中央公費產檢 14 次＋3 次超音波＋3 大篩檢',
    subtitle: '衛福部國民健康署｜帶手冊＋健保卡免申請',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'now_handbook',
    stageLabel: '整個孕期（8～40 週）',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '免部分負擔',
    costLabel: '免部分負擔（須自付掛號費約 $100~$300）',
    costType: 'free',
    valueHighlight: '14 次產檢＋3 次超音波＋3 篩檢',
    cashValue: 0,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷',
    validityStatus: 'verified_2027',
    validityLabel: '2027/1/1 新版注意事項生效',
    summary: '全孕期 14 次公費產檢、3 次免費超音波（8–16週、20週、32週後），外加 24–28 週貧血與妊娠糖尿病篩檢、35–37 週乙型鏈球菌篩檢（每案補助 $500）。',
    hiddenConditions: [
      '依法免收診察費與部分負擔，但各醫院／診所自訂「掛號費」仍須自付。',
      '超出 14 次產檢或 3 次超音波且非醫療必要須自費；24–28 週喝糖水篩檢前須空腹禁食 8 小時。'
    ],
    stores: [
      { name: '全台健保特約產檢醫療院所', address: '攜帶「孕婦健康手冊」與健保卡直接受檢' }
    ],
    links: [
      { label: '公費產檢項目與補助表', url: 'https://www.hpa.gov.tw/Pages/List.aspx?nodeid=194' },
      { label: '乙型鏈球菌篩檢補助', url: 'https://www.hpa.gov.tw/Pages/List.aspx?nodeid=196' }
    ]
  },
  {
    id: 'gov-taoyuan-screen',
    icon: '🧬',
    hot: false,
    title: '桃園唐氏症／NIPT ＆ SMA 篩檢補助',
    subtitle: '桃園市婦女健康整合型計畫（2027–2028 已確認續辦）',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'week_12',
    stageLabel: '孕早期～中期（11～20 週）',
    minWeek: 11,
    maxWeek: 22,
    deadlineDate: '',
    costBadge: '省 $3,200',
    costLabel: '自付掛號費＋檢驗差額',
    costType: 'free',
    valueHighlight: '唐篩/NIPT 補 $2,200＋SMA 補 $1,000',
    cashValue: 3200,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷',
    validityStatus: 'verified_2027',
    validityLabel: '2027–2028（116–117年）已公告續辦',
    summary: '① 第一／二孕期母血唐篩或 NIPT 三擇一最高補助 $2,200（雙胞胎最高 $2,800）；② 成人 SMA 基因篩檢終身補助 1 次 $1,000。現場直接扣除補助差額。',
    hiddenConditions: [
      '唐氏症／NIPT 僅限「孕婦本人設籍桃園市」（僅先生設籍桃園不予補助！）；SMA 則配偶設籍亦可。',
      '必須至桃園市合約醫療院所現場直接減免，絕對不能在外縣市自費後拿收據事後補申請。',
      '不含掛號費，NIPT／SMA 超過補助上限的價差須自付；年度經費用罄為止。'
    ],
    stores: [
      { name: '桃園市婦幼發展局公告合約醫療院所', address: '請於官網確認合約院所名單後前往' }
    ],
    links: [
      { label: '健康幸福家庭補助＆合約院所', url: 'https://dowcd.tycg.gov.tw/News.aspx?n=16976&sms=18484' },
      { label: '2027–2028 婦女健康整合計畫公告', url: 'https://dowcd.tycg.gov.tw/News_Content.aspx?n=16342&s=2012781' }
    ]
  },
  {
    id: 'gov-taoyuan-tcm',
    icon: '🌿',
    hot: false,
    title: '桃園中醫孕期養胎調理（2027 新增產後支持）',
    subtitle: '桃園市婦女健康整合型計畫（2027–2028 已確認續辦）',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'week_12',
    stageLabel: '孕期中（每胎 2 次）',
    minWeek: 8,
    maxWeek: 38,
    deadlineDate: '',
    costBadge: '補助 $2,400',
    costLabel: '自付院所掛號費＆診察費',
    costType: 'free',
    valueHighlight: '孕期 2 次×$1,200（產後另增 4 次）',
    cashValue: 2400,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷',
    validityStatus: 'verified_2027',
    validityLabel: '2027–2028 續辦並新增產後項目',
    summary: '每胎享有 2 次中醫養胎調理（每次補助 $1,200、看診至少 30 分鐘，含四診體質分析、飲食與穴位指導）；2027 年另新增「中醫產後身心健康支持」每次 $1,200、上限 4 次。',
    hiddenConditions: [
      '須先上「桃園網路e指通」線上申請，等審核 5～7 個工作天拿到通過通知才能看診。',
      '僅限孕婦本人設籍桃園市，且須預約合約院所「公告名單內之合格中醫師」，兩次調理須間隔至少 28 天。'
    ],
    stores: [
      { name: '桃園市合約中醫院所（合格醫師門診）', address: '先於桃園網路e指通審核通過再預約' }
    ],
    links: [
      { label: '桃園網路e指通（線上申請）', url: 'https://e-services.tycg.gov.tw/' },
      { label: '中醫養胎計畫與合約院所', url: 'https://dowcd.tycg.gov.tw/News.aspx?n=16976&sms=18484' }
    ]
  },
  {
    id: 'gov-amnio',
    icon: '🔬',
    hot: false,
    title: '中央＋桃園羊膜穿刺（產前遺傳診斷）補助',
    subtitle: '國健署 2026/7/1 已調升至 $7,000＋桃園另補 $2,000',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'week_16',
    stageLabel: '高風險／滿 34 歲（16～20 週）',
    minWeek: 16,
    maxWeek: 22,
    deadlineDate: '',
    costBadge: '最高省 $9,000',
    costLabel: '現場扣除補助，超出差額自付',
    costType: 'free',
    valueHighlight: '中央 $7,000＋桃園 $2,000',
    cashValue: 0,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷',
    validityStatus: 'verified_2027',
    validityLabel: '2026/7/1 新制調升＋2027 桃園續辦',
    summary: '符合 34 歲以上或血清／超音波／遺傳高風險條件者，國健署最高補助由 $5,000 調升至 $7,000（低收／資源不足區另減免採檢費 $3,500），設籍桃園市再加碼補助 $2,000。',
    hiddenConditions: [
      '僅限 34 歲以上或符合高風險條件之孕婦；須送國健署指定檢驗機構並於現場直接扣除。',
      '2027 起明訂中央與桃園合計不得超過院所實際收費；桃園加碼限孕婦本人設籍桃園＋合約院所。'
    ],
    stores: [
      { name: '桃園合約產檢院所（送國健署指定機構）', address: '由產檢醫師協助填表直接扣抵' }
    ],
    links: [
      { label: '國健署調升至 $7,000 官方公告', url: 'https://www.hpa.gov.tw/Pages/Detail.aspx?nodeid=5020&pid=20161' },
      { label: '產前遺傳診斷對象與辦法', url: 'https://www.hpa.gov.tw/Pages/Detail.aspx?nodeid=604&pid=1072' }
    ]
  },
  {
    id: 'gov-taoyuan-vaccine',
    icon: '💉',
    hot: false,
    title: '桃園孕婦自費疫苗補助（Tdap 百日咳／RSV）',
    subtitle: '桃園市婦女健康整合型計畫（2027 起 Tdap 放寬至 27 週）',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'week_24_36',
    stageLabel: '孕後期（27～36 週）',
    minWeek: 27,
    maxWeek: 36,
    deadlineDate: '',
    costBadge: '省 $3,600+',
    costLabel: '自付掛號費＋疫苗價差',
    costType: 'free',
    valueHighlight: 'Tdap $1,800＋RSV $1,800~$7,680',
    cashValue: 3600,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷',
    validityStatus: 'verified_2027',
    validityLabel: '2027–2028 已公告續辦',
    summary: '① Tdap 百日咳疫苗最高補助 $1,800（2027/1/1 起放寬為 27～36 週）；② RSV 疫苗（28～36 週）第 1 胎補助 $1,800、第 2 胎 $4,000、第 3 胎起最高 $7,680。',
    hiddenConditions: [
      '僅限孕婦本人設籍桃園市＋桃園合約院所現場折抵（不可拿外縣市收據補申請）。',
      'RSV 疫苗接種前須「至少已有 4 次產檢紀錄」（當日產檢可計次）；不含掛號費與疫苗價差。'
    ],
    stores: [
      { name: '桃園市合約產檢醫療院所', address: '於 27～36 週產檢時確認院所是否為合約院所' }
    ],
    links: [
      { label: '孕婦自費疫苗補助專區', url: 'https://dowcd.tycg.gov.tw/News_Content.aspx?n=24948&s=1599942' },
      { label: '2027–2028 新制計畫書公告', url: 'https://dowcd.tycg.gov.tw/News_Content.aspx?n=16342&s=2012781' }
    ]
  },
  {
    id: 'gov-central-100k',
    icon: '💰',
    hot: true,
    title: '中央生育給付＋生育補助補足 $100,000',
    subtitle: '勞動部勞保局｜2026/1/1 新制全面適用 2027',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'postpartum',
    stageLabel: '產後申請（報戶口一站式）',
    minWeek: 40,
    maxWeek: 60,
    deadlineDate: '',
    costBadge: '現金 $10萬',
    costLabel: '$0（免另填表，合併發給）',
    costType: 'free',
    valueHighlight: '保底現金 $100,000（雙胞胎 20 萬）',
    cashValue: 100000,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷',
    validityStatus: 'verified_2027',
    validityLabel: '2026/1/1 起實施，2027 適用',
    summary: '勞保、國保、農保（女性本人）及無社會保險之我國籍新生兒生母，每胎保底合計發給 $100,000（雙胞胎 20 萬）。即使勞保加保未滿 280 日分娩（未滿 181 日早產）也照樣可領 $100,000！',
    hiddenConditions: [
      '可與桃園市生育津貼 $30,000 同時領取！僅各類中央社會保險間限擇一。',
      '欠費避雷：國保若欠費大於 $42,206，連政府補助 $57,794 也整筆不核發！產前務必確認無欠費。',
      '男性農保幫配偶請領只發 $61,200 無加給，請由女方本人請領才足 10 萬。分娩次日起 5 年內有效。'
    ],
    stores: [
      { name: '戶政事務所一站式通報 或 勞保局 e 化線上申辦', address: '報戶口時攜帶本人存摺帳號一次辦好' }
    ],
    links: [
      { label: '勞保局「勞工生育補助」專區', url: 'https://www.bli.gov.tw/0109618.html' },
      { label: '國保暨無保別者 10 萬補助說明', url: 'https://www.bli.gov.tw/0016965.html' }
    ]
  },
  {
    id: 'gov-taoyuan-birth',
    icon: '🧧',
    hot: false,
    title: '桃園市生育津貼（第 1 胎 3 萬起）',
    subtitle: '桃園市政府婦幼發展局｜報戶口臨櫃／線上辦',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'postpartum',
    stageLabel: '產後申請（出生 6 個月內）',
    minWeek: 40,
    maxWeek: 60,
    deadlineDate: '',
    costBadge: '現金 $3萬起',
    costLabel: '$0（次月 15 日入帳）',
    costType: 'free',
    valueHighlight: '1胎 3 萬／2胎 4 萬／3胎 5 萬',
    cashValue: 30000,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷',
    validityStatus: 'verified_2027',
    validityLabel: '現行適用（2027 無變動）',
    summary: '第 1 胎 $30,000、第 2 胎 $40,000、第 3 胎起 $50,000；多胞胎每名另加碼 $10,000（雙胞胎首胎共領 $90,000）。與中央 10 萬元可同時領！',
    hiddenConditions: [
      '父母一方須設籍桃園滿 1 年（或設籍桃園滿 10 個月合併基北北桃滿 1 年；或出生前已設籍、出生後持續累計滿 1 年，須於滿 1 年次日起 2 個月內申請）。',
      '申請時父母一方及新生兒戶籍均須仍在桃園市未遷出；逾期視同放棄。'
    ],
    stores: [
      { name: '新屋／楊梅／中壢區戶政事務所 或 桃園網路e指通', address: '辦理新生兒出生登記時一併申請' }
    ],
    links: [
      { label: '桃園市生育津貼官方說明', url: 'https://dowcd.tycg.gov.tw/News_Content.aspx?n=16422&s=1178219' },
      { label: '桃園育兒資源網生育津貼頁', url: 'https://babycare.tycg.gov.tw/#/welfare-detail/5b4de80f-c558-4425-b3d1-b6f5a5159c75' }
    ]
  },
  {
    id: 'gov-taoyuan-childcare',
    icon: '🍼',
    hot: false,
    title: '育兒津貼 OR 桃園友善托育 2.0（2027 加碼）',
    subtitle: '桃園市府 2026/12/15 修正 2027 新額度，全額吸收漲幅',
    category: 'gov',
    categoryLabel: '政府補助',
    stage: 'postpartum',
    stageLabel: '產後每月領（0～未滿 3 歲）',
    minWeek: 40,
    maxWeek: 60,
    deadlineDate: '',
    costBadge: '月補 $18,500',
    costLabel: '二選一（送托第 1 胎自付約 $2,000~$3,500）',
    costType: 'free',
    valueHighlight: '育兒 $5,000起／托育最高 $22,000',
    cashValue: 0,
    areas: ['新屋', '楊梅', '中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '零推銷',
    validityStatus: 'verified_2027',
    validityLabel: '2027/1/1 最新加碼已於 2026/12/15 公告',
    summary: '自己帶領育兒津貼 $5,000～$7,000/月（無排富、可併領育嬰留停津貼）。2027 起送桃園準公共托嬰中心補助升至 $18,500（市加碼 $5,500、自付約 $3,500）；準公共保母補助升至 $15,000（市加碼 $2,000、自付約 $3,000）；第 3 胎起自付 $0！',
    hiddenConditions: [
      '桃園友善托育加碼限「父母一方與幼兒皆設籍桃園」且送托桃園合作準公共單位。',
      '須於送托起「15 日內」備齊文件送件（逾期從收件日算起會少領）；加碼款於次月底入帳。'
    ],
    stores: [
      { name: '區公所社會課／托嬰中心／居家托育服務中心', address: '育兒津貼與托育補助不可同時請領' }
    ],
    links: [
      { label: '友善托育 2.0 最新 2027 附表', url: 'https://dowcd.tycg.gov.tw/News_Content.aspx?n=16424&s=1445552' },
      { label: '2027 漲價 $1,000 市府全額吸收公告', url: 'https://dowcd.tycg.gov.tw/News_Content.aspx?n=16345&s=2016390' },
      { label: '0–2 歲育兒津貼線上申請', url: 'https://twbaby.sfaa.gov.tw/home/main' }
    ]
  },

  // ======================== 3. 藥局與母嬰門市媽媽禮 ========================
  {
    id: 'store-greattree',
    icon: '🌳',
    hot: true,
    title: '大樹藥局 — 孕媽咪賀禮',
    subtitle: '新屋中山／楊梅 4 家獨立門市就能領，最方便！',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'week_16',
    stageLabel: '懷孕滿 16 週起',
    minWeek: 16,
    maxWeek: 40,
    deadlineDate: '2026-12-31',
    costBadge: '$0 免消費',
    costLabel: '$0 免消費（滿 $399 才多送大禮包）',
    costType: 'free',
    valueHighlight: '海藻鈣／吸水棉 2 選 1＋$300 券',
    cashValue: 0,
    areas: ['新屋', '楊梅', '中壢'],
    salesLevel: 'line',
    salesLabel: 'APP會員＋LINE推播',
    validityStatus: 'verified_2026_12',
    validityLabel: '2026/12 有效・2027 滿16週再確認',
    summary: '第 1 重免消費領好禮 2 選 1（2026/12 為海藻孕婦鈣 2.0 30錠 或 蘇菲吸水淨爽棉）＋$300 折價券＋阿卡將 $100 券。第 2 重當下可積點商品滿 $399 再送媽咪大禮包。',
    hiddenConditions: [
      '須先下載大樹藥局 APP 完成會員認證並出示核銷條碼；現場會在手冊蓋章。',
      '複合門市不適用！中壢的「大樹全家 龍樹店」與「大樹大全聯青埔／中壢店」不能領，請去一般獨立門市。',
      '2026/12 官網已無網路舊文寫的「全館嬰兒用品 88 折」；部分贈品門市會拆封剪標。'
    ],
    stores: [
      { name: '新屋中山店', address: '桃園市新屋區中山路324號', phone: '03-4971232' },
      { name: '楊梅文化店', address: '桃園市楊梅區文化街275號', phone: '03-4821292' },
      { name: '楊梅新農店', address: '桃園市楊梅區新農街509號', phone: '03-4756776' },
      { name: '楊梅大成店', address: '桃園市楊梅區大成路148號', phone: '03-4880776' },
      { name: '楊梅埔心店', address: '桃園市楊梅區永美路225號', phone: '03-4311539' },
      { name: '中壢中正店（及多間獨立門市）', address: '桃園市中壢區中正路363-365號', phone: '03-4014100' }
    ],
    links: [
      { label: '大樹藥局最新優惠活動頁', url: 'https://www.greattree.com.tw/promotions' },
      { label: '大樹藥局官方門市查詢', url: 'https://www.greattree.com.tw/stores' }
    ]
  },
  {
    id: 'store-lesenphants',
    icon: '🐘',
    hot: false,
    title: '麗嬰房 Les Enphants — 寵兒入會禮',
    subtitle: '中壢 SOGO 6F 正櫃｜無週數下限，拿手冊就可領',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'now_handbook',
    stageLabel: '拿到手冊即可領',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '$0 免消費',
    costLabel: '$0 免消費（另可 $99 加購純棉包屁衣）',
    costType: 'free',
    valueHighlight: '推車提袋＋$12,000 育兒金',
    cashValue: 0,
    areas: ['中壢'],
    salesLevel: 'line',
    salesLabel: '官方LINE＋簡訊認證',
    validityStatus: 'verified_2026_12',
    validityLabel: '2026 公告・2027 跨年後待確認',
    summary: '孕媽咪本人憑手冊免費領取「推車提袋（保溫袋）」＋$12,000 電子育兒金；另享 $99 加購純棉包屁衣（原價 $480）、首購內著兩件 75 折。',
    hiddenConditions: [
      '楊梅大成路門市已撤出官網名單！桃園中壢請直接去「中壢 SOGO 6F」別白跑楊梅。',
      '須加官方 LINE 綁會員並完成手機簡訊認證；限本人親領、不開放電話預訂。',
      '$12,000 育兒金為「$150 × 80 張、滿 $1,000 折 1 張」，尿布、奶粉、保健品與多數熱門品牌皆不適用。'
    ],
    stores: [
      { name: '桃園中壢 SOGO 專櫃（推薦）', address: '桃園市中壢區元化路357號6樓', phone: '03-4259312' },
      { name: '桃園華泰暢貨（Outlet，先致電問庫存）', address: '桃園市中壢區春德路189號一期158櫃', phone: '03-2870973' }
    ],
    links: [
      { label: '麗嬰房寵兒俱樂部官網', url: 'https://www.lesenphants.com.tw/lesenphants' },
      { label: '中壢 SOGO 專櫃資訊', url: 'https://www.lesenphants.com.tw/store/%20lesenphants-2160' }
    ]
  },
  {
    id: 'store-mamaway',
    icon: '📦',
    hot: false,
    title: '媽媽餵 Mamaway — 免費芬蘭嬰兒箱',
    subtitle: '中壢元化／大江 2F｜注意：有現場衛教介紹＆須開車載',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'now_handbook',
    stageLabel: '拿到手冊即可領',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '$0 免消費',
    costLabel: '$0 免消費（當日床墊加購 $699 選配）',
    costType: 'free',
    valueHighlight: '免費芬蘭嬰兒箱＋$500 券',
    cashValue: 0,
    areas: ['中壢'],
    salesLevel: 'onsite',
    salesLabel: '現場店員衛教＋推銷床墊',
    validityStatus: 'verified_2026_12',
    validityLabel: '2026 公告・2027 待確認',
    summary: '憑媽媽手冊與證件免費換 1 組芬蘭嬰兒箱（可當新生兒小床或收納箱），綁定 LINE 再送 $500 購物金；領箱當日可選擇是否以 $699 加購專用抗菌床墊。',
    hiddenConditions: [
      '現場須完成「寶寶睡眠安全教戰訓練」（店員 1 對 1 約 5–10 分鐘介紹並會順帶推薦 $699 床墊），介意現場推銷可斟酌略過或堅定婉拒。',
      '攤平尺寸 84×79cm、重 2.1kg 且不可寄放門市，機車放不下，強烈建議開車去大江 2F（免費停車）載回！',
      '限孕媽咪本人產前領取，不可代領；手冊第 1–2 頁會蓋章。'
    ],
    stores: [
      { name: '桃園大江購物中心（免費停車最推薦）', address: '桃園市中壢區中園路二段501號2樓', phone: '03-4680598' },
      { name: '中壢元化門市（近中壢 SOGO）', address: '桃園市中壢區元化路270號1樓', phone: '03-4277072' }
    ],
    links: [
      { label: '媽媽餵芬蘭箱兌換官方頁', url: 'https://www.mamaway.com.tw/webpage/6/' },
      { label: '媽媽餵全台門市查詢', url: 'https://www.mamaway.com.tw/store/' }
    ]
  },
  {
    id: 'store-chick',
    icon: '☁️',
    hot: false,
    title: '奇哥 Chick — 雲朵豆趣安撫巾來店禮',
    subtitle: '中壢 SOGO 6F／大江 2F｜務必先上網報名審核！',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'week_12',
    stageLabel: '懷孕滿 3 個月起',
    minWeek: 12,
    maxWeek: 40,
    deadlineDate: '2026-12-31',
    costBadge: '$0 須先報名',
    costLabel: '$0 免消費（限先線上報名審核通過）',
    costType: 'free',
    valueHighlight: '雲朵豆趣安撫巾（市值 $300）',
    cashValue: 0,
    areas: ['中壢'],
    salesLevel: 'line',
    salesLabel: '官網會員＋門市LINE問庫存',
    validityStatus: 'verified_2026_12',
    validityLabel: '目前只到 2026/12/31・2027 待確認',
    summary: '懷孕滿 3 個月以上線上報名上傳手冊審核通過，本人持通知信與手冊至直營正櫃免費換雲朵豆趣安撫巾 1 份（另有滿 $3,500 首購媽媽禮，兩者不同）。',
    hiddenConditions: [
      '千萬別沒報名直接去！官網明定「現場報名須單筆消費滿 $3,500」才送安撫巾。',
      '線上審核須 5～10 個工作天，缺件不能補件須重報；領前須先加指定門市 LINE@ 確認庫存。',
      '目前活動只公告至 2026/12/31，滿 3 個月前請先點官網確認 2027 是否續辦。'
    ],
    stores: [
      { name: '遠東 SOGO 中壢店（與麗嬰房同層）', address: '桃園市中壢區元化路357號6樓', phone: '03-4272223' },
      { name: '大江購物中心 2F（與媽媽餵同層）', address: '桃園市中壢區中園路二段509號2樓', phone: '03-4680597' }
    ],
    links: [
      { label: '奇哥孕媽咪來店禮報名頁', url: 'https://www.chick.com.tw/event-detail/3/48/63' },
      { label: '奇哥活動總覽（查 2027 新公告）', url: 'https://www.chick.com.tw/event/' }
    ]
  },
  {
    id: 'store-yourchance',
    icon: '💊',
    hot: false,
    title: '佑全保健藥妝 — 媽咪大禮包',
    subtitle: '楊梅環南路就有店｜買個小日用品就能順手換',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'now_handbook',
    stageLabel: '拿到手冊即可領',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '不限金額消費',
    costLabel: '當日不限金額消費（約 $10~$50 即可）',
    costType: 'under100',
    valueHighlight: '媽咪大禮包 1 份（免綁 LINE）',
    cashValue: 0,
    areas: ['楊梅', '中壢'],
    salesLevel: 'none',
    salesLabel: '免綁LINE（辦會員卡）',
    validityStatus: 'ongoing',
    validityLabel: '每月更新常態（最新 2026/12）',
    summary: '無週數下限！憑媽媽手冊登錄預產期＋當日不限金額消費發票 1 張，即可免費領媽咪大禮包 1 份（預產期前 30 天～後 60 天還可再領寶寶見面禮 $50 抵用券）。',
    hiddenConditions: [
      '須申辦佑全藥品會員卡（年滿 18 歲），官網規則未強制綁定 LINE，無推銷壓力！',
      '贈品依各分店現場實物為主，建議平時順路買衛生紙／濕紙巾一起換。'
    ],
    stores: [
      { name: '楊梅環南藥局', address: '桃園市楊梅區環南路18、20、22、26號', phone: '03-4884938' },
      { name: '中壢中山藥局', address: '桃園市中壢區中山東路二段27號', phone: '03-4385373' },
      { name: '中壢民權藥局', address: '桃園市中壢區民權路326、328號', phone: '03-4014961' },
      { name: '中壢中正店', address: '桃園市中壢區中正路108號', phone: '03-2807899' }
    ],
    links: [
      { label: '媽咪寶寶專屬優惠規則', url: 'https://www.yourchance.com.tw/index.php?lang=cht&option=module&task=pageinfo&id=41' },
      { label: '每月媽咪寶寶專區列表', url: 'https://www.yourchance.com.tw/index.php?lang=cht&option=module&task=showlist&id=992' }
    ]
  },
  {
    id: 'store-norbelbaby',
    icon: '🧸',
    hot: false,
    title: '丁丁藥局 — 孕媽咪暖心賀禮',
    subtitle: '楊梅店就有！官網已明文公告 2027 年遞推規則',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'due_minus_3m',
    stageLabel: '預產期前 3 個月當月',
    minWeek: 26,
    maxWeek: 31,
    deadlineDate: '',
    costBadge: '滿 $299 換',
    costLabel: '消費指定嬰兒用品滿 $299',
    costType: 'conditional',
    valueHighlight: '價值 $1,180 暖心賀禮',
    cashValue: 0,
    areas: ['楊梅', '中壢'],
    salesLevel: 'none',
    salesLabel: '入丁丁會員（無強迫電訪）',
    validityStatus: 'verified_2027',
    validityLabel: '官網已明文公告 2027 遞推月份',
    summary: '預產期往前推 3 個月的「當月」來店消費指定嬰兒用品滿 $299，送價值 $1,180 賀禮（2026/12 範例：植英房/BENNY 棉紡品 $700 內任選或奶粉盒＋小獅王奶嘴帶＋安撫奶嘴＋搓澡巾等），適合買待產耗品順路換！',
    hiddenConditions: [
      '消費滿 $299「不含奶粉、紙尿褲、濕巾」！買奶瓶、紗布衣、防溢乳墊、清潔用品才算。',
      '嚴格限「預產期往前推 3 個月的當月」兌換（如預產期 2027/8 → 限 2027/5 領），錯過就得等產後改用寶寶手冊領。'
    ],
    stores: [
      { name: '楊梅店', address: '桃園市楊梅區中山北路二段227號', phone: '03-4815486' },
      { name: '中壢延平店', address: '桃園市中壢區延平路312號1樓', phone: '03-4279931' },
      { name: '中壢內壢店', address: '桃園市中壢區環中東路325號1樓', phone: '03-4535351' },
      { name: '中壢民族店', address: '桃園市中壢區五福里民族路190號', phone: '03-2813358' },
      { name: '中壢青埔店', address: '桃園市中壢區高鐵南路二段200號1樓', phone: '03-3810272' }
    ],
    links: [
      { label: '丁丁孕媽咪賀禮規則公告', url: 'https://norbelbaby.cyberbiz.co/zh-TW/blogs/%E9%96%80%E5%B8%82%E6%B6%88%E6%81%AF/12%E6%9C%88-%E5%AD%95%E5%AA%BD%E5%92%AA-%E5%AF%B6%E8%B2%9D%E8%B3%80%E7%A6%AE' },
      { label: '丁丁全國門市查詢', url: 'https://www.norbelbaby.com.tw/EDUPortal/brand/stores/' }
    ]
  },
  {
    id: 'store-medfirst',
    icon: '🏥',
    hot: false,
    title: '杏一醫療用品 — 孕媽咪杏福禮（自費首購組）',
    subtitle: '新屋桃醫／楊梅 3 店｜已改為 $199 購買制',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'now_handbook',
    stageLabel: '拿到手冊即可（選購）',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '自費 $199',
    costLabel: '$199 首購限定價（非免費！）',
    costType: 'conditional',
    valueHighlight: '7 項組（私密露＋益生菌＋口罩等）',
    cashValue: 0,
    areas: ['新屋', '楊梅', '中壢'],
    salesLevel: 'line',
    salesLabel: '領券須綁APP＋LINE@',
    validityStatus: 'ongoing',
    validityLabel: '官網現行上架中（未標截止日）',
    summary: '憑媽媽手冊以 $199 購買 7 件組（Abena 私密潔浴露 200ml、益生菌 6 入、口罩 5 入、濕巾 10 抽、牙膏、紐科瑞營養飲 1 罐、美強生小方巾）。超過 $100 預算，剛好想要裡面東西再買即可。',
    hiddenConditions: [
      '不是網傳的「消費滿 $99 免費送」！已改為直接花 $199 購買，現場會在手冊蓋章。',
      '若要加領千元優惠券，須額外綁定杏一 APP＋LINE@ 並輸入代碼 990119369。'
    ],
    stores: [
      { name: '桃醫新屋院外店', address: '桃園市新屋區中華路180號與180-1號', phone: '03-4971961' },
      { name: '楊梅天成院前店', address: '桃園市楊梅區中山北路一段350號', phone: '03-4750260' },
      { name: '楊梅天成店', address: '桃園市楊梅區環東路437號1樓', phone: '03-4787740' },
      { name: '楊梅梅獅店', address: '桃園市楊梅區梅獅路二段6號', phone: '03-4812001' },
      { name: '中壢環北店（及天晟、長榮店）', address: '桃園市中壢區環北路3號及5號', phone: '03-4910617' }
    ],
    links: [
      { label: '杏一孕媽咪杏福禮官方頁', url: 'https://www.medfirst.com.tw/page/momgift' },
      { label: '杏一全台門市查詢', url: 'https://www.medfirst.com.tw/v2/Shop/StoreList/41218' }
    ]
  },
  {
    id: 'store-kodomo',
    icon: '🛒',
    hot: false,
    title: '卡多摩嬰童館 — VIP 孕媽咪首購禮（高門檻）',
    subtitle: '楊梅埔心／中壢環北｜不建議硬湊，買大件再考慮',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'reference',
    stageLabel: '有大採買再看（高門檻）',
    minWeek: 12,
    maxWeek: 40,
    deadlineDate: '2026-12-31',
    costBadge: '滿 $3,600',
    costLabel: 'VIP 門檻 + 首購滿 $3,600',
    costType: 'high',
    valueHighlight: '首購送豆毯（$99 可加購 NB32）',
    cashValue: 0,
    areas: ['楊梅', '中壢'],
    salesLevel: 'line',
    salesLabel: '須加官方LINE辦VIP',
    validityStatus: 'verified_2026_12',
    validityLabel: '2026/12 有效・2027 待確認',
    summary: '成為 VIP 會員並於產前首購指定商品滿 $3,600 送柔仕舒眠豆毯＋購物袋（VIP 另可 $99 加購好奇小森林 NB32 一包）。因門檻高，僅適合未來買推車／汽座時順便換。',
    hiddenConditions: [
      '必須先滿 $3,000（不含奶粉尿布）或直接繳 $200 入會費升等 VIP，再消費滿 $3,600 才送首購禮！',
      '尿布、奶粉、特價品及多款熱門推車汽座品牌不計入滿額；媽媽手冊須含「2 個月內產檢紀錄」。'
    ],
    stores: [
      { name: '楊梅埔心店', address: '桃園市楊梅區永美路385-7號1、2F', phone: '03-4311123' },
      { name: '中壢環北店', address: '桃園市中壢區環北路107-1號1+2樓', phone: '03-4333822' },
      { name: '中壢龍岡店', address: '桃園市中壢區龍岡路二段69號', phone: '03-4280622' }
    ],
    links: [
      { label: '卡多摩媽媽手冊好禮公告', url: 'https://kodomoshops.com/news-view.php?sn=308' },
      { label: '卡多摩門市據點查詢', url: 'https://kodomoshops.com/location.php' }
    ]
  },

  // ======================== 4. 線上申請媽媽禮與孕期試用 ========================
  {
    id: 'online-yannigo',
    icon: '🐻',
    hot: true,
    title: '亞尼活力 — 線上免費媽媽禮（加映 2027 羊寶禮）',
    subtitle: '在家填表免費寄到家｜零電訪、長期有效',
    category: 'online',
    categoryLabel: '線上申請',
    stage: 'now_handbook',
    stageLabel: '拿到手冊立刻領',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '$0 免運',
    costLabel: '$0（郵局平信免運）',
    costType: 'free',
    valueHighlight: '維他命體驗罐＋小熊口水巾＋$100券',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'line',
    salesLabel: '純官方LINE通知（無電訪）',
    validityStatus: 'verified_2027',
    validityLabel: '長期有效至 2099/12/31',
    summary: '上傳媽媽手冊免費拿「活力媽媽孕哺維他命 5 入體驗罐＋小熊口水巾＋$100 官網券」。同場加映：官網已推出「2027 門市限定羊寶媽媽禮」（2026/9/1～2027/11/30，桃園林口長庚門市消費 85 折送羊寶玩偶）。',
    hiddenConditions: [
      '必須註冊官網會員＋加入官方 LINE 並完善會員資料（否則收不到寄出通知）。',
      '須上傳媽媽手冊 2 張照片（姓名頁＋預產期內頁），審核後 7～30 天平信寄出，寄錯不補寄。'
    ],
    stores: [
      { name: '線上申請平信寄到家（2027羊寶玩偶限林口長庚／台中門市消費）', address: '免出門即可領線上版' }
    ],
    links: [
      { label: '線上免費媽媽禮申請頁', url: 'https://www.yannigo.com/zt/yannigo/event-detail/2/8/35/' },
      { label: '2027 羊寶媽媽禮（門市限定）', url: 'https://www.yannigo.com/zt/yannigo/event-detail/4/1/52/' }
    ]
  },
  {
    id: 'online-hsinyi',
    icon: '🎒',
    hot: true,
    title: '信誼幸福好孕袋（郵寄版 $99）',
    subtitle: '內容最豐富實用、零推銷電話，CP 值破表！',
    category: 'online',
    categoryLabel: '線上申請',
    stage: 'now_handbook',
    stageLabel: '拿到手冊即可領',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '物流 $99',
    costLabel: '$99 物流處理費（符合百元內預算）',
    costType: 'under100',
    valueHighlight: '五月花厚棒衛生紙＋多樣正貨體驗',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'none',
    salesLabel: '零推銷電話（僅電子報）',
    validityStatus: 'ongoing',
    validityLabel: '常態限量開放（送完為止）',
    summary: '當期含：五月花舒敏厚棒抽取衛生紙（86+4 抽正貨！）、貝臣雪花膏 20ml 或施巴洗護組（隨機）、喜寶媽媽茶、橘子工坊洗衣膠囊、濕巾、衛生棉、0–3 歲寶寶書單與好孕手冊。',
    hiddenConditions: [
      '郵寄版無超商取件、無貨到付款，須先線上刷卡／付款 $99，約 10 個工作天宅配到府。',
      '門市親取雖免費但僅台北／台中／高雄 3 店，且與郵寄版 2 選 1；桃園直接選 $99 郵寄最划算。'
    ],
    stores: [
      { name: '線上申請宅配到府（$99 物流費）', address: '免上傳手冊，填預產期即可線上申請' }
    ],
    links: [
      { label: '信誼幸福好孕袋線上索取', url: 'https://parents.hsin-yi.org.tw/PregnancyBag/GetBag' },
      { label: '查看當期內容物清單', url: 'https://parents.hsin-yi.org.tw/PregnancyBag/Info' }
    ]
  },
  {
    id: 'online-mustela',
    icon: '🧴',
    hot: false,
    title: '慕之恬廊 Mustela — 孕期保養體驗包',
    subtitle: '官方旗艦商城實測含運只要 $80！免上傳手冊',
    category: 'online',
    categoryLabel: '線上申請',
    stage: 'now_handbook',
    stageLabel: '隨時可申請（免手冊）',
    minWeek: 4,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '含運 $80',
    costLabel: '$80 物流處理費（實測單買免額外運費）',
    costType: 'under100',
    valueHighlight: '孕膚霜＋孕膚油＋哺乳膏＋束口袋',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'none',
    salesLabel: '免綁LINE、免手冊',
    validityStatus: 'verified_2027',
    validityLabel: '常態開放（效期選項至 2027/10）',
    summary: '含孕膚霜 10ml（或 5ml×2）、孕膚油 3ml、哺乳照護膏 1ml 與隨機束口袋 1 個，下單再送滿 $1,200 可用 9 折券。支援 7-11／全家先付款取貨或宅配。',
    hiddenConditions: [
      '務必「單獨下單」這組體驗包！若合併買其他商品未滿 $800 會被多收 $80 運費。',
      '1 帳號限購 1 組；選超商取貨須先付款且取件時店員會核對身分證件。',
      '網傳舊網址 mustela.com.tw 已失效，請點下方美吾華官方旗艦站連結。'
    ],
    stores: [
      { name: '官方旗艦站（支援 7-11／全家先付款取貨或宅配）', address: '實測購物車結帳總額正好 $80' }
    ],
    links: [
      { label: '官方旗艦站孕期體驗包下單頁', url: 'https://www.mombb.tw/products/8733895' },
      { label: '慕之恬廊台灣官網', url: 'https://www.mustela.tw/' }
    ]
  },
  {
    id: 'online-diapers',
    icon: '🧷',
    hot: false,
    title: '三大品牌尿布試用包（滿意寶寶／幫寶適／妙而舒）',
    subtitle: '純加官方 LINE 申請｜建議孕中後期準備待產包時領',
    category: 'online',
    categoryLabel: '線上申請',
    stage: 'week_24_36',
    stageLabel: '孕中後期（約 28 週起）',
    minWeek: 28,
    maxWeek: 44,
    deadlineDate: '2026-12-31',
    costBadge: '$0 索樣',
    costLabel: '$0 免費索樣（細則詳各 LINE 內）',
    costType: 'free',
    valueHighlight: '三大品牌 NB/S 尿布試用包',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'line',
    salesLabel: '純加官方LINE（領完可封鎖）',
    validityStatus: 'verified_2026_12',
    validityLabel: '滿意寶寶至 2026/12/31・其餘常態',
    summary: '一次收齊三大尿布官方 LINE 索樣入口：① 滿意寶寶（極上の呵護／輕巧褲／晚安褲）；② 幫寶適（一級幫 S 碼 4 片試用圖示）；③ 花王妙而舒（加入花王 Kirei 生活 LINE 免費索取）。',
    hiddenConditions: [
      '三家皆須加入官方 LINE 並完成會員綁定才看得到內部填單表單、可選尺寸、片數與免運細節。',
      '滿意寶寶嬌聯官網目前檔期標至 2026/12/31，2027 年續辦請於孕後期開啟官方 LINE 確認。'
    ],
    stores: [
      { name: '三大品牌官方 LINE 線上申請', address: '免出門直接寄送到家' }
    ],
    links: [
      { label: '滿意寶寶索樣說明頁', url: 'https://www.mamypoko.com.tw/member.php' },
      { label: '幫寶適官方 LINE 加入頁', url: 'https://page.line.me/pampers.tw?openQrModal=true' },
      { label: '花王妙而舒免費索取頁', url: 'https://web.kao.com/tw/merries/products/nt/#line' }
    ]
  },
  {
    id: 'viral-wyeth-quaker-paid',
    icon: '🥛',
    hot: false,
    title: '惠氏媽媽禮 $555 ＆ 桂格 55 折首購（含行銷條款）',
    subtitle: '實查原「雀巢／桂格免費禮」已轉址改為會員優惠購',
    category: 'viral',
    categoryLabel: '網友爆推',
    stage: 'reference',
    stageLabel: '有購買需求再看',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '優惠購 $375+',
    costLabel: '惠氏 $555（30 粒）／桂格首購 55 折免運',
    costType: 'conditional',
    valueHighlight: '惠氏三層維他命／桂格媽媽營養品',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'phone_risk',
    salesLabel: '⚠️ 隱私條款含行銷／電訪',
    validityStatus: 'ongoing',
    validityLabel: '2026 現行優惠購（免費版待確認）',
    summary: '① 雀巢 1000 天原免費頁已轉址，現行為惠氏媽媽禮 $555 買三層維他命 30 粒（市價 $960）；② 桂格原免費好孕禮已轉址，現行為首購 55 折免運（媽媽營養品 $375、幼兒奶粉 $468）。',
    hiddenConditions: [
      '兩者隱私權條款皆包含促銷與電話行銷授權，不喜電訪者建議略過！',
      '均須上傳媽媽手冊審核並綁定官方 LINE；惠氏與雀巢媽媽禮互斥。'
    ],
    stores: [],
    links: [
      { label: '惠氏媽媽禮官方辦法頁', url: 'https://www.nestlefamilynes.com.tw/member-program' },
      { label: '桂格寶寶首購 55 折免運賣場', url: 'https://mall.sfworldwide.com/pages/baby-first-purchase' }
    ]
  },
  {
    id: 'viral-qchicken-paid',
    icon: '🍗',
    hot: false,
    title: '田原香滴雞精｜孕媽咪專案（高門檻）',
    subtitle: '買兩盒專案送育兒箱＋$3,000 購物金（非免費試喝）',
    category: 'viral',
    categoryLabel: '網友爆推',
    stage: 'reference',
    stageLabel: '本來就要買再考慮',
    minWeek: 6,
    maxWeek: 40,
    deadlineDate: '',
    costBadge: '專案 $5,400+',
    costLabel: '專案價 $5,400~$5,750（非免費）',
    costType: 'high',
    valueHighlight: '獨家育兒箱＋$3,000 購物金',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'phone_risk',
    salesLabel: '⚠️ 同意贊助商行銷＆專屬業務',
    validityStatus: 'ongoing',
    validityLabel: '官網常駐（免費講座頁故障待確認）',
    summary: '購買孕媽咪專案 2 盒組（$5,400～$5,750）並憑媽媽手冊審核通過，隔月底寄送獨家育兒箱並贈 $3,000 購物金。',
    hiddenConditions: [
      '若會員姓名與媽媽手冊不符會取消育兒箱資格，但「原購買訂單仍成立不退」！',
      '注意事項第 7 點載明同意主辦與贊助廠商不限時間行銷聯絡；限官網／門市／客服，百貨專櫃不適用。'
    ],
    stores: [],
    links: [
      { label: '田原香孕媽咪專案官網', url: 'https://www.qchicken.com.tw/Catalog/PregnantMommyProducts' }
    ]
  },

  // ======================== 5. 2026年底～2027 婦幼展 ========================
  {
    id: 'expo-toplink-202704',
    icon: '🎪',
    hot: true,
    title: '上聯 2027 台北國際嬰兒與孕媽咪用品展',
    subtitle: '2027/04/02–04/05 清明連假・台北世貿一館｜最推薦！',
    category: 'expo',
    categoryLabel: '婦幼展',
    stage: 'week_16',
    stageLabel: '2027/4 清明連假',
    minWeek: 18,
    maxWeek: 24,
    deadlineDate: '2027-04-05',
    costBadge: '$0 門票',
    costLabel: '$0 門票費（須事先線上 0 元索票）',
    costType: 'free',
    valueHighlight: '雙人免費票＋夏日福袋＋育兒金',
    cashValue: 0,
    areas: ['台北'],
    salesLevel: 'onsite',
    salesLabel: '展場嚴防陌生問卷攤位',
    validityStatus: 'verified_2027',
    validityLabel: '2027/04/02–04/05 已開放 0 元預約！',
    summary: '清明連假最適合試推嬰兒車、看汽座、免費試吃月子餐與彌月蛋糕！現在就已開放 0 元預約：① 1 人索票 2 人免費入場、② 夏日好孕福袋、③ 好孕金喜育兒金！',
    hiddenConditions: [
      '「免費索票」與「福袋／育兒金」必須分開點連結預約！Q&A 明定「憑媽媽手冊無法直接現場入場」。',
      '限孕媽咪本人親領、不可代領，須核對身分證後 6 碼與本人媽媽手冊；換票每日只到 17:30。',
      '防推銷鐵則：只領主辦官方福袋與有興趣的試吃，走道上用濕紙巾／口水巾換填手機的臍帶血／美語／保險攤位一律微笑略過！'
    ],
    stores: [
      { name: '台北世貿一館（2027/04/02–04/05 10:00–18:00）', address: '台北市信義區信義路五段5號' }
    ],
    links: [
      { label: '① 0元免費索票（必點！）', url: 'https://mombaby-fair.top-link.com.tw/ticket/22531' },
      { label: '② 0元預約「夏日好孕福袋」', url: 'https://mombaby-fair.top-link.com.tw/ticket/22532' },
      { label: '③ 0元預約「好孕金喜育兒金」', url: 'https://mombaby-fair.top-link.com.tw/ticket/22536' }
    ]
  },
  {
    id: 'expo-kje-202702',
    icon: '🎠',
    hot: false,
    title: '揆眾 2027 台北婦幼用品大展（開春首檔）',
    subtitle: '2027/02/19–02/22・南港展覽館一館',
    category: 'expo',
    categoryLabel: '婦幼展',
    stage: 'week_12',
    stageLabel: '2027/2 月開春場',
    minWeek: 12,
    maxWeek: 17,
    deadlineDate: '2027-02-22',
    costBadge: '$0 門票',
    costLabel: '$0 門票費（1 人索票 4 人同行）',
    costType: 'free',
    valueHighlight: '4 人免費票＋月子餐／滴雞精／彌月試吃券',
    cashValue: 0,
    areas: ['台北'],
    salesLevel: 'onsite',
    salesLabel: '展場嚴防陌生問卷攤位',
    validityStatus: 'verified_2027',
    validityLabel: '2027/02/19–02/22 已開放免費索票',
    summary: '線上免費索票可 1 人預約 4 人同行（或憑媽媽手冊現場免費換票），目前已開放月子餐、滴雞精、彌月免費試吃券（好孕福袋預約頁預計 2027/1 月釋出）。',
    hiddenConditions: [
      '線上 QR Code 僅能用 1 次，現場換票截至 17:30；預約入場與報名大會福袋分開。',
      '逛展嚴守不填陌生臍帶血／美語／保險攤位問卷原則，避免後續電話轟炸。'
    ],
    stores: [
      { name: '台北南港展覽館一館（2027/02/19–02/22 10:00–18:00）', address: '台北市南港區經貿二路1號' }
    ],
    links: [
      { label: '揆眾 2027/2 免費索票頁', url: 'https://mommybaby-tpe.kje-event.com.tw/ticket/' },
      { label: '現場試吃券與活動總覽', url: 'https://mommybaby-tpe.kje-event.com.tw/event/' }
    ]
  },
  {
    id: 'expo-kje-202612',
    icon: '🎄',
    hot: false,
    title: '揆眾 2026 台北婦幼展（冬季聖誕趴・視體力）',
    subtitle: '2026/12/25–12/28・台北世貿一館',
    category: 'expo',
    categoryLabel: '婦幼展',
    stage: 'now_handbook',
    stageLabel: '2026/12/25–28（視體力）',
    minWeek: 5,
    maxWeek: 8,
    deadlineDate: '2026-12-28',
    costBadge: '$0 門票',
    costLabel: '$0 門票費（1 人預約 4 人入場）',
    costType: 'free',
    valueHighlight: '好孕福袋（須先預約）＋早鳥膠原蛋白',
    cashValue: 0,
    areas: ['台北'],
    salesLevel: 'onsite',
    salesLabel: '展場嚴防陌生問卷攤位',
    validityStatus: 'verified_2026_12',
    validityLabel: '2026/12/25–12/28 有效',
    summary: '免費索票＋線上預約好孕福袋；早鳥前 100 名送膠原蛋白。孕早期若容易疲累不必硬衝，留到 2027/2 月或 4 月場逛會更輕鬆！',
    hiddenConditions: [
      '好孕福袋不開放現場報名，須事先上網預約並帶媽媽手冊；早鳥禮須 10:00 前於 22 號門排隊搶前 100 名。'
    ],
    stores: [
      { name: '台北世貿一館（2026/12/25–12/28 10:00–18:00）', address: '台北市信義區信義路五段5號' }
    ],
    links: [
      { label: '2026/12 免費索票頁', url: 'https://tpe-mommybaby.kje-event.com.tw/ticket/' },
      { label: '2026/12 好孕福袋預約', url: 'https://tpe-mommybaby.kje-event.com.tw/event/ins.php?index_id=243' }
    ]
  },

  // ======================== 6. 實測闢謠／待確認＆避雷清單 ========================
  {
    id: 'tbd-shopee-mama',
    icon: '🧡',
    hot: false,
    title: '蝦皮媽咪會員／蝦寶媽育兒箱【請從 App 內查】',
    subtitle: '網頁版須登入與驗證阻擋，請直接開蝦皮 App 搜尋',
    category: 'viral',
    categoryLabel: '網友爆推',
    stage: 'reference',
    stageLabel: '待確認（App 內搜尋）',
    minWeek: 0,
    maxWeek: 60,
    deadlineDate: '',
    costBadge: '待確認',
    costLabel: '請於蝦皮 App 內確認當月資格',
    costType: 'free',
    valueHighlight: '月月抽育兒箱＋母嬰折價券',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'none',
    salesLabel: 'FB社團＋蝦皮App',
    validityStatus: 'tbd',
    validityLabel: '待確認（網站須登入驗證）',
    summary: 'Threads 討論度極高的「蝦寶媽育兒箱」！因蝦皮網頁版未登入會觸發安全驗證，建議直接打開手機「蝦皮購物 App」搜尋「蝦皮媽咪會員」查看 2026/12～2027 最新入會與抽獎辦法。',
    hiddenConditions: [
      '依社群分享通常須加入「蝦皮媽咪交流區」FB 社團並私訊審核手冊，實際條件請以蝦皮 App 內最新公告為準。'
    ],
    stores: [],
    links: []
  },
  {
    id: 'tbd-taoyuan-expo',
    icon: '🏟️',
    hot: false,
    title: '2027 桃園婦幼展（桃園會展中心等）',
    subtitle: '上聯／揆眾 2027 桃園場次尚未公告',
    category: 'expo',
    categoryLabel: '婦幼展',
    stage: 'reference',
    stageLabel: '待 2027 公告確認',
    minWeek: 0,
    maxWeek: 60,
    deadlineDate: '',
    costBadge: '待確認',
    costLabel: '待確認',
    costType: 'free',
    valueHighlight: '2027 檔期待確認',
    cashValue: 0,
    areas: ['中壢', '桃園全市'],
    salesLevel: 'none',
    salesLabel: '待公告',
    validityStatus: 'tbd',
    validityLabel: '待確認（2026 桃園場已於 12/7 結束）',
    summary: '上聯 2026 桃園場剛於 2026/12/04–12/07 結束；截至 2026-12-17，上聯與揆眾官網均尚未公布 2027 年桃園檔期，展昭亦確認 2027 無婦幼展。',
    hiddenConditions: [
      '請於 2027 年中再點擊下方上聯檔期總覽確認是否公布桃園青埔會展中心場次。'
    ],
    stores: [],
    links: [
      { label: '上聯全年展覽檔期查詢', url: 'https://www.top-link.com.tw/schedule' },
      { label: '揆眾展覽官方總網', url: 'https://www.kje-event.com.tw/' }
    ]
  },
  {
    id: 'tbd-wellcare',
    icon: '⚕️',
    hot: false,
    title: '維康醫療用品 — 媽媽禮【待確認】',
    subtitle: '新屋部立桃園／楊梅怡仁／中壢新國民｜官網停在 2021',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'reference',
    stageLabel: '待確認（勿專程跑）',
    minWeek: 0,
    maxWeek: 60,
    deadlineDate: '',
    costBadge: '待確認',
    costLabel: '待確認',
    costType: 'free',
    valueHighlight: '官網查無最新公告',
    cashValue: 0,
    areas: ['新屋', '楊梅', '中壢'],
    salesLevel: 'none',
    salesLabel: '待確認',
    validityStatus: 'tbd',
    validityLabel: '官網無 2026年底～2027 公告',
    summary: '實查維康官網最新一筆媽媽禮公告停留在 2021 年，查無常態媽媽禮。僅建議產檢或去醫院經過時順口問店員即可。',
    hiddenConditions: [
      '切勿照部落格舊攻略專程前往領取，避免撲空。'
    ],
    stores: [
      { name: '部立桃園新屋店（院內）', address: '桃園市新屋區新福二路6號', phone: '03-4870713' },
      { name: '楊梅怡仁院外店', address: '桃園市楊梅區楊新北路385號', phone: '03-4754350' },
      { name: '中壢新國民店（院內）', address: '桃園市中壢區復興路152號', phone: '03-4221069' }
    ],
    links: [
      { label: '維康最新消息總覽', url: 'https://www.wellcare.com.tw/wellcare/tw/News/all' }
    ]
  },
  {
    id: 'avoid-woodpecker',
    icon: '🚫',
    hot: false,
    title: '避雷：啄木鳥藥局（新屋／楊梅／中壢皆無店！）',
    subtitle: '網路舊攻略常誤寫中壢有店，實查官網桃園僅 3 家',
    category: 'pharmacy',
    categoryLabel: '藥局門市',
    stage: 'reference',
    stageLabel: '避雷提醒',
    minWeek: 0,
    maxWeek: 60,
    deadlineDate: '',
    costBadge: '無在地店',
    costLabel: '無在地門市',
    costType: 'conditional',
    valueHighlight: '別白跑！',
    cashValue: 0,
    areas: ['桃園全市'],
    salesLevel: 'none',
    salesLabel: '無在地門市',
    validityStatus: 'avoid',
    validityLabel: '實查新屋／楊梅／中壢／平鎮皆無門市',
    summary: '雖然 2026/12 有消費換孕媽咪好禮包，但實查官網桃園門市清單僅有桃園區藝文店、大溪店、八德中山店 3 家，不在新屋／楊梅／中壢生活圈內。',
    hiddenConditions: [
      '搜尋摘要常誤稱中壢和平鎮有店，已實地查證官網無據點。'
    ],
    stores: [],
    links: [
      { label: '啄木鳥桃園門市官網清單', url: 'https://www.woodpecker.com.tw/branch/5/1' }
    ]
  },
  {
    id: 'avoid-viral-debunk',
    icon: '🕵️',
    hot: false,
    title: '實測闢謠：網路瘋傳但已停辦／壞連結／查無免費清單',
    subtitle: '施巴、珊諾、安滿、媽咪愛、克蘭詩、大研、船井、農純鄉、麗貝樂',
    category: 'viral',
    categoryLabel: '網友爆推',
    stage: 'reference',
    stageLabel: '實測避雷總整理',
    minWeek: 0,
    maxWeek: 60,
    deadlineDate: '',
    costBadge: '避雷闢謠',
    costLabel: '別浪費時間點過期連結！',
    costType: 'conditional',
    valueHighlight: '已逐家官網實地驗證',
    cashValue: 0,
    areas: ['線上宅配'],
    salesLevel: 'phone_risk',
    salesLabel: '過期／故障／電訪雷區',
    validityStatus: 'ended',
    validityLabel: '2026-12-17 全數官網實地確認',
    summary: '① 施巴寶寶俱樂部：2026 公告停止線上申請；② 珊諾：0 元體驗頁按鈕導回首頁壞掉；③ 安滿：官網空白且已改為 10 個月以上寶寶才能領試用；④ 媽咪愛：2025 育兒箱已於 2025/6 截止；⑤ 克蘭詩（中壢 SOGO 有櫃但官網無免費腿部按摩頁）、大研、船井、農純鄉、純煉、好奇、麗貝樂（官網逾時）：2026/12 官網均查無公開免費活動！',
    hiddenConditions: [
      '許多 Threads／Dcard 轉貼文章沿用 2024–2025 舊攻略，點進去不是 404 就是已停辦。',
      '若看到臍帶血（訊聯／生寶）、美語或奶粉填表送禮，請特別注意多半會有後續電訪推銷。'
    ],
    stores: [],
    links: [
      { label: '施巴 2026 停止線上申請官方公告', url: 'https://baby-club.sebamed.com.tw/' },
      { label: '珊諾異常頁面（待官方修復）', url: 'https://www.sanosan.com.tw/pages/sanosan-free-trial' }
    ]
  }
];
