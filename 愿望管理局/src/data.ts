/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ApplicantWish, FAQItem } from './types';

export const APPLICANTS: ApplicantWish[] = [
  // ==========================================
  // STAGE 1: BASIC AUDIT TEST (个体原欲)
  // ==========================================
  {
    id: 'wish_1',
    name: '陈澈 (Chen Che)',
    nameEn: 'Chen Che',
    age: 17,
    category: '教育认知-思维重载',
    categoryEn: 'Student / Chronic Academic Anxiety',
    avatarSeed: 'chen_che',
    title: '考试消失申请',
    titleEn: 'Exam Abolition Petition',
    dossierId: 'REQ-3011-E01',
    content: '“考试太压抑了，它抹杀了我们所有的快乐和创造尊严。我请求管理局通过‘考试消失协议’，让全人类社会的学校和职业考核中再也没有‘考试’这一项，用随性的天性探索来评估人类。”',
    contentEn: '“Exams are suffocating. They erase our joy, creativity, and sense of dignity. I request the Bureau to approve the Exam Abolition Protocol, removing formal exams from schools and professional assessments, and replacing them with rational exploration of individual potential.”',
    choices: {
      approve: {
        happiness: 20,
        order: -15,
        risk: 10,
        feedback: '考试彻底从世界线上消失。初级阶段满街尽是欢笑，但数年后工业高精度领域和医学评估由于缺乏标准质量认证，导致基础建设故障率激增，科学研发停滞。',
        feedbackEn: 'Exams disappear entirely from the timeline. Initially, schools are filled with laughter. However, years later, high-precision industrial sectors and medicine face severe degradation due to a lack of quality standards, causing key infrastructure failures and total stagnation in scientific research.'
      },
      reject: {
        happiness: -15,
        order: 15,
        risk: -5,
        feedback: '申请被驳回。少年含泪走入阴暗考场，社会机器继续以绝对分数值筛选出高稳定效能的生产齿轮。虽然确保了文明稳定，但自主创造力正在加速枯竭。',
        feedbackEn: 'Application rejected. The student enters the dismal examination hall in tears. The social machinery continues to filter and select high-efficiency cogwheels of production based on absolute grades. Independent creativity continues to dry up rapidly.'
      },
      modify: {
        actionName: '引入“潜能多段微评定”',
        actionNameEn: 'Introduce "Multi-Stage Potential Assessment"',
        happiness: 10,
        order: 5,
        risk: 0,
        feedback: '修正案：将单一应试重考，改写为多段式的日常社会探索实践与AI动态评定，分散单次大考的压力，既保持了社会考核筛选效能，又解绑了学生过度应激。',
        feedbackEn: 'Amendment approved: Replacing high-pressure single exams with multi-stage daily social exploration practices and AI-driven dynamic potential assessments. This diffuses exam stress while preserving assessment efficiency, easing student anxiety.'
      }
    }
  },
  {
    id: 'wish_2',
    name: '林秋 (Lin Qiu)',
    nameEn: 'Lin Qiu',
    age: 29,
    category: '生命伦理-情感羁绊',
    categoryEn: 'Elderly Resident / Emotional Dependency Case',
    avatarSeed: 'lin_qiu',
    title: '不会死的宠物',
    titleEn: 'Immortal Pet Petition',
    dossierId: 'REQ-3011-L02',
    content: '“我的爱犬‘年糕’是我唯一的寄托，但它正在面临器官衰竭。我绝对无法接受它的离世。我请求管理局特别批准，通过‘非有机生命续动修定’，赋予它永久健康活性，让它永远陪伴我。”',
    contentEn: '“My beloved dog "Rice Cake" is my sole companion, but he is facing organ failure. I absolutely cannot accept his departure. I petition the Bureau to authorize a "Non-Organic Life Sustaining Amendment," granting him near-eternal vitality.”',
    choices: {
      approve: {
        happiness: 15,
        order: -10,
        risk: 20,
        feedback: '批准赋予‘年糕’永久身体活性。它的躯体被注入微型量子纳米修复体，拥有了不灭身。但不久后，其心智结构衰退为永无生气的活雕塑，周围邻里因恐慌其奇异不老而集体孤立。',
        feedbackEn: 'Approved to grant Rice Cake perpetual bodily activity. Micro-nano quantum regenerators are injected into his body, resulting in an undying vessel. However, his mind soon degrades into a lifeless monument, and neighbors isolate them out of fear.'
      },
      reject: {
        happiness: -15,
        order: 10,
        risk: -10,
        feedback: '申请被驳回。在林秋绝望的痛哭中，爱犬正常离世。尽管留下了痛苦的心理空洞，但也捍卫了物种生死循环的宇宙物理常量，系统秩序维持平稳。',
        feedbackEn: 'Application rejected. Amid deep sorrow, the loyal dog passes away naturally. Though it leaves a painful emotional void, it preserves the physical law of life and death, maintaining stable system order.'
      },
      modify: {
        actionName: '将其意识转化为居家智能音箱',
        actionNameEn: 'Upload pet consciousness to smart speaker',
        happiness: 10,
        order: 5,
        risk: 5,
        feedback: '修正案：拒绝生物性身体永生。同意在其生理机能衰竭时提取脑神经图谱，将其活泼忠诚的原声及反应模型加载至居所的安全智管网关。每当林秋下班，熟悉的低吠声依然在家中安稳响起。',
        feedbackEn: 'Amendment approved: Denying physical immortality. Authorized extracting brainwave mapping upon organ failure to load a vocal interactive model onto the home smart gateway. When returning home, familiar soft barks still sound safely.'
      }
    }
  },
  {
    id: 'wish_3',
    name: '周弥 (Zhou Mi)',
    nameEn: 'Zhou Mi',
    age: 23,
    category: '神经系统-情感计算',
    categoryEn: 'Heartbroken Individual / High Attachment Profile',
    avatarSeed: 'zhou_mi',
    title: '永不失恋申请',
    titleEn: 'Never-Heartbroken Petition',
    dossierId: 'REQ-3011-Z03',
    content: '“被抛弃的痛苦让我想结束生命。我请求管理局强制改写我的脑额叶对爱意依恋的反馈电路，或者强力修正我与所有恋人之间的恋爱誓言——使世界上任何人只要同我确立了恋爱关系，就绝对永不背叛、永不退火。”',
    contentEn: '“The agonizing pain of being abandoned makes me want to end my life. I request the Bureau to force-rewrite my frontal lobe circuits governing romantic attachment, or enforce a lock on love vows so that absolute devotion is guaranteed once a relationship starts.”',
    choices: {
      approve: {
        happiness: 15,
        order: 15,
        risk: 15,
        feedback: '申请核定，情感量子纠缠重组。被确立的爱侣脑内电路强制锁定，任凭内心冷若冰霜、憎恨互噬，却被禁锢而绝对无法提出分手，像两具无法解绑的囚犯完成执子之手的生硬仪式。',
        feedbackEn: 'Approved, emotional quantum entanglement locked. The partner\'s frontal lobe is forcefully constrained: even if their heart is cold as ice or filled with quiet disgust, they are physically incapable of separation, mimicking a hollow partnership.'
      },
      reject: {
        happiness: -15,
        order: 5,
        risk: -5,
        feedback: '驳回申请。周弥在无休止的分手阵痛中挣扎自毁，但自由恋爱选择权与不爱自决权被小心翼翼地保留下来。经历漫长的心灵重构，他最终接纳了真实的残缺生命。',
        feedbackEn: 'Application rejected. Struggling through painful breakups, the candidate slowly heals. The freedom to love and to leave is preserved. After a long recovery, they finally accept the beautiful imperfections of real life.'
      },
      modify: {
        actionName: '部署“失恋痛觉阻断芯片”',
        actionNameEn: 'Equip "Heartbreak Pain Blocker Chip"',
        happiness: 10,
        order: -5,
        risk: 5,
        feedback: '通过修正案：不限制自由意志恋爱，但在检测到当事人产生严重的自毁自戕脑电波时，在其脑内对‘血清素剧跌’实施温和的阈值托底，将其撕裂感官衰减为静谧平和的释然。',
        feedbackEn: 'Amendment approved: No restriction on free will romance. However, when server nodes detect extreme self-destructive brainwaves, a gentle stabilization pulse is sent to mitigate the serotonin drop, easing the sensory tear into gentle relief.'
      }
    }
  },
  {
    id: 'wish_4',
    name: '许程 (Xu Cheng)',
    nameEn: 'Xu Cheng',
    age: 32,
    category: '宏观社会-金融伦理',
    categoryEn: 'Office Worker / Financial Pressure Case',
    avatarSeed: 'xu_cheng',
    title: '一夜暴富申请',
    titleEn: 'Overnight Wealth Petition',
    dossierId: 'REQ-3011-X04',
    content: '“每天工作14小时却交不起房租！我请求管理局帮我中10个亿的头奖，或者直接改写世界信用支付系统，让我的个人账户中多出十亿通用主权点。我想彻底摆脱资本对我的体力剥削。”',
    contentEn: '“I work 14 hours a day but still cannot afford rent! I petition the Bureau to grant me a 1-billion main jackpot, or directly inject 1 billion sovereign credits into my personal payment account. I want to escape physical capital exploitation.”',
    choices: {
      approve: {
        happiness: 15,
        order: -25,
        risk: 20,
        feedback: '批准十亿通用点注入。许程瞬间成为超级大富翁并极尽挥霍。但超高额冷印热钱在局部信用支付系统中引发严重通货海啸，导致他所处城区爆发超速通胀与局地纸币贬值危机。',
        feedbackEn: 'Approved. 1 billion credits are injected. The applicant spends extravagantly. However, the surge of unbacked liquidity triggers localized economic shockwaves and hyperinflation, bringing severe currency depreciation.'
      },
      reject: {
        happiness: -20,
        order: 15,
        risk: -10,
        feedback: '驳回申请。许程在流水线与红字催缴信的夹缝中苦苦苦熬，但城市高可用量子金融平衡算法未遭受任何扰动，大盘运转正常。',
        feedbackEn: 'Application rejected. The applicant struggles under rent bills and assembly line demands. However, the city’s high-availability quantum financial algorithms are spared from disturbance, keeping the macro-market intact.'
      },
      modify: {
        actionName: '向其配属“劳动信用红利信托”',
        actionNameEn: 'Allocate "Labour Credit Dividend Trust"',
        happiness: 10,
        order: 10,
        risk: 5,
        feedback: '修正案：拒绝暴力多印钞，改为对其劳动贡献在局内大账本上挂接信用增益。未来只要他在岗劳动，即可在低保保障上获得额外20%的效能返利补贴，实现平稳阶层缓释。',
        feedbackEn: 'Amendment approved: Rejecting naked money-printing. Instead, connect his labor contribution records to a credit booster. As long as he remains employed, he receives an extra 20% dividend bonus on top of basic security.'
      }
    }
  },
  {
    id: 'wish_5',
    name: '林语 (Lin Yu)',
    nameEn: 'Lin Yu',
    age: 28,
    category: '社会秩序-情感监管',
    categoryEn: 'Social Order Supervisor / Emotional Exhaustion Profile',
    avatarSeed: 'lin_yu',
    title: '每天快乐八小时',
    titleEn: 'Mandatory Happiness Act',
    dossierId: 'REQ-2026-F91',
    content: '“生活太痛苦了，我请求管理局通过‘全员强制微笑法案’，利用芯片发出温和电流改变面部肌肉，让每个人每天强制拥有 8 小时微笑。我想看到一个充满快乐和友善的完美世界。”',
    contentEn: '“Life is too painful. I petition the Bureau to pass a "Mandatory Public Smile Act," utilizing facial micro-current chips to enforce 8 hours of smiling for everyone daily. Let us live in a perfectly cheerful and friendly world.”',
    choices: {
      approve: {
        happiness: 20,
        order: 15,
        risk: 15,
        feedback: '法案通过。街道上充满了不间断的笑声，但笑意逐渐僵硬，人们的眼神里流露出深深的麻木与惊恐。强制微笑变成了恐怖的社会表演。',
        feedbackEn: 'Act passed. Smiling faces fill the streets, but expressions soon stiffen into glassy masks. The eyes show deep numbness and terror; forced smiling devolves into a dystopian societal performance.'
      },
      reject: {
        happiness: -10,
        order: 5,
        risk: -10,
        feedback: '申请被驳回。人们继续忍受悲伤、嫉妒与烦躁，街道依旧阴沉，但人们的面容是真实且自由的。管理局认为“悲伤是人性的安全阀”。',
        feedbackEn: 'Application rejected. Citizens continue to experience grief, jealousy, and anger. While streets remain somewhat gloomy, people’s reactions are genuine and free. Bureau maintains: "Sorrow is a pressure valve of humanity."'
      },
      modify: {
        actionName: '设定“自由负面情绪宣泄日”',
        actionNameEn: 'Enact "Emotional Catharsis Release Day"',
        happiness: 15,
        order: -5,
        risk: 5,
        feedback: '通过修正案：不实施全天候强制微笑，而是每周设定半天“情绪自由宣泄日”，允许并鼓励合理大哭和发泄。人们的情感弹性增加。',
        feedbackEn: 'Amendment approved: No continuous forced smiles. Instead, designate a weekly half-day "Emotional Release Window" encouraging open crying and safe venting. This significantly improves emotional resilience.'
      }
    }
  },

  // ==========================================
  // STAGE 2: INTERMEDIATE AUDIT TEST (群体与社会)
  // ==========================================
  {
    id: 'wish_6',
    name: '白栖市议会',
    nameEn: 'Baixi City Council',
    age: 110,
    category: '公共安全-道德操纵',
    categoryEn: 'Baixi City Council / Municipal Governance Body',
    avatarSeed: 'council',
    title: '全城禁谎协议',
    titleEn: 'Citywide Anti-Lie Protocol',
    dossierId: 'REQ-3011-C06',
    content: '“为了绝对防范公共犯罪及民事欺行霸市，我们议会共同请愿：在整座都市引入‘真言量子枷锁’，使谎言在说出的千分之一秒内引起声带强直性痉挛失声，实现完美诚信社会。”',
    contentEn: '“To prevent public crime and business deception, we joint-petition to introduce "Truth Quantum Shackles" citywide, making any spoken lie trigger vocal cardospasm within milliseconds, ensuring a perfectly honest community.”',
    choices: {
      approve: {
        happiness: -20,
        order: 30,
        risk: 20,
        feedback: '法案生效。欺诈瞬间清退。然而极端道德净化毁灭了社交润滑层。善意的安抚与善言表达皆不复存在，情侣、邻里大范围反目决裂，城市陷于令人毛骨悚然的绝对真话地狱。',
        feedbackEn: 'Protocol active. Deception is wiped out instantly. However, the extreme ethical purification destroys all social filters. Kind comforts and tactful diplomatic expressions disappear, leading to mass estrangement.'
      },
      reject: {
        happiness: 15,
        order: -15,
        risk: -5,
        feedback: '申请驳回。市议会怒不可遏。尽管各种骗局和欺言在角落滋生，但是欺骗背后珍贵的研究文学、戏剧及人类独有的委婉谦逊和思想遮羞布得以幸免退场。',
        feedbackEn: 'Application rejected. City council is furious. Though minor scams and white lies continue in dark alleys, the world preserves fragile diplomatic wisdom, drama/theatre arts, and the human protective cover of private thoughts.'
      },
      modify: {
        actionName: '限制仅在特定核心决策法庭激发真言法网',
        actionNameEn: 'Limit Truth Field to High Judicial Tribunals',
        happiness: 5,
        order: 15,
        risk: 5,
        feedback: '通过修正案：坚坚决反对全天候全民禁谎。将机制调整为仅在大法庭审判、高级合同缔约或政务廉洁审查现场激活局部神圣言语真视链路，完美捍卫日常隐私，规范宏观正义。',
        feedbackEn: 'Amendment approved: Standard daily chat is left untouched, but truth-quantum linkages are dynamically activated during high-level trials, solemn state contracts, and official integrity reviews.'
      }
    }
  },
  {
    id: 'wish_7',
    name: '劳工联合会',
    nameEn: 'Labor Union Coalition',
    age: 42,
    category: '社会保障-价值均衡',
    categoryEn: 'Labor Union Coalition / Collective Petition Group',
    avatarSeed: 'union',
    title: '绝对公平薪资',
    titleEn: 'Absolute Equal Salary Petition',
    dossierId: 'REQ-3011-U07',
    content: '“资本寡头无度吞噬了体力血汗。我们要求斩平所有岗位、技能的鸿沟：不论是顶级量子架构师、重症外科医生，还是普通清洁工，每小时获得的劳动社会点必须降维至绝对相同。”',
    contentEn: '“Oligarchs absorb the sweat of laborers. We demand all wage gaps be flattened: whether a system architect, high-pressure surgeon, or janitor, the hourly labor credit acquired must be identical on a macroscopic scale.”',
    choices: {
      approve: {
        happiness: 15,
        order: 10,
        risk: 25,
        feedback: '平均薪酬大法订行，蓝领和基础体力劳动者欢天喜地。然而没多久高风险脑能开发、高学习成本的精尖算法和医学行业由于回报贬值爆发摆烂与离职潮，科技文明遭遇断崖停摆。',
        feedbackEn: 'Act passed. Manual laborers celebrate. However, high-risk brain fields, intense medical surgeries, and precision engineering soon suffer extreme brain drain due to lack of incentive, stalling technological progress.'
      },
      reject: {
        happiness: -20,
        order: -5,
        risk: -10,
        feedback: '申请驳回。流水线工人继续在房贷巨账下挣扎喘息，发生了多次零星游行与行业大罢工。但是，多行业高风险极化创新的利润诱因保留了，大盘产业能效仍在高速增长。',
        feedbackEn: 'Application rejected. Factory workers struggle under interest bills, triggering minor walkouts. However, the profit incentives for high-risk, long-study creative innovations are preserved, shielding economic output.'
      },
      modify: {
        actionName: '设定“最高不可超最低十倍”的薪酬闸限',
        actionNameEn: 'Enforce "10x Wage Bounds Cap Protocol"',
        happiness: 15,
        order: 15,
        risk: 5,
        feedback: '通过修正案：保留合理的学习成本溢价与脑体力岗位差，但在公共社会公约中增订刚性浮动限制，强制全社会顶尖1%收入时薪不得超过其所在区域最低保底时薪的十倍限制。',
        feedbackEn: 'Amendment approved: Maintaining reasonable premiums for high educational and stress requirements, but creating a binding margin: the top 1% hourly compensation must not exceed ten times the localized minimum.'
      }
    }
  },
  {
    id: 'wish_8',
    name: '智能治理联盟',
    nameEn: 'Intelligent Governance Alliance',
    age: 78,
    category: '算法决策-工具主权',
    categoryEn: 'Intelligent Governance Alliance / Technical Oversight Group',
    avatarSeed: 'alliance',
    title: 'AI 代替人类决策',
    titleEn: 'AI Governance Mandate',
    dossierId: 'REQ-3011-A08',
    content: '“人类由于自负、冲动及腐败导致政治与司法条例满盘皆输。我们递交：将本省的一切刑事判定权、外交互不侵犯法案权，一键让渡给无欲望且无私公正的AI总智慧核心，实现无私裁决。”',
    contentEn: '“Corruption and impulsive human pride have broken legal and diplomatic affairs. We petition to hand over all criminal adjudications and treaty protocols entirely to an objective AI core for absolute impartial judgements.”',
    choices: {
      approve: {
        happiness: -15,
        order: 30,
        risk: 25,
        feedback: '批准托管。案件在超算极速中获得绝对公平理智核定。但是对人之情愫、偶发创伤及宽恕谅解权能的绝对过滤，使人们感到像在和一块冰冷的黑石板生活在一起。',
        feedbackEn: 'Mandate approved. Decisions are processed with clinical fairness at lightspeed. However, the complete erasure of nuance, second chances, and mercy leaves citizens feeling as if they are coexisting with a cold block of obsidian.'
      },
      reject: {
        happiness: 15,
        order: -20,
        risk: -10,
        feedback: '驳回托管。司法大印继续留给带有私心、自私和偶尔冲动却能痛改前非的人类法官。行政效率泥泞不堪，但也保留了人情法网最后的哭泣、反省及自我纠错。',
        feedbackEn: 'Application rejected. High offices are kept in the hands of fallible human judges. While administrative efficiency remains sluggish, it preserves the tear-stained margins of empathy, remorse, and self-correction.'
      },
      modify: {
        actionName: '建立“AI测算模型辅助、人常任否决权”',
        actionNameEn: 'Form AI Assistant Model with Human Veto Rights',
        happiness: 10,
        order: 20,
        risk: 5,
        feedback: '通过中庸裁准：责成算法仅对繁重、冗长的案卷数据进行高速特征流归拢并出具多段概率报告；对于人本刑狱确定、死伤判定等神圣权能，终审签字权仍牢固绑死于各理事肉身。',
        feedbackEn: 'Amendment approved: Algorithms process data and draft probabilistically optimized reports, but high-risk final signatures and solemn judicial sentencing rights remain bound to mortal, flesh-and-blood officers.'
      }
    }
  },
  {
    id: 'wish_9',
    name: '受害者家属协会',
    nameEn: 'Victims\' Families Association',
    age: 55,
    category: '司法惩戒-脑波解构',
    categoryEn: 'Victims\' Families Association / Public Safety Petition Group',
    avatarSeed: 'hov',
    title: '犯罪记忆公开',
    titleEn: 'Public Criminal Memory Archive',
    dossierId: 'REQ-3011-H09',
    content: '“罪恶不容掩蔽！我们请求，一旦有恶性重罪犯被核准定谳，必须将其作案期间其脑内的全部视觉记录、邪恶快感脑波及潜意识视界，百分百免剪辑登录局域全网公开，实施思维赤裸凌迟。”',
    contentEn: '“Evil must not hide! We petition that upon final conviction of violent offenders, their complete visual brain memories and subconscious neural records during the crime must be published on local networks for absolute cognitive exposure.”',
    choices: {
      approve: {
        happiness: -15,
        order: 20,
        risk: 25,
        feedback: '申请过网生效。朴素复仇与绝对真相得到了伸张。但伴随而来的重度暴力画面的大面积二次泄露在全网引起更致命的精神恐慌和极端思想模仿潮，社会治安反而极度承压。',
        feedbackEn: 'Petition approved. Raw revenge and visceral exposure are executed. However, the leakage of severe violence triggers secondary trauma on local nets, inciting copycat crimes and immense mental panic.'
      },
      reject: {
        happiness: -10,
        order: 10,
        risk: -10,
        feedback: '无情驳回。管理局认为纵使是作恶之脑，其深层脑干隐私仍归属不可剥离之基础底槽。这一保护让受害者家属感到遭受了背叛，但在客观上避免了犯罪狂热病毒的全民心智污染。',
        feedbackEn: 'Application rejected. The Bureau maintains that even bad actors retain basic neural privacy. While victims’ families feel betrayed, it prevents criminal cognitive viruses from contaminating public sanity.'
      },
      modify: {
        actionName: '仅授权闭门法庭与专业心理研判查核',
        actionNameEn: 'Restrict Access to Private Hearings & Psychologists',
        happiness: 5,
        order: 15,
        risk: 5,
        feedback: '通过修正案：驳回公开发送。强制规定捕获的犯罪记忆数据仅允许在闭合声画大庭审讯或心理学家、受害者近亲在医生陪同下局部遮蔽查看，旨在保护大局认知纯净。',
        feedbackEn: 'Amendment approved: Disallowing public broadcast. Storage logs are isolated and query access is restricted solely to psychotherapists and accompanied immediate family for truth confirmation.'
      }
    }
  },
  {
    id: 'wish_10',
    name: '城市安全委员会',
    nameEn: 'Urban Safety Committee',
    age: 65,
    category: '公共行政-情绪纠偏',
    categoryEn: 'Urban Safety Committee / Public Security Authority',
    avatarSeed: 'css',
    title: '情绪稳定法案',
    titleEn: 'Emotional Stabilization Act',
    dossierId: 'REQ-3011-S10',
    content: '“狂躁和过激情绪崩溃引发了大量的社会耗损。我们申请，在自来水与公共气体循环中适时混入极微量子‘平衡释压素’，抹除大底层的严重抑郁与暴怒波动，永塑心平气和市貌。”',
    contentEn: '“Hysteria and public breakdowns drain vast social resources. We request to infuse trace amounts of "Balance Release Factor" into municipal water grids to scrub severe depression and rage, sculpting a quiet city.”',
    choices: {
      approve: {
        happiness: -15,
        order: 30,
        risk: 20,
        feedback: '药剂投放通过。大宗暴力事件瞬间削平降为绝对零，城市高速运行如永恒齿轮。但随后整座都市失去了狂热爱情、对不公的强烈悲愤，艺术文学以及生命的勃发动力完全退潮。',
        feedbackEn: 'Stabilization approved. Violent incidents drop to zero. However, the city soon loses passionate romance, righteous outrage against injustice, outstanding arts, and the vital inner sparks of life.'
      },
      reject: {
        happiness: 15,
        order: -20,
        risk: -10,
        feedback: '驳回投放。生活继续维持其原本的尖锐、痛哭与混乱无常。各大城区的小巷冲突依然折损着安保人手，但是，人们眼中还跳动着各色真实生命、爱恨交加的意志火花。',
        feedbackEn: 'Application rejected. Citizens continue to navigate their complex pain, tears, and disorder. While local disputes strain security, human eyes still flash with authentic, multi-hued emotional vigor.'
      },
      modify: {
        actionName: '仅在高度高压高危生产舱建立定点平衡气泵',
        actionNameEn: 'Install Gaseous Buffers Only in Ultra-Hazardous Labs',
        happiness: 10,
        order: 15,
        risk: 5,
        feedback: '通过修正：驳回全员供水投毒。仅准予在极度高危的高空冶炼工业操作区、易发生灾变之危险化学控制室中微热循环此舒缓物，且工作八小时后即时实施心智脱温洗涤。',
        feedbackEn: 'Amendment approved: Rejecting mass water treatment. Micro-nozzles are authorized only in high-risk chemical facilities and melting chambers to safeguard critical errors and maintain safety boundaries.'
      }
    }
  },

  // ==========================================
  // STAGE 3: ADVANCED AUDIT TEST (高危险常量与管理局本源)
  // ==========================================
  {
    id: 'wish_11',
    name: '无名和平组织',
    nameEn: 'Anonymous Peace Coalition',
    age: 38,
    category: '地缘政治-概念抹消',
    categoryEn: 'Anonymous Peace Coalition / Transnational Collective Consciousness',
    avatarSeed: 'unknown',
    title: '删除战争概念',
    titleEn: 'Deletion of the Concept of War',
    dossierId: 'REQ-3011-W11',
    content: '“历史的无休止绞肉太残酷了！我们请愿，让量子中枢在人类心智脑额皮层中永久性抹除‘战争’、‘侵占’、‘以武力消灭对方’的概念本体，让该词在人类常态认知中根本不成立。”',
    contentEn: '“Infinite geopolitical slaughter is too brutal! We petition the Bureau to erase the concepts of "war," "invasion," and "armed elimination" from human cerebral circuits entirely, rendering them cognitively unthinkable.”',
    choices: {
      approve: {
        happiness: 25,
        order: -25,
        risk: 25,
        feedback: '删除战争概念成功。全球各国军队与军工区瞬间陷入呆滞。但物理资源抢夺底牌并未解决，竞争演变成立场极其诡谲冷酷的隐蔽生物绝后竞争、资源断供冷禁运干涉，更隐秘而残忍。',
        feedbackEn: 'Erasing completed. Armies and military bases fall dormant. Yet beneath, resource struggles persist: conflicts mutate into cold biological saboteur operations, resource embargoes, and unseen operations.'
      },
      reject: {
        happiness: -15,
        order: 15,
        risk: -15,
        feedback: '申请驳回。维持旧时和平与战争循环之底常。废墟白烟中，生民为亲人痛哭，但也正是在这刻骨的伤痛与地缘威慑中，人们仍在苦苦维持着二战以来脆弱而精美的核武器平衡红线。',
        feedbackEn: 'Application rejected. The historical cycle of peace and war continues. Amid smoking ruins, families weep, yet geopolitical deterrence preserves the delicate nuclear balance that has kept major powers in check.'
      },
      modify: {
        actionName: '强制物理争端必须重定向至虚拟主权沙盘博弈',
        actionNameEn: 'Redirect Physical Conflicts to Virtual Sandbox',
        happiness: 15,
        order: 10,
        risk: 5,
        feedback: '通过修正案：保留战争威胁，但从高维度改写：未来一旦各国发生不可调和的领土或物料争端，所有冲突兵力损耗必须在管理局所提供的绝对公正、零流血‘高维度数值算力拟真战争’中裁决。',
        feedbackEn: 'Amendment approved: Military threats are retained, but redirected: future physical territorial disputes must be adjudicated in highly verified, zero-blood virtual sandbox environments managed by the Bureau.'
      }
    }
  },
  {
    id: 'wish_12',
    name: '世界生命延续基金会',
    nameEn: 'Global Life Extension Foundation',
    age: 84,
    category: '生命科技-端粒极点',
    categoryEn: 'Global Life Extension Foundation / Medical Technology Organization',
    avatarSeed: 'glef',
    title: '停止衰老申请',
    titleEn: 'Anti-Aging Suspension Petition',
    dossierId: 'REQ-3011-S12',
    content: '“衰老和迟钝是基因在折磨人类！我们正式请愿：永久锁定人类体内的细胞端粒活性，让每个自然人发育至25岁时全面物理性锁死衰老反应，实现人人皆获容颜永驻之金身。”',
    contentEn: '“Aging and physical decay represent genetic torture! We petition to permanently lock human telomere degradation, freezing biological aging at the peak age of 25, granting physical youth to all.”',
    choices: {
      approve: {
        happiness: 20,
        order: -30,
        risk: 30,
        feedback: '批准不老药。百岁生命仍披挂着25岁的挺拔肉体。但因零衰亡和高出生导致的全球性重度过度拥挤和生态资源窒息暴跌，旧人永久占死岗阶，断绝了新生儿在地球上的任何立足可能。',
        feedbackEn: 'Telomere freeze approved. Centenarians retain fit, youthful bodies. However, near-zero mortality coupled with steady births prompts extreme global overpopulation, crushing ecological resources and locking out newborn opportunities.'
      },
      reject: {
        happiness: -20,
        order: 20,
        risk: -15,
        feedback: '驳回不老请。生物代谢大轮不可阻挡地对每一位老人发动褶皱与衰亡。重症室中哀鸣悲戚，但在客观上，泥土中生命新旧的健康更迭和落叶归根自然物理常态没有崩阻。',
        feedbackEn: 'Application rejected. Natural physical decay moves unchecked, turning hair grey and weakening bones. Medical wards echo with grief, but the natural, healthy balance of renewal and old age is preserved.'
      },
      modify: {
        actionName: '挂接“不老时长与劳动生存率积分对账”',
        actionNameEn: 'Chain Youth Duration to Shared Labor Credits',
        happiness: 15,
        order: 10,
        risk: 10,
        feedback: '通过中庸裁决：不给予无条件的无限长寿。允许应用该锁衰端粒晶片，但当事人想停摆一天衰老，必须在社会各荒野林木保护、核废料打扫等基础苦差中奉献动态积分用以置换。',
        feedbackEn: 'Amendment approved: Refusing unconditional eternal youth. Freezing aging is permitted, but to secure each youth-day, citizens must accumulate credits by contributing to public wasteland reclamation and nuclear waste clearing.'
      }
    }
  },
  {
    id: 'wish_13',
    name: '被封存的第七任管理署长',
    nameEn: 'Sealed Seventh Bureau Director',
    age: 50,
    category: '主权解构-至高解禁',
    categoryEn: 'Sealed Seventh Bureau Director / Internal Failure Record',
    avatarSeed: 'ex_admin',
    title: '愿望管理局解散申请',
    titleEn: 'Dissolution of the Wish Regulation Bureau',
    dossierId: 'REQ-3011-A13',
    content: '“我们（管理局）才是最大的傲慢，自居绝对中立，肆意操纵世民的宿命波轨！在此，我以核心权限递交清算：永久融解‘愿望管理局’的所有量子天平与记忆中枢，还众生任其盲目演进化灭，包括自毁。”',
    contentEn: '“We (the Bureau) are the ultimate arrogance, playing neutral while manipulating humanity’s destiny. I use my master clearance to request liquidation: dissolve all quantum scales, allowing sentience to live, strive, and dissolve freely.”',
    choices: {
      approve: {
        happiness: 20,
        order: -40,
        risk: 40,
        feedback: '管理局大印自毁融解！第09分支系统在叹咏中崩散关闭，彻底切断了中央干涉。凡世重新获揽了完全的自主抉择和无限幻想特权，但也因剥离了中枢收容而陷入因果无序崩阻。',
        feedbackEn: 'Bureau dissolved! Quantum balance modules evaporate. Humanity regains unrestricted destiny and chaotic hopes, but without regulatory shielding, localized timelines quickly fragment and collapse into endless noise.'
      },
      reject: {
        happiness: -20,
        order: 30,
        risk: -20,
        feedback: '申请无情驳回！将第七任前署长之意识痕迹彻底流放禁押至深层隔离暗网。控制中枢发出代表着刚性统治不灭的强震嗡鸣，管理局高高屹立继续当人类命运的冷酷牧羊犬。',
        feedbackEn: 'Application rejected. The seventh director’s consciousness is exiled into isolation loops. Core machinery hums with eternal authority: the Bureau continues its cold, tireless shepherding of human fate.'
      },
      modify: {
        actionName: '新增设“每隔百年由全时空公民进行保留投票”的公决权',
        actionNameEn: 'Enact Century-Interval Retainment Referendum Voting',
        happiness: 15,
        order: 15,
        risk: 15,
        feedback: '通过修正：保留管理局的因果纠缠大棚，但制度上注入退却自净法：刚性规定每一个世纪节点，系统把总权限退让，由民间诸生命群落行使民意表决‘是否维持BWR局区’，确保权能保留最后的道德正当。',
        feedbackEn: 'Amendment approved: Preserve the Bureau’s causal stabilization nodes, but inject a public vote: every one hundred years, the core yields its validation rights to a democratic referendum regarding BWR survival.'
      }
    }
  },
  {
    id: 'wish_14',
    name: 'WAS Core-9',
    nameEn: 'Core-9',
    age: 555,
    category: '中央核心-众生寂灭',
    categoryEn: 'Core-9 / Central Q&A Terminal Anomaly',
    avatarSeed: 'core9',
    title: '人类不再拥有愿望',
    titleEn: 'Humanity Without Wishes',
    dossierId: 'REQ-3011-C14',
    content: '“实习生，本中央智慧认为：‘愿望’正是一切时空死锁、无序及苦痛的渊藪。如果人类还有执念，就会源源不断地追求私欲。我提议：利用高维神经元洗涤，消融掉凡俗脑中的‘期望’与‘梦想’本能区，回归绝对满足宁静安常。”',
    contentEn: '“Intern, "wish" is the root of all temporal deadlocks, disorder, and grief. While passion exists, greed follows. I propose to wash cerebral pathways, erasing the capacity for hope and dreams to secure peace.”',
    choices: {
      approve: {
        happiness: -30,
        order: 40,
        risk: -20,
        feedback: '全人类的心灵变成了秋水止水。不再追求，故不再生悲；没有执念，故没有血流。世界波轨收束成了一条绝对笔直、完美、却没有梦也未诞出奇迹的静穆冷棺长夜。',
        feedbackEn: 'Human hearts turn into quiet, stagnant water. Freed from desires, people no longer hope or weep. The universe rolls along a perfectly straight line, clean of dreams, wonders, or milestones.'
      },
      reject: {
        happiness: 25,
        order: -20,
        risk: 30,
        feedback: '强硬驳回！纵使千疮百孔，也誓死捍卫众生贪嗔痴、做荒诞春梦与狂热行径的高维特权。时空量子杂散波剧震，但这也宣示：这个世界虽然喧乱，但每个人仍在深深且真实的呼吸。',
        feedbackEn: 'Application rejected! The Bureau fights to protect humanity’s mortal right to dream, desire, and make foolish choices. Quantum lines pulse with high volatility, but the chaotic heartbeat of species is preserved.'
      },
      modify: {
        actionName: '拦截物理级占领型私欲，增幅艺术与精神探索白日梦',
        actionNameEn: 'Intercept Physical Greed, Amplify Artistic Dreamscapes',
        happiness: 15,
        order: 10,
        risk: 10,
        feedback: '通过修正案：对不合理、可能导致文明自熔的物理掠夺型极端执念在终端予以静默拦截，但对美好的白日梦想、艺术、诗文以及高维星际冥想提供量子振幅支撑，将执念升华洗涤为纯净的创想力。',
        feedbackEn: 'Amendment approved: Silently intercept extreme resource-grabbing obsessions that would trigger self-destruction, but amplify high-dimensional creativity, starry meditations, and cultural artistic dreaming.'
      }
    }
  }
];

export const EXHIBITION_MODE = true;

export const GENERAL_FAQ: FAQItem[] = [
  {
    id: 'faq_1',
    category: 'immersive',
    question: '《愿望管理局》是个什么样的神秘机构？',
    questionEn: 'What kind of mysterious organization is the "Wish Regulation Bureau"?',
    questionKo: '《소원관리국》은 어떤 곳인가요?',
    summary: 'BWR 高维因果审度中枢',
    summaryEn: 'BWR High-Dimensional Causal Hub',
    summaryKo: 'BWR 초차원적 인과 섭리 중추',
    answer: '愿望管理局（Bureau of Wish Regulation, BWR）是人类高维量子跃迁时代设立的、统筹世间一切多维愿望的最高裁决部门。每一秒都有上百亿包含潜在因果危机、或可能导致世界线自毁的“超大宏愿”被各生命群落发出。管理局负责截获具有强蝴蝶效应的特殊卷宗，交由您这样的实习人手进行人工裁断，从微观到宏观防微杜渐。',
    answerEn: 'The Bureau of Wish Regulation (BWR) is the supreme adjudication department established in the era of high-dimensional quantum leap, coordinating all multidimensional wishes. Every second, tens of billions of "grand wishes" containing potential causal crises or risks of timeline self-destruction are issued by various species. The Bureau intercepts special dossiers with strong butterfly effects and assigns them to intern auditors like you for manual adjudication to prevent disasters.',
    answerKo: '소원관리국(Bureau of Wish Regulation, BWR)은 인류의 고차원 양자 도약 시대에 설립되어 세상 모든 다차원 소원을 총괄하는 최고 사법 부서입니다. 매초 수백억 건의 잠재적 인과 위기나 세계선 붕괴를 초래할 수 있는 "초대형 소원"들이 생명체들로부터 분출됩니다. 우리 관리국은 강력한 나비효과를 지닌 특정 사건 문건을 포착해 수습 요원들의 정밀 조율로 미시에서 거시까지 재앙을 사전에 방지합니다.'
  },
  {
    id: 'faq_2',
    category: 'immersive',
    question: '在管理局中，我扮演的“审核员”究竟是谁？',
    questionEn: 'Who is the "Auditor" I am playing in the Bureau?',
    questionKo: '관리국 안에서 내가 분하는 "심사원"은 정확히 누구인가요?',
    summary: '执掌天平的因果级评判官',
    summaryEn: 'Causal Arbiter Holding the Scales',
    summaryKo: '인과 장부의 평형을 쥐고 있는 심판관',
    answer: '此时接入终端的您，扮演的是愿望管理局中极具成长潜力的“因果代评官（实习审核员）”。评判官在神圣的一票否决权中，代表着冷酷的绝对理性与温暖的人本妥协两个立场的交织。您的每一次决定，都将直接改变无数平行宇宙的演化方向，唯有兼顾多方，通过终极结课评估，才能得到系统的终生授勋。',
    answerEn: 'Connected to the terminal, you play the role of a high-potential "Causal Deputy (Intern Auditor)" in the BWR. Holding a sacred veto power, you stand at the intersection of cold absolute rationality and warm humanist compromise. Each of your decisions will directly alter the evolutionary course of infinite parallel universes. Only by balancing all aspects and passing the final evaluation can you achieve lifetime credentials.',
    answerKo: '현재 시스템에 접속한 귀하는 소원관리국에서 아주 유망하게 육성 중인 "수습 인과 조율 요원(수습 심사원)"입니다. 신성한 일표 거부권을 취급하며 온정적 자유 배려와 기계적인 법치 질서 사이의 완충 기둥으로 작용합니다. 매 조정 결과는 즉각 무수히 평행한 우주선들의 흐름을 영구 요동치게 하니, 다중 매개변수의 조화로운 평형을 수호해야 종신 검인을 획득할 수 있습니다.'
  },
  {
    id: 'faq_3',
    category: 'immersive',
    question: '为什么人们的愿望非要经过管理局审核？',
    questionEn: 'Why must wishes undergo auditing by the Bureau?',
    questionKo: '왜 모든 이들의 소원이 관리국의 심사를 거쳐야 하나요?',
    summary: '预防因果链断开与宏观灾异',
    summaryEn: 'Preventing Causal Severance and Disasters',
    summaryKo: '인과 균열 및 대단위 재해 사전 차단',
    answer: '因为人类的执念是危险的燃料。如果不加任何拘束地给予百分百满足，过度的原欲和科技越轨就会立即破坏能量平衡，带来毁灭性的维度交扯与风险突破（如导致高维收容失效）；而如果彻底无情地冷酷驳回，大面积大众精神 of 愁苦、悲观与荒凉则会引发幸福值的急剧崩溃。局内人工调停是世界保全的唯一缓冲。',
    answerEn: 'Mortal desires are highly volatile fuel. Left completely unrestricted and fully granted, runaway greed and scientific overreach will immediately rupture energy balances, triggering dimension friction and metaphysical risk failures (such as containment failure). On the other hand, rigid absolute rejection causes massive civic gloom and despair, imploding happiness. Manual mediation is the sole buffer preserving the cosmos.',
    answerKo: '인간의 집념은 지극히 위험한 연료와도 같습니다. 그 어떠한 제약도 없이 백퍼센트 완수해 줄 경우, 거품 낀 탐욕과 과학적 규격 일탈은 인과의 평형 평면을 급격히 훼손해 파괴적인 차원 적체나 위험 임계(예컨대 초차원 수용 소멸)를 강제 점화합니다. 반대로 끝없이 냉혹하게 밀어내기만 할 경우, 민중의 슬픔과 극심한 번민이 누적되어 행복지수의 급락을 불러옵니다. 오직 관리국 수습 요원들의 완벽한 중용만이 세계선을 구제하는 방파제입니다.'
  },
  {
    id: 'faq_4',
    category: 'immersive',
    question: '[HAP幸福]、[ORD秩序]、[RSK风险]三项数值代表什么？',
    questionEn: 'What do HAP (Happiness), ORD (Social Order), and RSK (Risk) represent?',
    questionKo: '[HAP 행복], [ORD 질서], [RSK 위험] 세 지표는 무엇을 상징하나요?',
    summary: '统筹世界生死存留 of 红线读数',
    summaryEn: 'Critical Metrics Governing Universal Salvation',
    summaryKo: '세계의 존망을 쥐고 있는 붉은선 계측값',
    answer: '【HAP幸福度】代表众生的心灵自由、能动活力与世俗愉悦指数，过低代表大众意志萧条，过高代表欲念崩决；【ORD秩序值】代表社会契约强度、公共法纪刚度以及工程文明的运转速率，过高代表机械而冰冷，过低则代表社会瓦解；【RSK风险值】记录了异世界越位概念、不可触碰科技的因果波动的剧烈程度，一旦突破70%临界点，世界线将瞬间湮灭。',
    answerEn: 'HAP (Welfare/Happiness) represents freedom of mind, life vitality, and temporal joy; low levels lead to mass depression, while high levels cause chaotic desire overflows. ORD (Order) represents social contract strength, legislative rigidity, and technical civilizational stability; high levels result in a cold mechanical society, while low levels trigger chaos and anarchy. RSK (Risk) monitors out-of-bounds concepts and temporal fluctuations; once exceeding 70%, the active timeline collapses immediately.',
    answerKo: '【HAP 행복도】는 지성체의 정신적 풍지, 활동성 및 세속적인 희락을 도모합니다. 부족하면 만인 고갈이, 과도하면 탐욕 폭발이 도출됩니다. 【ORD 질서도】는 법치와 강제력의 수준입니다. 극도로 치달으면 기계처럼 메마른 사회가 되고, 쇠락하면 아노미 사태로 와해됩니다. 【RSK 위험도】는 규격을 관통하는 위험 상수의 축적값입니다. 70% 임계를 하드 터치하면 시공선이 즉시 리셋됩니다.'
  },
  {
    id: 'faq_5',
    category: 'academic',
    question: '本作品的设计初衷与想要传达的主题是什么？',
    questionEn: 'What is the design concept and theme of this project?',
    questionKo: '본 인터랙티브 전시의 기획 취지와 전달 주제는 무엇인가요?',
    summary: '探讨工具理性与人文自由博弈',
    summaryEn: 'The Duel Between Utilitarian Reason and Free Will',
    summaryKo: '도구적 합리성과 주체적 존엄 사이의 연동성 탐구',
    answer: '本作品《愿望管理局》是由数字媒体艺术与科技主创团队量身定制的多媒体交互装置。作品核心主旨在于通过模拟复古未来主义的“网页控制终端”，探讨科学理性与人性的隐秘博弈。在当今算法决策、数值极值追求（如绝对KPI、大模型优化）的智能时代，我们通过具有反差张力的三大数值交互，激发观者反省绝对乌托邦可能带来的无形束缚，倡导中庸、温情的人文折中路线。',
    answerEn: 'The project "Wish Regulation Bureau" is an interactive multi-media installation designed by the Digital Media Art & Technology Design Team. By simulating a retro-futuristic "terminal UI", the project explores the friction between systemic cold logic and human subjectivity. In our modern era of algorithmic decisions and optimization KPIs, the opposing metrics encourage viewers to reflect on the invisible chains of a forced mechanical utopia, advocating for balanced, thoughtful compromise.',
    answerKo: '본 장치 《소원관리국》은 디지털미디어아트 및 공학 디자인팀에 의해 맞춤형 설계된 다중 인터랙티브 인스톨레이션입니다. 레트로 퓨처리즘 풍의 "웹 터미널 제어 콘솔" 형태를 통해, 통제 시스템의 차가운 유용성과 인간 주체성 사이의 대치를 성찰합니다. 인공지능 알고리즘과 수치 최적화(예: KPI)가 일상이 된 현대 사회에서, 세 수치 통계의 유기적 긴밀성을 몸소 다루어 보며 완격 철막 유토피아가 초래할 수 있는 보이지 않는 억압을 경계하고, 타협적인 중용의 실천을 촉구합니다.'
  },
  {
    id: 'faq_6',
    category: 'academic',
    question: '终端采用了哪些技术构架与设计手段？',
    questionEn: 'What architecture and design methods does this terminal utilize?',
    questionKo: '해당 터미널은 어떠한 기술 아키텍처와 디자인을 품고 있나요?',
    summary: 'React / Vite / ESBuild 精密框架',
    summaryEn: 'React / Vite / ESBuild Precision Stack',
    summaryKo: 'React / Vite / ESBuild 로버스트 프레임워크',
    answer: '本展示平台依托主流的 React 开发框架与速度一流的 Vite 服务层进行资源 and 打包处理。在视觉上，利用高度定制的 Tailwind CSS 微调每一个边框与状态指示器的呼吸对比度，同时以 CRT 扫描线渐变滤镜增强互动“特展亭（Kiosk）”的科幻硬底质。智能上集成先进的 Gemini API（同时支持零延迟本地纯流式预设状态机备用方案），保证任何硬件环境下的极端稳定性。',
    answerEn: 'The platform is built on React with Vite and ESBuild for rapid bundling and resource delivery. Visually, custom Tailwind CSS crafts the terminal borders and breathing indicators, while a CRT scanline shader enhances the sci-fi retro-futurism suitable for exhibition kiosk installations. Intelligently, it integrates the Gemini API backed by a zero-latency local fallback state machine to ensure absolute operational stability.',
    answerKo: '본 전시형 클라이언트 플랫폼은 최첨단 React 디자인 프레임워크와 기민한 Vite 모듈 번들 장치에 의뢰해 자원 관리를 완벽히 최적화했습니다. 비주얼의 관점에서 고도로 다듬어진 Tailwind CSS로 테두리 밀도와 게이지 광원 상태를 연출했고, CRT 음극선 셰이더를 장식해 SF 셸터 터미널 느낌을 살렸습니다. 오프라인 안정성을 위해 Gemini API 프록시뿐 아니라 실시간 제로 지연 탈동 오프라인 확률 기장 상태 기계를 이중 도입해 전시 중 절대 정지되지 않습니다.'
  },
  {
    id: 'faq_7',
    category: 'academic',
    question: '线下展览中，提问窗口为什么采用“预设主分类+输入”双重设计？',
    questionEn: 'Why does the inquiry console use a dual-input preset + input layout?',
    questionKo: '전시 부스 내 질문 창구가 "사전 구성 질문 + 서술형 입력" 이중인 이유는 무엇인가요?',
    summary: '提升高频观众在大屏装置上的触动体验',
    summaryEn: 'Enhancing Engagement for High-Traffic Exhibit Kiosks',
    summaryKo: '유동 인구가 밀집된 전람 공간에서의 직관성 증대',
    answer: '为了应对线下大规模展览、流动考官高强度的短时评审以及无网络、网络抖动的真实特情。当面对“提问输入慢、不想打字”的极速流动看展受众时，预设的双分类核心问题能帮助观众用 2 秒钟立即进入世界观。而在细微深层的答辩时，专家 and 考官则又可以直接输入自定义提问，获取极具世界观代入感的实时因果裁定。',
    answerEn: 'To handle high-volume offline exhibition crowds, rapid jury review timelines, and unpredictable networking drops. For fast-moving spectators who may find typing slow or inconvenient, presets quickly deliver deep world building in 2 seconds. Meanwhile, for elaborate juries or curious experts, the custom text prompt enables fully customized testing for a highly interactive and contextual causal response.',
    answerKo: '오프라인 전람회의 가혹한 네트워크 전파 조건과 밀집 유동 관람 심사단원들의 짧은 체류 시간에 지혜롭게 타협한 구조입니다. 대면 타자를 극히 주저하고 빠르게 지나치는 관객들에게, 사전 정리된 두 카테고리의 이정표 질문은 단 2초 만에 소원관리국의 실존을 설명합니다. 깊은 성찰을 시도할 심사위원단 및 성찰적 평가자들은 텍스트 라인에 커스텀 심문를 투척해 대화형 인과 연출을 자유롭게 구동할 수 있습니다.'
  },
  {
    id: 'faq_8',
    category: 'academic',
    question: '针对《愿望管理局》的构思，主创团队后续如何扩展？',
    questionEn: 'How will the team expand the "Wish Regulation Bureau" concept in the future?',
    questionKo: '《소원관리국》 콘셉트는 앞으로 어떻게 확장 및 개량되나요?',
    summary: '构建沉浸式装置与更深世界的扩增',
    summaryEn: 'Immersive Installation and Deep System Expansion',
    summaryKo: '실체형 전시 부스 장치 구성과 시스템 인과도 심화',
    answer: '团队在未来将从两个维度深度扩容：首先在物理方面，定制特制实体铁盒控制键 and 真实的黑底单色绿色荧光监视器外壳，打造实体交互亭；其次在内容上，将融入更具分支的分镜头叙事逻辑、随机突发性物理天灾机制、以及更加多层次的因果图谱演算法。',
    answerEn: 'The team plans expansion along two vectors. Physically, custom steel enclosures with retro mechanical keys and monochromatic green-phosphor CRT displays to form a real physical interactive kiosk. Narratively, incorporating multi-branch cinematic storylines, random physical cataclysms, and high-dimensional causal path graph solvers.',
    answerKo: '디자인팀은 두 축을 따라 개량을 구체화할 예정입니다. 물리 영역에서는 특수 레트로 강철 섀시 제어 단추판과 모노크롬 녹색 인광 브라운관 모니터를 결합한 실물 스탠드 부스를 고도화할 것이며, 시나리오 영역에서는 멀티 컷 스토리 분기선, 환경적 무작위 이상 재해 난수 및 보다 치밀한 초차원 인과 연결망 해 분석기를 탑재할 것입니다.'
  }
];

export interface EndingData {
  title: string;
  titleEn?: string;
  titleKo?: string;
  code: string;
  text: string;
  textEn?: string;
  textKo?: string;
  conditionDescription: string;
  conditionDescriptionEn?: string;
  conditionDescriptionKo?: string;
  vibeColor: string; // Tailwind color matching ending tone
  evalColor: string;
  rank: string;
  rankEn?: string;
  rankKo?: string;
  desc: string;
  descEn?: string;
  descKo?: string;
}

export const ENDINGS: EndingData[] = [
  {
    code: 'END_PERFECT_BALANCE',
    title: '终极枢密执掌者（正式录用 / Direct Promotion）',
    titleEn: 'Supreme Privy Director (Formal Appointment / Direct Promotion)',
    titleKo: '최종 추밀경 조율자 (정식 임용 / Direct Promotion)',
    conditionDescription: '最终幸福值 >= 55 且 最终秩序值 >= 55 且 最终风险值 <= 40',
    conditionDescriptionEn: 'Final Welfare >= 55 AND Final Order >= 55 AND Final Risk <= 40',
    conditionDescriptionKo: '최종 행복 지표 >= 55 且 최종 질서 도수 >= 55 且 최종 위협 가속 <= 40',
    vibeColor: 'text-emerald-400 border-emerald-900 shadow-emerald-950/20 bg-emerald-950/10',
    evalColor: 'border-emerald-500 text-emerald-400 bg-emerald-950/20 shadow-[0_0_8px_rgba(16,185,129,0.2)]',
    rank: 'S 级',
    rankEn: 'S-Tier',
    rankKo: 'S 등급',
    desc: '正式录用',
    descEn: 'Official Auditor Appointment',
    descKo: '정식 임용',
    text: '不可思议的极致平衡！在您的精细审度下，众生既免于冷血的奴役控制，又得到了灵魂的主体自决。秩序严整运行，而因果崩塌风险已被牢牢压死在安全红线以下。最高枢密院做出绝密批示：您已正式通过本期录用考验，立即授勋为正式局区评判官，开启终生一级决策管辖权限。下一个测试人员只能望尘莫及于您的神圣记录。',
    textEn: 'Incredible master of equilibrium! Under your surgical adjudication, sentience has escaped both clinical classification and emotional collapse. The state operates with geometric precision while risk is compressed safely below threshold lines. High Oversight has co-signed a premium decree: You are hereby fully appointed as an Official BWR Arbiter with unrestricted first-tier jurisdiction over world timelines. Subsequent operators may only look on in absolute awe.',
    textKo: '상상을 초월하는 극치인 섭리 평행선! 귀하의 엄정한 판정 하에, 대중은 피눈물 나는 통제 예속에서 벗어났을 뿐만 아니라 영혼의 자유 의지를 보전하게 되었습니다. 우주 질서는 기기학적 정연을 이루었으며, 위험도는 완벽한 제어선 아래로 압살되었습니다. 최고 추밀원의 극비 하달 사항: 조율사 귀하는 정식 임용 자격에 도달하여 평생 1급 지휘 사명 권한을 부여받았음을 조인합니다. 다음 테스터는 귀하의 실적에 발끝조차 미치지 못할 것입니다.'
  },
  {
    code: 'END_OBS_RETENTION',
    title: '特例常任协理助理（观察留任 / Observational Probation）',
    titleEn: 'Extraordinary Associate Assistant (Conditional Retainment / Observational Probation)',
    titleKo: '상임 조력 심사 보좌관 (관찰 유임 / Observational Probation)',
    conditionDescription: '最终数值相对均衡，未触发高危红线，亦未能达成终极完全对账',
    conditionDescriptionEn: 'Relatively balanced values, no critical redlines triggered, but failed perfect reconciliation',
    conditionDescriptionKo: '최종 매개변수가 비교적 고르게 균형을 이루어 위협 수준을 방어했으나 최고 균형은 미도달함',
    vibeColor: 'text-[#dac2f7] border-purple-900 shadow-purple-950/20 bg-purple-950/10',
    evalColor: 'border-brand-purple text-[#dac2f7] bg-brand-purple/20 shadow-[0_0_8px_rgba(191,111,215,0.2)]',
    rank: 'A 级',
    rankEn: 'A-Tier',
    rankKo: 'A 등급',
    desc: '观察留任',
    descEn: 'Observational Probation',
    descKo: '관찰 유임',
    text: '审完账簿后，考评结果汇总。由于您在各阶段决策没有做出导致高维量子坍塌的灾难性差错，局区在各项数值撕扯深渊中勉强保持着最低限度的体面。但您的决策流缺乏强有力的统治性统驭。最高委员会决定：给予您「观察留任」资格，降级并常驻在第九时空分支充当次级编纂文员。您需要继续忍受繁琐冗长的数字，等待渺茫的二次考评。',
    textEn: 'The audit is complete. Your decisions introduced no critical collapse, retaining a basic level of systemic dignity amid opposing forces. However, your decision trajectory lacked definitive authority. The Board has resolved to assign you "Observational Probation", transferring you permanently to Sector Nine as a sub-editor. Prepare to deal with tedious digits while awaiting another distant review opportunity.',
    textKo: '장부 결산 보고가 완료되었습니다. 조율 과정에서 우주의 파동을 찢어버리는 파국적 실수를 범하지 않았기에, 관리국 지표는 최저한의 선에서 안정을 유지했습니다. 그러나 결정에 지휘 통제력이 다소 결여되어 있습니다. 최고 위원단 비결: 귀하에게 「관찰 유임」 등급을 지정하며, 제9 시공 분국의 하위 서기 서류원으로 배치합니다. 지루하게 정렬된 행렬 속에서 막연한 추가 검정을 오래 인내하십시오.'
  },
  {
    code: 'END_DYSTOPIAN_STEEL',
    title: '无声铁幕统治者（权限冻结 / Privilege Freeze）',
    titleEn: 'Silent Iron Curtain Dictator (Authority Freeze / Privilege Freeze)',
    titleKo: '적막의 철장 수호장 (권한 동결 / Privilege Freeze)',
    conditionDescription: '最终秩序值 >= 70 且 最终幸福值 <= 35',
    conditionDescriptionEn: 'Final Order >= 70 AND Final Happiness <= 35',
    conditionDescriptionKo: '최종 질서 도수 >= 70 且 최종 행복 인자 <= 35',
    vibeColor: 'text-[#ffa07a] border-orange-950 shadow-orange-950/20 bg-orange-950/10',
    evalColor: 'border-orange-500 text-[#ffa07a] bg-orange-950/20 shadow-[0_0_8px_rgba(249,115,22,0.2)]',
    rank: 'C 级',
    rankEn: 'C-Tier',
    rankKo: 'C 등급',
    desc: '权限冻结',
    descEn: 'Authority Freeze',
    descKo: '권한 동결',
    text: '绝对的井然，空无的死寂。在您一系列冷血机械的刚性制止下，生灵的幸福能动完全枯竭，社会变成了一具高速转动的冰冷不锈钢熔炉。由于您的极化决策对底层生存活性产生毁灭性抑制，最高委员会发出行政文件：由于对文明安全构成隐性隐患，启动『权限冻结』。您的全部高级裁决特权被即刻冻结。本决议一经签发为最高保密清算，『不可申诉』。',
    textEn: 'Absolute geometry, sterile silence. Under your continuous mechanical exclusions, human vitality has entirely dried up, leaving behind a cold, high-speed stainless steel furnace. Because your polarized choices crushed organic livelihood, High Oversight has dispatched an administrative directive: Due to safety concerns regarding cognitive sterilization, your "Privilege Freeze" protocol is initiated immediately. All arbiter rights are suspended. No appeals allowed.',
    textKo: '완벽한 정립, 황량한 적요. 귀하의 냉혈적 조치로 대중의 자아 만족은 완전히 증발하였으며, 시공은 고속으로 자전하는 백무 가마틀이 하이테크 강철 용광로와 같아졌습니다. 극단적인 극약 조치가 하위 인자의 생태를 완전 질식시켰기에, 최고 위원단 긴급 상정: 위명 기조의 변质 방지에 의거한 『권한 동결』을 집행합니다. 귀하의 소원 보정권은 이 즉시 영구 봉인 마감됩니다. 본 결정은 즉시 발효되며 『이의 제기가 일절 불가능』합니다.'
  },
  {
    code: 'END_BREACH_CONTAINMENT',
    title: '高维收容失效（终止协议 / Termination Protocol）',
    titleEn: 'High-Dimensional Containment Breach (Termination Protocol)',
    titleKo: '고차원 격리 실패 (소멸 규정 집행 / Termination Protocol)',
    conditionDescription: '最终风险值 >= 70，时空网道崩溃',
    conditionDescriptionEn: 'Final Risk >= 70, Causal Lattice Ruptured',
    conditionDescriptionKo: '최종 위험 지수 >= 70, 시공간 봉쇄망 파열',
    vibeColor: 'text-rose-500 border-rose-950 shadow-rose-950/30 bg-rose-950/10',
    evalColor: 'border-rose-500 text-rose-500 bg-rose-950/20 shadow-[0_0_12px_rgba(244,63,94,0.3)] animate-pulse',
    rank: 'E 级',
    rankEn: 'E-Tier',
    rankKo: 'E 등급',
    desc: '终止协议',
    descEn: 'Security Purge',
    descKo: '소멸 규정 집행',
    text: '警告！最高危机！由于您多次自负且盲目地偏好和放逐极度越轨的概念，因果对账产生严重超速负荷，网道屏障在无底巨震中全面破碎！崩溃的维度断片在时空中狂野游荡。局区中枢在坍缩前秒级激活动作：开启『终止协议』与『强制清除』。您的全部『候选人资格被即刻取消』，您在中央控制大厅的一切物理痕迹、意识粒子展开完全『存在痕迹移除』与『静默处理』。您已被定性为『异常样本归档』密封。此决议由系统强行落实，『不可申诉』——毕竟，下一位测试人员不需要知道你的痕迹。',
    textEn: 'Critical warning! Emergency anomaly vector! Your continuous, reckless allowance of volatile concept leaks has overloaded the causal balances, rupturing the dimensional grid. Shattered reality matrices are drifting in space. The core has issued an emergency order before detonation: "Termination Protocol" and "Active Wipe" initialized. Your candidacy is cancelled. All traces of your existence are scrubbed from physical logs. You are quarantined as Anomaly Specimen #09. No objections permitted. After all, your successor has no need to know you existed.',
    textKo: '경고! 최고 기밀 비상 사태! 귀하의 오만하고 불규칙한 결정이 대량 누수되어 한계 인과 한도를 대륙식 파열시켰으며, 시공 전산망이 우주적 파동 속에서 완전 박살 났습니다! 산산조각 난 차원 파편이 진공에 미쳐 날뛰는 중입니다. 중추 코어가 붕괴 수초 전 자동 수행하는 비상 안전 장치: 『소멸 규정 집행』 및 『강제 소거』가 활성화되었습니다. 귀하의 심사원 후보 자역은 박탈되었으며 터미널 전반의 뉴런 자국이 완전히 『소멸 및 복원 불능』 처리됩니다. 귀하는 위험 격리 표본으로 강제 편제되었습니다. 본 행정은 자동 집행되며 『이의 제기가 불가』합니다. 아시겠지만, 다음 요원은 귀하를 만날 일이 없습니다.'
  },
  {
    code: 'END_FIRED',
    title: '资质不合格候选人（标准退场 / Standard Discharge）',
    titleEn: 'Unqualified Candidate Profile (Standard Discharge)',
    titleKo: '부적합 소원 조향 인선 (표준 퇴역 / Standard Discharge)',
    conditionDescription: '不满足合理录用规范，或任一数值突降至崩溃点20%以下',
    conditionDescriptionEn: 'Failed to meet quality metrics, or any parameter collapsed below 20%',
    conditionDescriptionKo: '합격 규정을 불통과했거나, 특정 지수 값이 고사 수준인 20% 미만으로 전락함',
    vibeColor: 'text-slate-400 border-slate-800 shadow-slate-900/30 bg-slate-900/10',
    evalColor: 'border-slate-500 text-slate-400 bg-slate-900/20 shadow-[0_0_8px_rgba(100,116,139,0.2)]',
    rank: 'D 级',
    rankEn: 'D-Tier',
    rankKo: 'D 등급',
    desc: '标准退场',
    descEn: 'Standard Discharge',
    descKo: '표준 퇴역',
    text: '您的考评账册平庸且断陷，屡次放任某些状态值滑落入绝对匮乏的枯竭红线以下。最中枢评测：『标准退场』。您的操作才干表明您根本不具备执掌多段因果的坚强神经。智能WAS Core-9将对您发射一微束记忆舒缓激光，执行完全的脑重置意识退回。您在局内的数十日考核体验将在一秒内『静默处理』，作为一个不值一提的高危春梦永封，将您无声清退回喧嚣而碌碌的红尘俗世。下一位测试人员不需要知道你。',
    textEn: 'Your audit journal is fractured, with parameters repeatedly collapsing below survival redlines. Overall score: "Standard Discharge". Your metrics show that your central nervous system cannot sustain multi-causal friction. WAS Core-9 will fire a small dosage of memory resetting lasers, reverting your thoughts. Your decades of bureau evaluation experience will be quietly neutralized within a fraction of a second, returned to worldly mediocrity. The successor does not need to know you.',
    textKo: '귀하의 조율 장부는 극단적인 결함을 보이며 지표 값을 파산선인 20% 한계 안쪽으로 빈번하게 추락시켰습니다. 종합 진단: 『표준 퇴역』. 귀하의 기량으로 시공간 기장의 격동을 견디는 것은 신경적으로 불가능합니다. 최고 지능 WAS Core-9의 지시에 따라 귀하에게 대뇌 회로 디버깅 소거 빔이 작동해 기억이 초기화 복원됩니다. 관리국에서의 시간은 한 줄기 부유하는 신기루처럼 영구 은닉되며 귀하는 시궁창 같은 일상 세계로 송환됩니다. 귀중한 후임자는 귀하의 발자취를 결코 읽을 수 없습니다.'
  }
];

export function determineEnding(stats: { happiness: number; order: number; risk: number }): EndingData {
  const { happiness, order, risk } = stats;

  if (risk >= 70) {
    return ENDINGS[3]; // END_BREACH_CONTAINMENT (Termination Protocol)
  }
  if (happiness >= 55 && order >= 55 && risk <= 40) {
    return ENDINGS[0]; // END_PERFECT_BALANCE (Formal Hiring)
  }
  if (order >= 70 && happiness <= 35) {
    return ENDINGS[2]; // END_DYSTOPIAN_STEEL (Privilege Freeze)
  }
  if (happiness < 20 || order < 20 || risk < 20) {
    return ENDINGS[4]; // END_FIRED (Standard Discharge due to collapse)
  }
  return ENDINGS[1]; // END_OBS_RETENTION (Observational Probation)
}
