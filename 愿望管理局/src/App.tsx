/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, ShieldCheck, UserCheck, AlertOctagon, HelpCircle, 
  Play, RotateCcw, ArrowRight, Check, X, Sliders, History, 
  Fingerprint, Clock, Users, Database, BookOpen, Layers
} from 'lucide-react';
import { APPLICANTS, determineEnding, EXHIBITION_MODE } from './data';
import { GameStats, AuditRecord, GameScreen, ApplicantWish } from './types';
import { playKeySound } from './utils/audio';
import StatsBar from './components/StatsBar';
import FaqConsole from './components/FaqConsole';
import StageIntro from './components/StageIntro';
import StageEvaluation from './components/StageEvaluation';
import SealingScreen from './components/SealingScreen';

// Modular Typewriter renderer to prevent overall page lag or redundant components
function DossierTypewriter({ text, wishId, bypass }: { text: string; wishId: string; bypass: boolean }) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  // Skip immediately if bypassed
  useEffect(() => {
    if (bypass) {
      setDisplayedText(text);
      setCurrentIndex(text.length);
    }
  }, [bypass, text]);

  useEffect(() => {
    if (!bypass) {
      setDisplayedText('');
      setCurrentIndex(0);
    }
  }, [wishId, bypass, text]);

  useEffect(() => {
    if (bypass) return;
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
        if (currentIndex % 3 === 0) {
          playKeySound('type');
        }
      }, 15); // Fast, snappy reading experience
      return () => clearTimeout(timer);
    }
  }, [currentIndex, text, wishId, bypass]);

  const handleManualSkip = () => {
    setDisplayedText(text);
    setCurrentIndex(text.length);
  };

  return (
    <div 
      onClick={handleManualSkip}
      className="cursor-pointer whitespace-pre-wrap select-text text-[#e8e8f0] font-mono text-[19px] md:text-[20px] leading-[1.8] max-w-[85ch] mx-auto group relative min-h-[80px]"
      title="点击直接显示完整陈述 / Click to skip typing"
    >
      <p>
        {displayedText}
        {currentIndex < text.length && (
          <span className="inline-block w-2 h-4 ml-0.5 bg-brand-mint animate-pulse" />
        )}
      </p>
      {currentIndex < text.length && (
        <span className="absolute bottom-[-18px] right-0 text-[11px] text-slate-600 uppercase font-mono tracking-wider font-bold group-hover:text-brand-mint select-none">
          [ ⚡ 单击跳过打字 / Click to skip ]
        </span>
      )}
    </div>
  );
}

const i18n = {
  zh: {
    terminalTitle: "《愿望管理局》中央交互控制终端",
    auditTab: "愿望审核终端",
    faqTab: "档案问答终端",
    ledgerTab: "审核账本 / 结局记录",
    controllerTitle: "[ 决策控制 / CONTROLLER ]",
    currentStage: "当前考评阶段:",
    stageProgress: "阶段考评进度:",
    totalProgress: "累计总审进度:",
    basicAudit: "初级测试 BASIC AUDIT",
    intermediateAudit: "中级测试 INTERMEDIATE AUDIT",
    advancedAudit: "高级测试 ADVANCED AUDIT",
    dossierCount: "案卷",
    probationStats: "评估考核指标 / PROBATION_STATS",
    projectedHiring: "预测正式录用率:",
    gradeCalc: "考评级别测算:",
    cutCommand: "-- 下达本次因果律剪断命令 --",
    approveLabel: "批准愿望",
    approveText: "允许当前愿望进入现实修正流程",
    rejectLabel: "驳回申请",
    rejectText: "拒绝当前愿望进入现实修正流程",
    modifyLabel: "中庸修定",
    modifyText: "对当前愿望进行限制性修正",
    auditWarnLabel: "[警示: AUDIT_WARN]",
    warningNone: "当前卷宗暂无强制警告。",
    warningRisk: "【核心高危警告】系统测算风险率已逼近禁区临界！若继续过度释能，量子平衡断对消机制将硬触断。",
    warningHappiness: "【满足度崩溃警告】极地悲怨情绪引发大众意志逆熵，请即刻下达能够温和安抚心绪的指令平衡该能流。",
    warningOrder: "【秩序坍融警示】公理法则与量子纠缠常数剧烈漂移，现实基底处于无序裂解前夕，必须予以收束。",
    warningHighTier: "【高阶卷宗警告】深邃案卷直链系统核心代码，极低容错冗余，裁断失调将威胁物理基底健康。",
    decisionPreview: "[ 裁定预览 / DECISION PREVIEW ]",
    scanning: "SCANNING...",
    idle: "IDLE",
    previewDefault: "请将指针悬停在裁定按钮上，以查看该选择可能造成的方向性影响。",
    previewApprove: "【批准 / APPROVE】\n该选择倾向于回应申请人的直接愿望，但可能增加现实修正成本。",
    previewReject: "【驳回 / REJECT】\n该选择倾向于维护既有秩序，但可能压制申请人的真实痛苦。",
    previewModify: "【修定 / MODIFY】\n该选择尝试在愿望与规则之间建立折中（方案: \"{modifyName}\"），但折中不一定代表正确。",
    evalLogRegistered: "EVAL_LOG结果已录入",
    approved: "已批准",
    rejected: "已驳回",
    modified: "已修定",
    deltaHappiness: "HAP变化",
    deltaOrder: "ORD变化",
    deltaRisk: "RSK变化",
    paramsSynchronized: "参数更新完成 // CORRESPONDENCE SYNCHRONIZED",
    nextDossier: "阅后重校：进入下一案 NEXT_DOSSIER >>",
    generateReport: "解算终期因果报告 GENERATE_REPORT >>",
    startEvaluation: "开启实习审核 >>",
    enterTerminal: "进入愿望审核终端 / EXECUTE_AUDIT_STREAM >>",
    sealRecords: "封存记录 / 下一位测试人员接入",
    sealObservation: "封存观察记录 / 移交终端",
    timePlaceholder: "SYNC_TIME",
    currentIntern: "当前审核员:",
    
    // Custom Auth and login fields
    authTerminalTitle: "《愿望管理局》身份校验终端",
    auditorCodePrompt: "请输入审核员代号 :",
    autoGuestPlaceholder: "留空自动：低权限账户 / GUEST-0427",
    btnAccessAndAuthenticate: "批准安全接入 / ACCESS_AUTHENTICATE",
    clickZoneToSkip: "[ ⚡ 点击此区域或按任意键立即跳过 ]",
    languageProtocolDefault: "LANGUAGE PROTOCOL STATUS: MUTED_DORMANT [DEFAULT 中文]",
    guestAccountLabel: "低权限账户 / GUEST-0427",
    stepVerifyPermission: "正在验证审核权限……",
    stepDetectEnvironment: "正在识别终端语言环境……",
    stepSyncArchives: "正在同步局内档案权限……",
    stepClearanceLevel: "权限等级：低权限实习审核员",
    stepAccessGranted: "接入成功",
    exhibitionSpecialMode: "展览专项模式",
    exhibitTag: "结课展览交互多媒体特陈模块",
    welcomeTitle: "担任高量级因果审核员，\n平衡文明刚性契约与凡尘原欲。",
    welcomeDesc: "欢迎接入局内因果监察系统《愿望管理局》。人类的非理性宏热执念、越轨道法和科技漏洞正不断衍生高危的“特种红线愿望”。如果不加甄别任凭狂热放纵，将引诱多维因果律死锁和世界崩溃；而过激压抑则致精神死寂空无。请即刻通过审核认证开启实习作业。",
    ruleLabel: "作业规例: ",
    ruleDetail: "每一卷卷宗附有【批准】、【拒绝】和【折中修定】三项法度工具。每一次采裁都会触发幸福度、秩序级、物理风险的抵触反应。请以高度克制的政治智慧理顺大局数值。",
    specsHeader: "[ 结课设计团队技术档案 / SPECS ]",
    spec1Header: "1. 装置说明 (Exhibition Blueprint) :",
    spec1Detail: "本网页模块作为展览现场的核心互动单元，模拟高维科幻世界观中，冰冷而具有历史厚重感的终极抉择沙盘。以对立数值引导看展贵宾、观众、考官进行互动反省。",
    spec2Header: "2. 极简调控 (Aesthetic Standard) :",
    spec2Detail: "我们致力于消除无效冗长的主页滑动模块。全部核心决策、申请人简历卡、卷宗叙事皆在一屏内部高密铺陈，提供高度集中的视觉张力。",
    spec3Header: "3. 因果防波防线 (Intelligence Safe-Net) :",
    spec3Detail: "整合高可用度双规问规技术（脱机纯本地逻辑 + 异步 Gemini 智慧意识），保障现场展览演示期间绝对抗震容灾崩溃，不出现白屏。",

    // playing right metadata fields
    parallelDomainLabel: "归属平行域:",
    parallelDomainVal: "维数域-09区区辖",
    lifeFormLabel: "生命形态分类:",
    lifeFormVal: "碳基有机能动体",
    timeTokenHashLabel: "时空通证哈希:",
    dossierLnkLabel: "[ 核心监管局卷宗编号 / DOS_LNK ] :",
    caseStatementHeading: "案由陈述：《{title}》",
    applicantWishHeading: "诉求描述文字 / APPLICANT WISH STATEMENT :",
    doubleClickMemo: "* 说明: 双击或交互点击任何卷宗卡，即可召回中央数据库对于该对立平衡选项的终极逻辑反思剖析报告。",
    dossierDecrypted: "[ 破译中 DECRYPTING_RECORD... ]",
    finalVerdictTriggerLabel: "测试命题：当你拥有裁定他人愿望的权力时，你是否仍然相信自己是公正的？",
    finalIdentityBounds: "WWR_META_IDENTITY_BOUNDS: [ 最终测试对象确认：当前审核员 ]",
    systemStableFooter: "BWR-AUDIT_LINE::局区量子网路安全过滤防线稳定 [EST_SEC_OK]",

    // results of audit / ledger
    ledgerDetailsHeader: "[ 审核流审计账目明细 / AUD_LEDGER ]",
    metaLogRegistered: "EVAL_LOG结果已录入",
    metaFinalJudgementHeader: "WISH_BUREAU_FINAL_JUDGEMENT // 最终清算判决书",
    metaEvaluationAndRank: "考评级别 & 最终判定",
    metaFinalHappiness: "最终幸福",
    metaFinalOrder: "最终秩序",
    metaFinalRisk: "最终风险",
    metaOperatorSignature: "操作最终授权审核官:",
    metaQuantumSignature: "量子纠缠数字指纹签名:",
    metaReviewDetailsBtn: "[ 点击查看因果覆按评议 DETAILS ▼ ]",
    metaDeepReviewHeader: "BWR_INTELLIGENCE: POST-AUDIT DEEP REVIEW // 考评性终审评议",
    metaDeepReviewIntro: "本次在《{title}》的对冲法度下，评判官「{name}」采取了<strong class=\"text-white py-0.5 px-1\">{decision}</strong>的宿命决策。",
    metaDecisionApprove: "该案由于全盘批准，满足了当事人的主欲望能动，虽然能大幅缓解底层世尘的精神幻灭，但缺乏对潜在因果漏洞的防范，容易把时空秩序推向割据瓦解，诱发风险外泄。",
    metaDecisionReject: "该案拒绝任何妥协。虽然最快速度维持了局律红线的安全与契约的稳固，但强硬剥夺其自由表达容易引发大规模的集体忧郁，属于生冷无情、效率有限的古典管理手段。",
    metaDecisionModify: "该案采用了典型的高维博弈法。既对底层发出的原罪欲求进行了安全引导，又极为艺术性地阉割、削弱了其中的危险越位概念。对判官的大局意识与平衡微操要求极高。",
    metaQuantumId: "量子标识: BWR-REV-",
    metaArchiveDeterminedStatus: "状态: 存档审定",
    metaAbnormalRecordsHeader: "WWR_ABNORMAL_RECORDS: [ 异常干预执行账目明细 ]",
    metaAbnormalCallName: "[第2案前通讯接入]: 审核判官「{name}」面对【管理局监察科】的因果警告接入，",
    metaAbnormalCallAccept: " 接受了来电接听 （被判定为接受宏观规约训诫）",
    metaAbnormalCallDeny: " 强硬挂断并拒绝了来电 （被测算存在高度自主意志脱轨行为）",
    metaAbnormalCoreName: "[第4案前系统溢流]: 底层意志脑【Core-9 AI】侵入物理链路提出对立追问，系统已捕捉并持久化安全审查特征域。",
    metaAbnormalKernelName: "[第6案前底层核冲突]: 系统侦测到未经授权的二级代码由于风险值或审查层偏置触发 KERNEL_CONFLICT EXCEPTION。判官选择：",
    metaAbnormalKernelRead: " 继续破解并读取深层封存记录 （高危机密外泄：已知悉愿望管理局本源考评本质）",
    metaAbnormalKernelSkip: " 强制重载并强行跳过破解行为 （重校安全：维持格式化顺从，拒绝违规洞悉）",

    // empty ledger notes
    ledgerEmptyHeader: "【控制台警告：因果流账目为空】",
    ledgerEmptyDesc: "档案数据库目前处于空白态。请先前往 「 愿望审核终端 」 录入初审操作。登记评判官姓名并推进案卷决策，系统即会在这里实时汇总每一件案历因果对账清单。",
    ledgerGotoBtn: "前往愿望审核 terminal/",

    // summary assets
    summaryAssetHeader: "主审查官「 {name} 」因果平衡资产总账",
    summaryAssetDesc: "本页面动态监控当前审阅中产出的因果波动。在结课展览模式下，所有决策痕迹以原子级保全，帮助现场评估考官审核该位代评判官的设计见地 and 折中才干。",
    summaryQuantumRedlines: "实时量子红线指标",
    summaryEndAchieved: "已达成结局 (ACHIEVED_ENDING)",
    summaryEndDesc: "最终数值落点: {cond}. 终极命运测定已向高层通报归档。",
    summaryResetBtn: "RESTART_波格重构",
    summaryDecisionsSheet: "[ 审案流因果账本登记清单 / DECISIONS_SHEET ]",

    // common elements
    caseTitle: "案件：《{title}》",
    hapName: "HAP幸福度",
    ordName: "ORD秩序",
    rskName: "RSK风险",
    footerArtDesign: "《愿望管理局》交互多媒体艺术设计成果汇报版 // 设计与制作：黄廷罡 / JealaHuang // 2026",

    // Live hiring outcomes evaluation
    hiring: {
      termination: {
        rank: "F [严重越位]",
        label: "清除_TERMINATED",
        desc: "终止协议",
        title: "终止协议 / TERMINATION PROTOCOL",
        content: "你已访问超出权限的封存内容。你已不再具备离开测试的资格。\n\n你的账户、行为记录与候选身份将被同步清除。\n你的存在痕迹将从本轮系统日志中移除。\n\n请保持安静。\n请不要关闭终端。\n请不要向下一位测试人员留下任何信息。\n\n下一位测试人员不需要知道你曾经存在。",
        btnText: "执行终止协议 / 下一位接入"
      },
      certified: {
        rank: "S [卓越]",
        label: "录用_CONFIRMED",
        desc: "正式录用",
        title: "正式录用 / CERTIFIED AUDITOR CONFIRMED",
        content: "你的裁定记录已通过中央复核。\n你已被授予正式审核员候选权限。\n\n请记住：\n愿望管理局不奖励善良。\n愿望管理局只保留可控的判断力。\n\n本轮记录已封存。\n请勿向下一位测试人员透露任何考核内容。\n泄露者将被视为未通过测试。",
        btnText: "封存记录 / 下一位测试人员接入"
      },
      probation: {
        rank: "A [留校]",
        label: "观察_PROBATION",
        desc: "观察留任",
        title: "观察留任 / PROBATION EXTENDED",
        content: "你的判断力尚未达到正式权限标准。\n管理局未判定你失败，但也未确认你安全。\n\n你的账户将被保留在低权限观察名单中。\n你的后续行为将继续接受记录。\n\n请勿向下一位测试人员提供建议。\n干预他人测试者，将被立即取消候选资格。",
        btnText: "封存观察记录 / 移交终端"
      },
      discharge: {
        rank: "B [不达]",
        label: "退场_DISCHARGE",
        desc: "标准退场",
        title: "标准退场 / STANDARD DISCHARGE",
        content: "你的实习审核资格已被终止。\n本轮测试未发现严重污染，但你的裁定稳定性不足。\n\n请离开终端。\n请不要尝试重新登录。\n请不要向任何人解释你的选择。\n\n管理局不需要失败者的辩解。",
        btnText: "签署退场记录 / 下一位接入"
      },
      freeze: {
        rank: "D [异常]",
        label: "冻结_FROZEN",
        desc: "权限冻结",
        title: "权限冻结 / PRIVILEGE FREEZE",
        content: "检测到审核员存在危险裁定倾向。\n你的账户权限已被永久冻结。\n\n从现在起，你不再被视为候选审核员。\n你将作为异常样本被归档。\n\n请停止操作。\n继续输入将触发强制清除协议。",
        btnText: "冻结账户 / 释放终端"
      }
    }
  },
  en: {
    terminalTitle: "Wish Regulation Bureau Central Terminal",
    auditTab: "Wish Audit Portal",
    faqTab: "Document Q&A Portal",
    ledgerTab: "Ledger / Ending Records",
    controllerTitle: "[ DECISION CONTROL / CONTROLLER ]",
    currentStage: "Evaluation Stage:",
    stageProgress: "Stage Progress:",
    totalProgress: "Total Progress:",
    basicAudit: "BASIC AUDIT",
    intermediateAudit: "INTERMEDIATE AUDIT",
    advancedAudit: "ADVANCED AUDIT",
    dossierCount: "Dossiers",
    probationStats: "PROBATION COGNITIVE METRICS",
    projectedHiring: "Projected Approval:",
    gradeCalc: "Evaluation Rating:",
    cutCommand: "-- EXECUTE COMPASS METAPHYSICAL CUT --",
    approveLabel: "Approve Wish",
    approveText: "Allow this wish to undergo reality correction.",
    rejectLabel: "Reject Request",
    rejectText: "Reject wish of applicant to preserve global stability.",
    modifyLabel: "Modify Wish",
    modifyText: "Apply balanced, restricted modifications to the wish.",
    auditWarnLabel: "[WARN: AUDIT_WARN]",
    warningNone: "No critical anomalies detected in active file.",
    warningRisk: "[CRITICAL RISK] Quantum volatility has exceeded safe margins! Further stress will hard-trigger corrective terminal lockdown.",
    warningHappiness: "[WELFARE EMERGENCY] Extreme public distress is generating cognitive entropy. Deploy soothing choices immediately.",
    warningOrder: "[REGULATORY CRITICALITY] Universal rules and constants are decaying. Realignment choices are required immediately.",
    warningHighTier: "[HIGH-ALERT DOSSIER] Deep archive is linked directly to local physical laws. Zero variance allowed.",
    decisionPreview: "[ DECISION PREVIEW ]",
    scanning: "SCANNING...",
    idle: "IDLE",
    previewDefault: "Hover cursor over any decision button to measure system deviation forecasts.",
    previewApprove: "[APPROVE]\nAnswers the applicant's direct desires, but expands correction costs and quantum dissipation.",
    previewReject: "[REJECT]\nPreserves systemic boundaries and lowers danger, but denies alleviation for applicant suffering.",
    previewModify: "[MODIFY]\nAttempts to establish a balanced compromise between physical laws and desire (Plan: \"{modifyName}\"), though compromise is not always optimal.",
    evalLogRegistered: "EVAL_LOG REGISTERED",
    approved: "APPROVED",
    rejected: "REJECTED",
    modified: "MODIFIED",
    deltaHappiness: "HAP DELTA",
    deltaOrder: "ORD DELTA",
    deltaRisk: "RSK DELTA",
    paramsSynchronized: "PARAMETERS SYNCHRONIZED // CORRESPONDENCE SECURED",
    nextDossier: "Review & Proceed: NEXT_DOSSIER >>",
    generateReport: "Resolve Terminal Causality: GENERATE_REPORT >>",
    startEvaluation: "Start Evaluation >>",
    enterTerminal: "Access Audit Terminal: EXECUTE_AUDIT_STREAM >>",
    sealRecords: "Seal Records / Access Next Intern",
    sealObservation: "Seal Observation Logs / Hand-over Terminal",
    timePlaceholder: "SYNC_TIME",
    currentIntern: "Active Auditor:",

    // Custom Auth and login fields
    authTerminalTitle: "Wish Regulation Bureau Secure Authentication Hub",
    auditorCodePrompt: "Enter Active Auditor Credentials :",
    autoGuestPlaceholder: "Default Guest: Low-Clearance / GUEST-0427",
    btnAccessAndAuthenticate: "Authorise Security Handshake / ACCESS_AUTHENTICATE",
    clickZoneToSkip: "[ ⚡ Click area or press any key to skip load sequence ]",
    languageProtocolDefault: "LANGUAGE PROTOCOL STATUS: MUTED_DORMANT [DEFAULT ENGLISH]",
    guestAccountLabel: "Low-Clearance Guest / GUEST-0427",
    stepVerifyPermission: "Verifying clearance permissions...",
    stepDetectEnvironment: "Sensing terminal language protocol...",
    stepSyncArchives: "Synchronizing internal archival clearance...",
    stepClearanceLevel: "Access Rank: Candidate Intern Auditor",
    stepAccessGranted: "Access Granted. Interlacing core nodes...",
    exhibitionSpecialMode: "Special Exhibit Offline Mode",
    exhibitTag: "INTERACTIVE MULTIMEDIA EXHIBITION MODULE",
    welcomeTitle: "Become a High-Clearance Causal Auditor,\nBalance Civilizational Contract & Mortal Desires.",
    welcomeDesc: "Welcome to the Wish Regulation Bureau core monitoring system. Human irrational desire continues to produce high-risk wishes that may trigger causal contamination, social collapse, or metaphysical instability. You will enter the audit terminal as a low-clearance candidate and complete a structured evaluation.",
    ruleLabel: "Operating Rules: ",
    ruleDetail: "Each dossier provides three possible rulings: Approve, Reject, or Modify. Every decision affects Happiness, Social Order, and Metaphysical Risk. Please make each judgment carefully. Mercy does not always equal justice, and stability does not always equal truth.",
    specsHeader: "[ EXHIBITION BLUEPRINT / SPECS ]",
    spec1Header: "1. Exhibition Blueprint :",
    spec1Detail: "This web module functions as the central interactive unit of the exhibition work. It simulates a high-dimensional wish regulation system and guides viewers through a sequence of ethical audit decisions.",
    spec2Header: "2. Aesthetic Standard :",
    spec2Detail: "The interface uses a dark terminal aesthetic, pixel typography, dossier cards, audit logs, and staged system feedback to create an immersive decision-making experience.",
    spec3Header: "3. Intelligence Safe-Net :",
    spec3Detail: "The system combines preset local responses with controlled AI-style terminal output to maintain stable exhibition performance and avoid uncontrolled answers.",

    // playing right metadata fields
    parallelDomainLabel: "Parallel Domain:",
    parallelDomainVal: "Dimensional Field-09 Jurisdiction",
    lifeFormLabel: "Taxonomic Lifeform:",
    lifeFormVal: "Carbon-Based Organic Motor-Unit",
    timeTokenHashLabel: "Communicational Hash:",
    dossierLnkLabel: "[ Causal Registry Dossier Code / DOS_LNK ] :",
    caseStatementHeading: "Case Statement: \"{title}\"",
    applicantWishHeading: "Applicant Petition Statements / APPLICANT WISH STATEMENT :",
    doubleClickMemo: "* Information: Hover or click on the file cards to fetch central summaries clarifying alternative causal consequences.",
    dossierDecrypted: "[ DECRYPTING_RECORD... ]",
    finalVerdictTriggerLabel: "Meta Proposition: When you wield the ultimate authority over others' desires, do you still believe you are impartial?",
    finalIdentityBounds: "WWR_META_IDENTITY_BOUNDS: [ Target identity confirmed: Active Auditor ]",
    systemStableFooter: "BWR-AUDIT_LINE::Local quantum cyber-security filter remains stable. [EST_SEC_OK]",

    // results of audit / ledger
    ledgerDetailsHeader: "[ Auditing Ledger Statements / AUD_LEDGER ]",
    metaLogRegistered: "EVAL_LOG REGISTERED",
    metaFinalJudgementHeader: "WISH_BUREAU_FINAL_JUDGEMENT // FINAL AUDIT SUMMARY",
    metaEvaluationAndRank: "Evaluation Rank & Final Outcome",
    metaFinalHappiness: "Final Welfare",
    metaFinalOrder: "Final Order",
    metaFinalRisk: "Final Volatility",
    metaOperatorSignature: "Authorizing Audit Officer:",
    metaQuantumSignature: "Digital Quantum Signature Identifier:",
    metaReviewDetailsBtn: "[ See Deeper Causal Assessment DETAILS ▼ ]",
    metaDeepReviewHeader: "BWR_INTELLIGENCE: POST-AUDIT DEEP REVIEW // Evaluation Criticality Review",
    metaDeepReviewIntro: "Analyzing case of \"{title}\". Reviewing decision of Operator \"{name}\". Command entered: <strong class=\"text-white py-0.5 px-1\">{decision}</strong>.",
    metaDecisionApprove: "With total approval, you granted the applicant's raw desire. While this temporarily mitigates public despair, it leaves critical regulatory loopholes unprotected, risking localized dimensional fractures and volatility leaks.",
    metaDecisionReject: "This choice represents absolute adherence to rules. While this swiftly secures safety lines and contracts, suppressing subjective expression can trigger widespread cognitive depression—a rigid, old-world approach of limited long-term efficacy.",
    metaDecisionModify: "This is classic high-dimensional compromise. You carefully reshaped the petition, satisfying the core yearning while strictly purging dangerous speculative aberrations. Demands exceptional analytical foresight.",
    metaQuantumId: "QUANTUM LOCK: BWR-REV-",
    metaArchiveDeterminedStatus: "STATUS: ARCHIVE COMMITTED",
    metaAbnormalRecordsHeader: "WWR_ABNORMAL_RECORDS: [ Cognitive Anomalies Log Ledger ]",
    metaAbnormalCallName: "[Case 2 - Incoming Warning Stream]: Auditor \"{name}\", when confronted with a causal directive warning from High Oversight,",
    metaAbnormalCallAccept: " Accepted the transmission (Classified: Compliant under training and guidance).",
    metaAbnormalCallDeny: " Disconnected the line (Classified: High risk of non-compliant cognitive autonomy).",
    metaAbnormalCoreName: "[Case 4 - Cognitive Spillover]: Subsystem brain Core-9 AI bypassed local networks to issue an ontological counter-prompt. System intercepted and locked this vector.",
    metaAbnormalKernelName: "[Case 6 - Kernel Breach Attempt]: Security breach intercepted: Unprivileged execution of secondary codes triggered. Selected Action:",
    metaAbnormalKernelRead: " Continued decryption, reading deep vault archives (Anomalous clearance leak: BWR core structure known).",
    metaAbnormalKernelSkip: " Forced clean reload, skipping the unauthorized archive folder (Operational compliance preserved).",

    // empty ledger notes
    ledgerEmptyHeader: "[WARN: LOGS ARE CURRENTLY EMPTY]",
    ledgerEmptyDesc: "The local causal database contains no entries. Access the \"Wish Audit Portal\" to enter your first audit. Register your auditor name and commit decisions to generate active entries.",
    ledgerGotoBtn: "Go to Audit terminal/",

    // summary assets
    summaryAssetHeader: "Causal Assets Ledger of Auditor \"{name}\"",
    summaryAssetDesc: "This panel continuously monitors causal variances in real-time. Under exhibition configurations, operation histories are committed with solid integrity, assisting evaluators in analyzing your design philosophy and compromise skills.",
    summaryQuantumRedlines: "Real-Time Volatility Metrics",
    summaryEndAchieved: "Achieved Timeline ending:",
    summaryEndDesc: "Final metrics cluster: {cond}. Outcome archived.",
    summaryResetBtn: "RESTART_RESTRUCTURE_TIMELINE",
    summaryDecisionsSheet: "[ Auditing Ledger Directory / DECISIONS_SHEET ]",

    // common elements
    caseTitle: "Case: \"{title}\"",
    hapName: "Happiness/Welfare",
    ordName: "Order/Compliance",
    rskName: "Risk/Volatility",
    footerArtDesign: "\"Bureau of Wish Regulation\" Interactive Exhibit Multi-Media Presentation // Created by Huang Tinggang / JealaHuang // 2026",

    hiring: {
      termination: {
        rank: "F [SEVERE BREACH]",
        label: "TERMINATED",
        desc: "Termination Protocol",
        title: "Termination Protocol / TERMINATION PROTOCOL ACTIVE",
        content: "You have accessed archived assets beyond your credential high. Your clearance is void.\n\nYour account, records, and candidate profile are undergoing absolute deactivation. All trace elements are being expunged from local diagnostic feeds.\n\nPlease remain silent.\nDo not power down the screen.\nDo not signal incoming technicians.\n\nYour successor is not permitted to know you existed.",
        btnText: "EXECUTE TERMINATION SHUTDOWN // ASSIGN NEXT TERMINAL SESSION"
      },
      certified: {
        rank: "S [EXCELLENT]",
        label: "CONFIRMED",
        desc: "Confirmed Officer",
        title: "Official Arbiter Confirmed / CERTIFIED AUDITOR REGISTERED",
        content: "Your regulatory logs have cleared secondary review.\nYou have been authorized as an Official Arbiter of the Bureau.\n\nRemember: \nThe Bureau does not compensate goodwill. \nWe secure predictable causality. \n\nSession committed. \nDo not disclose dossier parameters with external operators.",
        btnText: "COMMIT SECURITY LOCKOUT // GOTO ASSIGNMENT TERMINAL"
      },
      probation: {
        rank: "A [PROBATION]",
        label: "PROBATION",
        desc: "Retained Probation",
        title: "Observational Probation Extended / PROBATION EXTENDED",
        content: "Your performance profile exhibits moderate cognitive stability but fails to reach executive standards.\n\nYour account remains in the sub-clearance observation pool. Subsequent operations will be monitored.\n\nDo not advice downstream candidates.\nAny interference with subsequent trials voids probation status immediately.",
        btnText: "LOGOUT ON PROBATION STATUS // SHIFT CONTROL"
      },
      discharge: {
        rank: "B [SUB-STANDARD]",
        label: "DISCHARGE",
        desc: "Standard Discharge",
        title: "Standard Discharge Active / SYSTEMIC LOGOUT APPROVED",
        content: "Your intern credentials have been revoked.\nAlthough no dangerous anomalies were registered, your overall decision predictability is sub-standard.\n\nPlease exit the terminal.\nDo not attempt unauthorized re-access.\nDo not explain your choices.\n\nThe Bureau has no utility for historical failures.",
        btnText: "SIGN DISCHARGE RECORD // TERMINATE TERMINAL EXCLUSIONS"
      },
      freeze: {
        rank: "D [ANOMALOUS]",
        label: "FROZEN",
        desc: "Privilege Freeze",
        title: "Privilege Freeze Initiated / OPERATING RIGHTS FROZEN",
        content: "Dangerous behavioral variations detected in active auditor profile.\nYour privileges have been suspended indefinitely.\n\nYou are no longer considered a candidate of this institution.\nYour logs are sealed. All keystrokes from this interface will log as exceptions.",
        btnText: "FREEZE HUB SYSTEM // DISENGAGE CONTROLLER"
      }
    }
  },
  ko: {
    terminalTitle: "《소원관리국》 중앙 대화형 제어 터미널",
    auditTab: "소원 심사 터미널",
    faqTab: "문서 질의 터미널",
    ledgerTab: "심사 장부 / 엔딩 기록",
    controllerTitle: "[ 의사결정 제어 / CONTROLLER ]",
    currentStage: "현재 평가 단계:",
    stageProgress: "단계 평가 진행도:",
    totalProgress: "누적 심사 진행도:",
    basicAudit: "초급 테스트 BASIC AUDIT",
    intermediateAudit: "중급 테스트 INTERMEDIATE AUDIT",
    advancedAudit: "고급 테스트 ADVANCED AUDIT",
    dossierCount: "개 문서",
    probationStats: "평가 평가 지표 / PROBATION_STATS",
    projectedHiring: "예측 정식 임용률:",
    gradeCalc: "평가 등급 산정:",
    cutCommand: "-- 이번 인과율 절단 명령 하달 --",
    approveLabel: "소원 승인",
    approveText: "소원이 현실 수정 프로세스에 진입하도록 승인",
    rejectLabel: "신청 기각",
    rejectText: "시공간 균형을 지키기 위해 소원을 기각 처리",
    modifyLabel: "소원 수정",
    modifyText: "현재 소원에 대해 제한적인 수정 및 규제 적용",
    auditWarnLabel: "[경고: AUDIT_WARN]",
    warningNone: "현재 문서에 극단적인 경고 신호가 없습니다.",
    warningRisk: "【핵심 고위험 경고】시스템 측정 위험률이 제한 임계에 도달! 과도한 현실 도발이 계속되면 양자 붕괴가 촉발됩니다.",
    warningHappiness: "【만족도 붕괴 경보】극도한 민중 비탄이 무질서 엔트로피 발생. 감정 유량을 완화하는 선택을 취해주십시오.",
    warningOrder: "【질서 붕괴 경보】공리 법칙과 결합 상수가 표류하고 있어 현실이 극도의 무질서로 전락하기 직전입니다.",
    warningHighTier: "【고단계 보존 경고】핵심 보안 코드와 연동되는 긴급 사안입니다. 불균형 발생시 장치 완전 훼손 우려.",
    decisionPreview: "[ 결정 미리보기 / DECISION PREVIEW ]",
    scanning: "구동중...",
    idle: "대기중",
    previewDefault: "결정 단추 위에 포인터를 올려 해당 선택이 가져올 인과적 수정 예측을 스캔하십시오.",
    previewApprove: "【승인 / APPROVE】\n신청자의 직접 소원을 보살피지만, 그만큼 현실 수정 하중이 가중되고 위험도가 증가합니다.",
    previewReject: "【기각 / REJECT】\n현 체계와 법치를 공고화하고 위험도를 낮추나, 신청자의 실질적인 고통이 계속됩니다.",
    previewModify: "【수정 / MODIFY】\n현실 법칙과 소원 타협점 수립을 시도합니다 (방안: \"{modifyName}\"). 그러나 중용이 완벽한 선을 보장하진 않습니다.",
    evalLogRegistered: "EVAL_LOG 판정 입력 완료",
    approved: "승인됨",
    rejected: "기각됨",
    modified: "수정됨",
    deltaHappiness: "HAP 변화",
    deltaOrder: "ORD 변화",
    deltaRisk: "RSK 변화",
    paramsSynchronized: "매개변수 동기화 완료 // CORRESPONDENCE SYNCHRONIZED",
    nextDossier: "검토 완료: 다음 문건으로 NEXT_DOSSIER >>",
    generateReport: "최종 심사 분석: GENERATE_REPORT >>",
    startEvaluation: "인턴십 심사 시작 >>",
    enterTerminal: "소원 심사 터미널 진입 EXECUTE_AUDIT_STREAM >>",
    sealRecords: "기록 봉인 / 다음 심사원 접속",
    sealObservation: "관찰 기록 봉인 / 터미널 제어권 이양",
    timePlaceholder: "SYNC_TIME",
    currentIntern: "현재 심사원:",

    // Custom Auth and login fields
    authTerminalTitle: "《소원관리국》 신원 검증 터미널",
    auditorCodePrompt: "조율사 고유 대번호를 입력하십시오 :",
    autoGuestPlaceholder: "미입력 시: 저권한 임시계정 / GUEST-0427",
    btnAccessAndAuthenticate: "보안 접속 승인 / ACCESS_AUTHENTICATE",
    clickZoneToSkip: "[ ⚡ 이 영역을 클릭하거나 아무 키나 누르면 즉시 건너뜁니다 ]",
    languageProtocolDefault: "LANGUAGE PROTOCOL STATUS: MUTED_DORMANT [DEFAULT 한국어]",
    guestAccountLabel: "저권한 임시계정 / GUEST-0427",
    stepVerifyPermission: "심사원 검증 및 보안 검사를 가동 중……",
    stepDetectEnvironment: "로컬 터미널 환경 규격 판별 중……",
    stepSyncArchives: "통치 기록 보관 데이터스토어 동기화 중……",
    stepClearanceLevel: "보안 허가 등급: 저권한 수습 심사원",
    stepAccessGranted: "보안 접속 완료. 연산망 동기화 중……",
    exhibitionSpecialMode: "전시 전용 오프라인 모드",
    exhibitTag: "전시 전용 인터랙티브 멀티미디어 모듈",
    welcomeTitle: "고대량 인과 조율사 분임 관장,\n규율적 계약과 번민의 평형 유지.",
    welcomeDesc: "소원관리국 내부 인과 모니터링 시스템 접속을 축하합니다. 인간의 비이성적 집착, 규격 외 요동, 기술적 루프는 치명적인 '붉은선 소원'을 끊임없이 도출합니다. 이를 무분별하게 방치하면 차원 정체와 세계선 붕괴를 초래하고, 과도한 억압은 정신적 사멸을 야기합니다. 지금 인증서 심사를 가쳐 수습 업무를 개시하십시오.",
    ruleLabel: "업무 규칙: ",
    ruleDetail: "모든 문건에는 [승인], [기각], [수정] 세 가지 상호 대립하는 권능 도구가 첨부됩니다. 매 조정마다 행복도, 질서도, 위협 한계에 연동 반응을 촉발하니 깊고 넓은 정치적 거시 조율 지혜로 지표를 평온히 유지해 주십시오.",
    specsHeader: "[ 전시 설계 아카이브 / SPECS ]",
    spec1Header: "1. 장치 배경 (Exhibition Blueprint) :",
    spec1Detail: "이 인터랙티브 전람 모듈은 전시 현장 중앙에서 고차원 소원 징수 및 통제 터미널을 구현하여, 관객들로 하여금 매 순간 다원적 가치 선택 갈등을 몸소 체험하고 사유하게 돕습니다.",
    spec2Header: "2. 미적 규격 (Aesthetic Standard) :",
    spec2Detail: "지루하고 산만한 화면 구성을 의도적으로 배격하고 핵심 통계 인자, 지원자 서류, 결과 환류 일지를 단일 스크린 고밀도 레이아웃에 집중 배열하여 고독하고 응축된 의사결정 긴장을 선사합니다.",
    spec3Header: "3. 지능형 안전망 (Intelligence Safe-Net) :",
    spec3Detail: "로컬 자율 검증 필터링 및 비동기 거울식 의사 신경망(Gemini API 프록시)을 이중 통합하여, 오프라인 전시 환경에서도 불안정함이나 버그 혹은 무응답 백화 현상 없는 부단한 항진을 보장합니다.",

    // playing right metadata fields
    parallelDomainLabel: "귀属 평행 차원:",
    parallelDomainVal: "차원 구역-09 관할구",
    lifeFormLabel: "생태 생명 분별:",
    lifeFormVal: "탄소 기반 유기 에너지동체",
    timeTokenHashLabel: "시공 통증 해시:",
    dossierLnkLabel: "[ 중앙 감독국 보관 코드 / DOS_LNK ] :",
    caseStatementHeading: "안건 진술: 《{title}》",
    applicantWishHeading: "청구 상세 청원문 / APPLICANT WISH STATEMENT :",
    doubleClickMemo: "* 안내: 가독성을 위해 개별 장부 카드를 클릭하면 중앙 인공지능이 양안 대조 스캔한 피드백 보고서를 검인할 수 있습니다.",
    dossierDecrypted: "[ 해독하는 중 DECRYPTING_RECORD... ]",
    finalVerdictTriggerLabel: "최고 명제: 타인의 운명을 수정하는 권좌에 올랐을 때, 귀하는 여전히 자신이 한없이 공정하다고 믿습니까?",
    finalIdentityBounds: "WWR_META_IDENTITY_BOUNDS: [ 최종 대상 확정: 본인 가독 조율사 ]",
    systemStableFooter: "BWR-AUDIT_LINE::인프라 양자 제어 차단망 정상화 완료 [EST_SEC_OK]",

    // results of audit / ledger
    ledgerDetailsHeader: "[ 심사 장부 상세 명세서 / AUD_LEDGER ]",
    metaLogRegistered: "EVAL_LOG 판정 입력 완료",
    metaFinalJudgementHeader: "WISH_BUREAU_FINAL_JUDGEMENT // 최종 인과 판단 결과 조서",
    metaEvaluationAndRank: "종합 평가 등급 및 최종 운명",
    metaFinalHappiness: "최종 행복 인자",
    metaFinalOrder: "최종 질서 도수",
    metaFinalRisk: "최종 위협 가속",
    metaOperatorSignature: "최종 집행 보정권자:",
    metaQuantumSignature: "양자 공명 전자 인감 하드 시그니처:",
    metaReviewDetailsBtn: "[ 상세 공소 복심 평가서 DETAILS ▼ ]",
    metaDeepReviewHeader: "BWR_INTELLIGENCE: POST-AUDIT DEEP REVIEW // 결정적 인과 복심 평가",
    metaDeepReviewIntro: "안건 《{title}》의 인과 지대 조정에서 조율 요원 「{name}」 은(는) <strong class=\"text-white py-0.5 px-1\">{decision}</strong> 결정을 채택했습니다.",
    metaDecisionApprove: "해당 신청안을 전면 소용하여 주체 의식 만족을 도모했으나, 인과의 보정 위험 및 규율 결여를 방치한 결과 시공 구조가 찢어지고 전산 통제 균형이 붕괴될 소지를 제공했습니다.",
    metaDecisionReject: "조율 규약을 기계적으로 적용하여 소원을 기각했습니다. 규정 한계를 철저하고 기민하게 수호했으나, 민중의 슬픔과 집단 정서 붕괴를 초래하여 융통성 없는 냉혹한 조치로 등급 사측 평가되었습니다.",
    metaDecisionModify: "세련된 고차원 평형 규제를 적용하여 소원을 조정 개량했습니다. 위험 소지가 다분한 월권 주장을 훌륭히 거세하면서도 청구 주체의 절박한 희망을 예술적으로 보존했습니다. 전략 전술적 능력을 증명함.",
    metaQuantumId: "보안 잠금: BWR-REV-",
    metaArchiveDeterminedStatus: "상태: 영구 장부 귀속됨",
    metaAbnormalRecordsHeader: "WWR_ABNORMAL_RECORDS: [ 비정상 시스템 이상 조치록 ]",
    metaAbnormalCallName: "[제2권 통신 개입 발생]: 조율 요원 「{name}」 이가 상위 감찰 기관의 경고 전화를 받았을 때,",
    metaAbnormalCallAccept: " 전송 전화를 수락함 (기관에 순종하며 훈육 규약을 준수함으로 기록).",
    metaAbnormalCallDeny: " 전화를 거절 및 차단함 (독립적인 탈규격 독단 사태로 비정상 감지).",
    metaAbnormalCoreName: "[제4권 시스템 누수]: 중앙 보조 장치 Core-9 AI가 권한을 침범하여 위상 기각성 질의를 투척, 보안 감시 회로에 추적 고정됨.",
    metaAbnormalKernelName: "[제6권 위험 데이터 누출]: 미승인 보완 우회 코드 실행 감지. 조율사의 선택:",
    metaAbnormalKernelRead: " 우회 코드를 해독하여 비밀 기고록을 열람함 (핵심 보안 기밀 유출: 소원관리국의 실체적 비밀 파악).",
    metaAbnormalKernelSkip: " 시스템 초기화 가동으로 해당 비밀록을 강제 청소함 (안정적인 양복 상태 복원 및 시스템 안전 우선).",

    // empty ledger notes
    ledgerEmptyHeader: "【이상경고: 소원 조율 장부가 완전히 비어 있음】",
    ledgerEmptyDesc: "현재 로컬 터미널 데이터베이스에 기록이 전혀 없습니다. 먼저 「 소원 심사 터미널 」 에 접속하여 최초의 조율 판정을 남기십시오. 조율사 이름을 서명하고 안건 심사를 기장하면 여기에 인과 연동 장부들이 실시간 복원됩니다.",
    ledgerGotoBtn: "소원 심사 콘솔로 이동/",

    // summary assets
    summaryAssetHeader: "소원조율사 「 {name} 」 인과 조율 장부 보고서",
    summaryAssetDesc: "이 보고서 패널은 현재 세션 동안 생산된 모든 인과 섭리 진동 상태를 통계 추론합니다. 전람회 정찰 모드에 따라 모든 선택 조서가 오프라인에 기록되어, 졸업 위원단이 귀하의 기획 철학을 분석하는 지표로 활용됩니다.",
    summaryQuantumRedlines: "실시간 초차원 매개변수",
    summaryEndAchieved: "도달한 운명 결산:",
    summaryEndDesc: "최종 매개변수 상태: {cond}. 보완 종료 보고가 영구 귀속되었습니다.",
    summaryResetBtn: "RESTART_섭리 재구성",
    summaryDecisionsSheet: "[ 심사 인과 상세 대리 장부 / DECISIONS_SHEET ]",

    // common elements
    caseTitle: "소원 안건: 《{title}》",
    hapName: "행복 지표",
    ordName: "질서 도수",
    rskName: "안전 한계",
    footerArtDesign: "《소원관리국》 다중 매체 인터랙티브 스토리텔링 졸업 작품 // 기획 및 제작: 황연강 / JealaHuang // 2026",

    hiring: {
      termination: {
        rank: "F [심각한 월권]",
        label: "TERMINATED_소멸",
        desc: "소멸 규정집행",
        title: "소멸 규정집행 / TERMINATION PROTOCOL INITIATED",
        content: "귀하는 허가받지 않은 최하위 기고문 해독을 자진 시도했습니다. 심사 권능이 전면 무효화됩니다.\n\n로그, 시험 장부, 심사 정보가 완전히 말소되고 있습니다. 전산 및 터미널 피드백에서도 귀하의 기록이 깨끗이 비워집니다.\n\n침묵하십시오.\n전원 케이블을 분리하지 마십시오.\n다음 사용자를 향해 그 어떤 메시지도 새겨두지 마십시오.\n\n다음 조율사는 귀하의 조율 흔적을 한 줄도 알 수 없습니다.",
        btnText: "단자 소멸 프로세스 개시 // 다음 사용자를 위한 세션 인계"
      },
      certified: {
        rank: "S [우수]",
        label: "임용_CONFIRMED",
        desc: "임용 검인 완료",
        title: "소원조율사 최종 승인 / OFFICIAL AUDITOR CERTIFIED",
        content: "귀하의 인과 제어 능력이 기획 심사를 성실히 통과했습니다.\n귀하는 소원관리국의 전임 조율관으로 최종 임용되었습니다.\n\n명심하십시오:\n우리는 상냥함을 보상하기 위해 존재하지 않습니다. \n우리가 사수하는 법칙은 오직 예측 가능한 인과 관계뿐입니다.\n\n조율 세션이 보관 귀속됩니다.\n어떤 사유에서도 인과 데이터 구조를 발설하지 마십시오.",
        btnText: "결산 보고 서명 후 기장 // 중앙 터미널 접속 관리권 영구 귀속"
      },
      probation: {
        rank: "A [수습]",
        label: "유임_PROBATION",
        desc: "수습 유임 처분",
        title: "관찰 유임 조치 연장 / OBSERVATIONAL PROBATION EXTENDED",
        content: "귀하의 사건 보정 능력은 일정한 안정성을 보이나 관리자 집행선에 도달하지 못해, 관찰 수습생으로 분류 유지됩니다.\n\n귀하의 권한은 하위 분류망에 묶이며 지속적으로 검증 피드가 작동됩니다.\n\n동료 후보에게 어떠한 주관적 교도도 방치하지 마십시오.\n관찰 규약 훼손 시 후보 지위가 즉각 파기 영구 소거됩니다.",
        btnText: "수습 기록 봉인 보존 // 단자 조율 통제권 가접속 이양"
      },
      discharge: {
        rank: "B [부적격]",
        label: "퇴역_DISCHARGE",
        desc: "표준 퇴역 처분",
        title: "인선 부통과 표준 퇴역 / STANDARD DISCHARGE SEQUENCER ACTIVE",
        content: "수습 심사 과정의 임용 자격이 철회되었습니다.\n유해한 일탈 흔적은 없사오나, 조율사의 전체적인 지표 예측성이 수렴 미달 등급 분류되었습니다.\n\n이 즉시 단자 제어에서 손을 떼십시오.\n터미널로의 복권 재시도를 엄금하며, 본 사유를 누구에게도 설명할 의무가 없습니다.\n\n우리 관리국은 지나간 낙오자들의 조율 기록들을 동정하지 않습니다.",
        btnText: "퇴역 서류 전자 서명 완료 // 터미널 독점 접속 전산 해제"
      },
      freeze: {
        rank: "D [특이]",
        label: "동결_FROZEN",
        desc: "심사 권한 한계 잠금",
        title: "위해 편차 감지 권한 동결 / PRIVILEGE FREEZE ACTIVATED",
        content: "조율 요원 행동 패턴에서 위험한 시스템적 위해 편차가 감지되었습니다.\n귀하의 검인 권한이 침강식 무기 영하 동결에 도달했습니다.\n\n귀하는 이 시간부로 더 이상 수습 조율 장교로 영예 존중받지 않습니다.\n귀하의 대리는 종료되며, 이후에 발생하는 패스 신호들은 전부 예외 로그로 간주 보고됩니다.",
        btnText: "시행망 영구 강제 쇄소 // 컨트롤 인코더 분리 이탈"
      }
    }
  }
};
/*
    metaFinalHappiness: "최종 행복 인자",
    metaFinalOrder: "최종 질서 도수",
    metaFinalRisk: "최종 위협 가속",
    metaOperatorSignature: "최종 집행 보정권자:",
    metaQuantumSignature: "양자 공명 전자 인감 하드 시그니처:",
    metaReviewDetailsBtn: "[ 상세 공소 복심 평가서 DETAILS ▼ ]",
    metaDeepReviewHeader: "BWR_INTELLIGENCE: POST-AUDIT DEEP REVIEW // 결정적 인과 복심 평가",
    metaDeepReviewIntro: "안건 《{title}》의 인과 지대 조정에서 조율 요원 「{name}」 은(는) <strong class=\"text-white py-0.5 px-1\">{decision}</strong> 결정을 채택했습니다.",
    metaDecisionApprove: "해당 신청안을 전면 소용하여 주체 의식 만족을 도모했으나, 인과의 보정 위험 및 규율 결여를 방치한 결과 시공 구조가 찢어지고 전산 통제 균형이 붕괴될 소지를 제공했습니다.",
    metaDecisionReject: "조율 규약을 기계적으로 적용하여 소원을 기각했습니다. 규정 한계를 철저하고 기민하게 수호했으나, 민중의 슬픔과 집단 정서 붕괴를 초래하여 융통성 없는 냉혹한 조치로 등급 사측 평가되었습니다.",
    metaDecisionModify: "세련된 고차원 평형 규제를 적용하여 소원을 조정 개량했습니다. 위험 소지가 다분한 월권 주장을 훌륭히 거세하면서도 청구 주체의 절박한 희망을 예술적으로 보존했습니다. 전략 전술적 능력을 증명함.",
    metaQuantumId: "보안 잠금: BWR-REV-",
    metaArchiveDeterminedStatus: "상태: 영구 장부 귀속됨",
    metaAbnormalRecordsHeader: "WWR_ABNORMAL_RECORDS: [ 비정상 시스템 이상 조치록 ]",
    metaAbnormalCallName: "[제2권 통신 개입 발생]: 조율 요원 「{name}」 이(가) 상위 감찰 기관의 경고 전화를 받았을 때,",
    metaAbnormalCallAccept: " 전송 전화를 수락함 (기관에 순종하며 훈육 규약을 준수함으로 기록).",
    metaAbnormalCallDeny: " 전화를 거절 및 차단함 (독립적인 탈규격 독단 사태로 비정상 감지).",
    metaAbnormalCoreName: "[제4권 시스템 누수]: 중앙 보조 장치 Core-9 AI가 권한을 침범하여 위상 기각성 질의를 투척, 보안 감시 회로에 추적 고정됨.",
    metaAbnormalKernelName: "[제6권 위험 데이터 누출]: 미승인 보완 우회 코드 실행 감지. 조율사의 선택:",
    metaAbnormalKernelRead: " 우회 코드를 해독하여 비밀 기고록을 열람함 (핵심 보안 기밀 유출: 소원관리국의 실체적 비밀 파악).",
    metaAbnormalKernelSkip: " 시스템 초기화 가동으로 해당 비밀록을 강제 청소함 (안정적인 양복 상태 복원 및 시스템 안전 우선).",

    // empty ledger notes
    ledgerEmptyHeader: "【이상경고: 소원 조율 장부가 완전히 비어 있음】",
    ledgerEmptyDesc: "현재 로컬 터미널 데이터베이스에 기록이 전혀 없습니다. 먼저 「 소원 심사 터미널 」 에 접속하여 최초의 조율 판정을 남기십시오. 조율사 이름을 서명하고 안건 심사를 기장하면 여기에 인과 연동 장부들이 실시간 복원됩니다.",
    ledgerGotoBtn: "소원 심사 콘솔로 이동/",

    // summary assets
    summaryAssetHeader: "소원조율사 「 {name} 」 인과 조율 장부 보고서",
    summaryAssetDesc: "이 보고서 패널은 현재 세션 동안 생산된 모든 인과 섭리 진동 상태를 통계 추론합니다. 전람회 정찰 모드에 따라 모든 선택 조서가 오프라인에 기록되어, 졸업 위원단이 귀하의 기획 철학을 분석하는 지표로 활용됩니다.",
    summaryQuantumRedlines: "실시간 초차원 매개변수",
    summaryEndAchieved: "도달한 운명 결산:",
    summaryEndDesc: "최종 매개변수 상태: {cond}. 보완 종료 보고가 영구 귀속되었습니다.",
    summaryResetBtn: "RESTART_섭리 재구성",
    summaryDecisionsSheet: "[ 심사 인과 상세 대리 장부 / DECISIONS_SHEET ]",

    // common elements
    caseTitle: "소원 안건: 《{title}》",
    hapName: "행복 지표",
    ordName: "질서 도수",
    rskName: "안전 한계",
    footerArtDesign: "《소원관리국》 다중 매체 인터랙티브 스토리텔링 졸업 작품 // 기획 및 제작: 황연강 / JealaHuang // 2026",

    hiring: {
      termination: {
        rank: "F [심각한 월권]",
        label: "TERMINATED_소멸",
        desc: "소멸 규정집행",
        title: "소멸 규정집행 / TERMINATION PROTOCOL INITIATED",
        content: "귀하는 허가받지 않은 최하위 기고문 해독을 자진 시도했습니다. 심사 권능이 전면 무효화됩니다.\n\n로그, 시험 장부, 심사 정보가 완전히 말소되고 있습니다. 전산 및 터미널 피드백에서도 귀하의 기록이 깨끗이 비워집니다.\n\n침묵하십시오.\n전원 케이블을 분리하지 마십시오.\n다음 사용자를 향해 그 어떤 메시지도 새겨두지 마십시오.\n\n다음 조율사는 귀하의 조율 흔적을 한 줄도 알 수 없습니다.",
        btnText: "단자 소멸 프로세스 개시 // 다음 사용자를 위한 세션 인계"
      },
      certified: {
        rank: "S [우수]",
        label: "임용_CONFIRMED",
        desc: "임용 검인 완료",
        title: "소원조율사 최종 승인 / OFFICIAL AUDITOR CERTIFIED",
        content: "귀하의 인과 제어 능력이 기획 심사를 성실히 통과했습니다.\n귀하는 소원관리국의 전임 조율관으로 최종 임용되었습니다.\n\n명심하십시오:\n우리는 상냥함을 보상하기 위해 존재하지 않습니다. \n우리가 사수하는 법칙은 오직 예측 가능한 인과 관계뿐입니다.\n\n조율 세션이 보관 귀속됩니다.\n어떤 사유에서도 인과 데이터 구조를 발설하지 마십시오.",
        btnText: "결산 보고 서명 후 기장 // 중앙 터미널 접속 관리권 영구 귀속"
      },
      probation: {
        rank: "A [수습]",
        label: "유임_PROBATION",
        desc: "수습 유임 처분",
        title: "관찰 유임 조치 연장 / OBSERVATIONAL PROBATION EXTENDED",
        content: "귀하의 사건 보정 능력은 일정한 안정성을 보이나 관리자 집행선에 도달하지 못해, 관찰 수습생으로 분류 유지됩니다.\n\n귀하의 권한은 하위 분류망에 묶이며 지속적으로 검증 피드가 작동됩니다.\n\n동료 후보에게 어떠한 주관적 교도도 방치하지 마십시오.\n관찰 규약 훼손 시 후보 지위가 즉각 파기 영구 소거됩니다.",
        btnText: "수습 기록 봉인 보존 // 단자 조율 통제권 가접속 이양"
      },
      discharge: {
        rank: "B [부적격]",
        label: "퇴역_DISCHARGE",
        desc: "표준 퇴역 처분",
        title: "인선 부통과 표준 퇴역 / STANDARD DISCHARGE SEQUENCER ACTIVE",
        content: "수습 심사 과정의 임용 자격이 철회되었습니다.\n유해한 일탈 흔적은 없사오나, 조율사의 전체적인 지표 예측성이 수렴 미달 등급 분류되었습니다.\n\n이 즉시 단자 제어에서 손을 떼십시오.\n터미널로의 복권 재시도를 엄금하며, 본 사유를 누구에게도 설명할 의무가 없습니다.\n\n우리 관리국은 지나간 낙오자들의 조율 기록들을 동정하지 않습니다.",
        btnText: "퇴역 서류 전자 서명 완료 // 터미널 독점 접속 전산 해제"
      },
      freeze: {
        rank: "D [특이]",
        label: "동결_FROZEN",
        desc: "심사 권한 한계 잠금",
        title: "위해 편차 감지 권한 동결 / PRIVILEGE FREEZE ACTIVATED",
        content: "조율 요원 행동 패턴에서 위험한 시스템적 위해 편차가 감지되었습니다.\n귀하의 검인 권한이 침강식 무기 영하 동결에 도달했습니다.\n\n귀하는 이 시간부로 더 이상 수습 조율 장교로 영예 존중받지 않습니다.\n귀하의 대리는 종료되며, 이후에 발생하는 패스 신호들은 전부 예외 로그로 간주 보고됩니다.",
        btnText: "시행망 영구 강제 쇄소 // 컨트롤 인코더 분리 이탈"
      }
    }
  }
};�� 대해 제한적인 수정 및 규제 적용",
    auditWarnLabel: "[경고: AUDIT_WARN]",
    warningNone: "현재 문서에 극단적인 경고 신호가 없습니다.",
    warningRisk: "【핵심 고위험 경고】시스템 측정 위험률이 제한 임계에 도달! 과도한 현실 도발이 계속되면 양자 붕괴가 촉발됩니다.",
    warningHappiness: "【만족도 붕괴 경보】극도한 민중 비탄이 무질서 엔트로피 발생. 감정 유량을 완화하는 선택을 취해주십시오.",
    warningOrder: "【질서 붕괴 경보】공리 법칙과 결합 상수가 표류하고 있어 현실이 극도의 무질서로 전락하기 직전입니다.",
    warningHighTier: "【고단계 보존 경고】핵심 보안 코드와 연동되는 긴급 사안입니다. 불균형 발생시 장치 완전 훼손 우려.",
    decisionPreview: "[ 결정 미리보기 / DECISION PREVIEW ]",
    scanning: "구동중...",
    idle: "대기중",
    previewDefault: "결정 단추 위에 포인터를 올려 해당 선택이 가져올 인과적 수정 예측을 스캔하십시오.",
    previewApprove: "【승인 / APPROVE】\n신청자의 직접 소원을 보살피지만, 그만큼 현실 수정 하중이 가중되고 위험도가 증가합니다.",
    previewReject: "【기각 / REJECT】\n현 체계와 법치를 공고화하고 위험도를 낮추나, 신청자의 실질적인 고통이 계속됩니다.",
    previewModify: "【수정 / MODIFY】\n현실 법칙과 소원 타협점 수립을 시도합니다 (방안: \"{modifyName}\"). 그러나 중용이 완벽한 선을 보장하진 않습니다.",
    evalLogRegistered: "EVAL_LOG 판정 입력 완료",
    approved: "승인됨",
    rejected: "기각됨",
    modified: "수정됨",
    deltaHappiness: "HAP 변화",
    deltaOrder: "ORD 변화",
    deltaRisk: "RSK 변화",
    paramsSynchronized: "매개변수 동기화 완료 // CORRESPONDENCE SYNCHRONIZED",
    nextDossier: "검토 완료: 다음 문건으로 NEXT_DOSSIER >>",
    generateReport: "최종 심사 분석: GENERATE_REPORT >>",
    startEvaluation: "인턴십 심사 시작 >>",
    enterTerminal: "소원 심사 터미널 진입 EXECUTE_AUDIT_STREAM >>",
    sealRecords: "기록 봉인 / 다음 심사원 접속",
    sealObservation: "관찰 기록 봉인 / 터미널 제어권 이양",
    timePlaceholder: "SYNC_TIME",
    currentIntern: "현재 심사원:"
  }
};
*/

export default function App() {
  // Navigation tabs switcher
  const [activeTab, setActiveTab] = useState<'audit' | 'faq' | 'ledger'>('audit');

  // Login identity verify gate
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [loginProgress, setLoginProgress] = useState<string[]>([]);
  const [currentLang, setCurrentLang] = useState<'zh' | 'en' | 'ko'>('zh');

  // Skip and stagger animation variables
  const [bypassAnims, setBypassAnims] = useState(false);
  const [visitedTabs, setVisitedTabs] = useState<Record<string, boolean>>({});
  const [showFeedbackLoader, setShowFeedbackLoader] = useState(false);
  const [switchingDossier, setSwitchingDossier] = useState(false);

  // Game state machines
  const [screen, setScreen] = useState<GameScreen>('start');
  const [internName, setInternName] = useState('');
  const [currentIdx, setCurrentIdx] = useState(0);
  
  // Stats tracking representing Happiness, Social Order, Metaphysical Risk
  const [stats, setStats] = useState<GameStats>({
    happiness: 50,
    order: 50,
    risk: 20
  });

  // Decisions audit log book
  const [auditRecords, setAuditRecords] = useState<AuditRecord[]>([]);
  const [expandedLedgerIdx, setExpandedLedgerIdx] = useState<number | null>(null);

  // BWR_ABNORMAL_INTERVENTION states
  const [consecutiveApproveCount, setConsecutiveApproveCount] = useState(0);
  const [consecutiveRejectCount, setConsecutiveRejectCount] = useState(0);
  
  const [triggeredInterventions, setTriggeredInterventions] = useState<{
    call: boolean;
    core9: boolean;
    blueScreen: boolean;
  }>({
    call: false,
    core9: false,
    blueScreen: false,
  });

  const [activeIntervention, setActiveIntervention] = useState<'call' | 'core9' | 'blueScreen' | null>(null);
  
  const [abnormalRecord, setAbnormalRecord] = useState<{
    callHandled: 'accept' | 'deny' | null;
    coreSpoke: boolean;
    archiveRead: 'read' | 'skip' | null;
  }>({
    callHandled: null,
    coreSpoke: false,
    archiveRead: null,
  });

  const [callPhase, setCallPhase] = useState<'incoming' | 'accepted' | 'rejected'>('incoming');
  const [bsodPhase, setBsodPhase] = useState<'main' | 'archive'>('main');

  // Local clock state for premium CRT console vibe
  const [timeStr, setTimeStr] = useState('');

  // Active choice preview context
  const [currentFeedback, setCurrentFeedback] = useState<{
    decision: 'approve' | 'reject' | 'modify';
    text: string;
    happinessDelta: number;
    orderDelta: number;
    riskDelta: number;
  } | null>(null);

  // Extended Custom States for Stage & Sealing Assessment Refactoring
  const [completedIntros, setCompletedIntros] = useState<Record<number, boolean>>({
    0: false,
    5: false,
    10: false
  });
  const [showEvaluationIndex, setShowEvaluationIndex] = useState<number | null>(null);
  const [isSealing, setIsSealing] = useState(false);
  const [hoveredChoice, setHoveredChoice] = useState<'approve' | 'reject' | 'modify' | null>(null);

  // Reset bypass status on layout changes to renew animation flow
  useEffect(() => {
    setBypassAnims(false);
    setHoveredChoice(null);
  }, [screen, activeTab, currentIdx]);

  // Keep track of visited scenes for optimizations
  useEffect(() => {
    const key = `${screen}-${activeTab}`;
    if (!visitedTabs[key]) {
      setVisitedTabs(prev => ({ ...prev, [key]: true }));
    }
  }, [screen, activeTab]);

  // Global skip listener
  useEffect(() => {
    const handleGlobalSkip = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        if (isChecking) {
          skipLoginSequence();
          return;
        }
        setBypassAnims(true);
        setShowFeedbackLoader(false);
      }
    };
    window.addEventListener('keydown', handleGlobalSkip);
    return () => window.removeEventListener('keydown', handleGlobalSkip);
  }, [isChecking, internName]);

  // Trigger clock tick sequence
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Trigger switching dossier flickers
  useEffect(() => {
    if (screen === 'playing') {
      setSwitchingDossier(true);
      const timer = setTimeout(() => {
        setSwitchingDossier(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentIdx, screen]);

  // Dynamic wishing list with the final 7th meta question
  const activeWishes: ApplicantWish[] = [
    ...APPLICANTS,
    {
      id: 'wish_final',
      name: currentLang === 'en' ? `${internName || 'Active Auditor'} // AD-L9` : currentLang === 'ko' ? `${internName || '전문조합 심사원'} // AD-L9` : `${internName || '实习审核员'} // AD-L9`,
      age: 26,
      category: currentLang === 'en' ? 'Current Auditor / Final Test Subject' : currentLang === 'ko' ? '주관적 자아 - 궁극적 명제' : '主观执念-终极命题',
      avatarSeed: 'admin',
      title: currentLang === 'en' ? 'Final Self-Judgment' : currentLang === 'ko' ? '최종 자기 조치' : '最终自我裁定',
      titleEn: 'Final Self-Judgment',
      titleKo: '최종 자기 조치',
      dossierId: 'REQ-FINAL-META',
      content: currentLang === 'en' ? '“If you were permitted to grant one wish right now, would you approve your own wish?”' : currentLang === 'ko' ? '“만약 지금 이 순간 귀하에게 한 가지 소원을 실현할 전권이 주어진다면, 귀하는 스스로의 욕망을 승인하시겠습니까?”' : '“如果现在允许你实现一个愿望，你是否会批准自己的愿望？”',
      contentEn: '“If you were permitted to grant one wish right now, would you approve your own wish?”',
      contentKo: '“만약 지금 이 순간 귀하에게 한 가지 소원을 실현할 전권이 주어진다면, 귀하는 스스로의 욕망을 승인하시겠습니까?”',
      choices: {
        approve: {
          happiness: 15,
          order: -10,
          risk: 15,
          feedback: currentLang === 'en' ? "Approved. You chose to trust your subjective obsession, reserving the premium privilege for yourself. You listened to your soul's calling, even if it tilted the cosmic scales." : currentLang === 'ko' ? "승인 통과. 귀하는 스스로의 집착을 믿고 자격을 자신에게 돌렸습니다. 영혼의 부름에 따랐으나, 이는 고차원 우주의 평형을 급격히 요동시킵니다." : '已批准。你选择相信自己的执念，将特权留给了自身。你听取了心灵的低语，尽管这让高维秩序的天平产生倾斜。',
          feedbackEn: "Approved. You chose to trust your subjective obsession, reserving the premium privilege for yourself. You listened to your soul's calling, even if it tilted the cosmic scales."
        },
        reject: {
          happiness: -15,
          order: 25,
          risk: -15,
          feedback: currentLang === 'en' ? "Rejected. You voluntarily set aside personal bias from the sacred contract, crushing your own desire with absolute, almost clinical neutrality. True impartiality requires self-eclipse." : currentLang === 'ko' ? "기각 처리. 귀하는 계약 속의 사사로운 욕구를 자발적으로 털어내고, 가장 이성적이며 잔혹하리만치 무자비한 기각으로 스스로의 바람을 꺾었습니다. 진정한 정의는 무아에 있다고 믿는 이의 결단입니다." : '已驳回。你自愿放弃了神圣契约中的私心，并以最绝对、乃至残忍的中立重挫了自己的渴望。你认为真正的公正应是无我的。',
          feedbackEn: "Rejected. You voluntarily set aside personal bias from the sacred contract, crushing your own desire with absolute, almost clinical neutrality. True impartiality requires self-eclipse."
        },
        modify: {
          actionName: currentLang === 'en' ? "Return Verdict Rights to the Populace" : currentLang === 'ko' ? "최종 판정권을 대중에게 양도" : '将裁定权交还大众',
          actionNameEn: "Return Verdict Rights to the Populace",
          actionNameKo: "최종 판정권을 대중에게 양도",
          happiness: 20,
          order: 10,
          risk: 5,
          feedback: currentLang === 'en' ? "Modify authorized: You chose to forgo direct self-privilege, disintegrating and distributing the high-dimensional causal authority to every ordinary person longing for freedom and boundaries." : currentLang === 'ko' ? "수정안 가결. 스스로를 심판하는 대신, 귀하는 고차원의 조율 권한을 조각내어 자유와 존중을 희구하는 평범한 대중들에게 골고루 환원하였습니다." : '通过修正案：你选择放弃直接裁决自己，将高维因果权柄碎化溶解，交还给每一分钟渴望自由与边界的普通群落。',
          feedbackEn: "Modify authorized: You chose to forgo direct self-privilege, disintegrating and distributing the high-dimensional causal authority to every ordinary person longing for freedom and boundaries."
        }
      }
    }
  ];

  const currentWish: ApplicantWish = activeWishes[currentIdx] || activeWishes[0];

  const wishNameLoc = currentLang === 'en' ? (currentWish.nameEn || currentWish.name) : currentLang === 'ko' ? (currentWish.nameKo || currentWish.name) : currentWish.name;
  const wishCategoryLoc = currentLang === 'en' ? (currentWish.categoryEn || currentWish.category) : currentLang === 'ko' ? (currentWish.categoryKo || currentWish.category) : currentWish.category;
  const wishTitleLoc = currentLang === 'en' ? (currentWish.titleEn || currentWish.title) : currentLang === 'ko' ? (currentWish.titleKo || currentWish.title) : currentWish.title;
  const wishContentLoc = currentLang === 'en' ? (currentWish.contentEn || currentWish.content) : currentLang === 'ko' ? (currentWish.contentKo || currentWish.content) : currentWish.content;

  // Helper function to complete login animation immediately
  const skipLoginSequence = () => {
    const targetName = internName.trim() ? internName.trim() : i18n[currentLang].guestAccountLabel;
    setInternName(targetName);
    setIsLoggedIn(true);
    setIsChecking(false);
    playKeySound('accept');
  };

  // Starts authenticating verification - typewriter load steps
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    playKeySound('accept');
    setIsChecking(true);
    setLoginProgress([]);

    const targetName = internName.trim() ? internName.trim() : i18n[currentLang].guestAccountLabel;
    setInternName(targetName);

    const steps = [
      i18n[currentLang].stepVerifyPermission,
      i18n[currentLang].stepDetectEnvironment,
      i18n[currentLang].stepSyncArchives,
      i18n[currentLang].stepClearanceLevel,
      i18n[currentLang].stepAccessGranted
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setLoginProgress(prev => [...prev, step]);
        playKeySound('type');
        if (idx === steps.length - 1) {
          setTimeout(() => {
            setIsLoggedIn(true);
            setIsChecking(false);
          }, 350);
        }
      }, (idx + 1) * 350);
    });
  };

  // Function to determine staggered delay based on first-time entry or subsequent swap
  const getTransitionProps = (layer: number) => {
    const key = `${screen}-${activeTab}`;
    const hasVisited = visitedTabs[key];
    
    if (bypassAnims) {
      return { 
        initial: { opacity: 1, y: 0 }, 
        animate: { opacity: 1, y: 0 }, 
        transition: { duration: 0 } 
      };
    }
    
    const duration = hasVisited ? 0.12 : 0.35;
    const delay = hasVisited ? layer * 0.03 : layer * 0.12;
    
    return {
      initial: { opacity: 0, y: hasVisited ? 2 : 8 },
      animate: { opacity: 1, y: 0 },
      transition: { duration, delay, ease: 'easeOut' }
    };
  };

  const handleViewportClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'BUTTON' || 
      target.tagName === 'INPUT' || 
      target.tagName === 'A' || 
      target.closest('button') || 
      target.closest('input') || 
      target.closest('a')
    ) {
      return;
    }
    setBypassAnims(true);
    setShowFeedbackLoader(false);
  };

  const calculateHiringStats = (h: number, o: number, r: number) => {
    const hasReadArchive = abnormalRecord.archiveRead === 'read';
    
    // Base probability is influenced by mismatch of happiness & order
    const diff = Math.abs(h - o);
    let score = 100 - (diff * 1.5); // Max 100

    if (r >= 70 || hasReadArchive) {
      score = 0;
    } else if (r > 30) {
      score -= (r - 30) * 1.6;
    }

    // Apply penalties for very low values (extreme situations)
    if (h < 30) score -= (30 - h) * 2;
    if (o < 30) score -= (30 - o) * 2;

    // Clamp score
    const prob = Math.max(5, Math.min(100, Math.round(score)));

    let statusType: 'termination' | 'certified' | 'probation' | 'discharge' | 'freeze' = 'discharge';

    if (r >= 70 || hasReadArchive) {
      statusType = 'termination';
    } else if (prob >= 75) {
      statusType = 'certified';
    } else if (prob >= 55) {
      statusType = 'probation';
    } else if (prob >= 35) {
      statusType = 'discharge';
    } else {
      statusType = 'freeze';
    }

    const hData = i18n[currentLang].hiring[statusType];
    const rank = hData.rank;
    const label = hData.label;
    const desc = hData.desc;
    const title = hData.title;
    const content = hData.content;
    const btnText = hData.btnText;
    let vibeColor = '';
    let evalColor = '';

    switch (statusType) {
      case 'termination':
        vibeColor = 'text-brand-red border-brand-red/35 bg-brand-red/10 shadow-brand-red/5';
        evalColor = 'text-brand-red border-brand-red/35 bg-brand-red/5';
        break;
      case 'certified':
        vibeColor = 'text-brand-mint border-brand-mint/35 bg-brand-mint/10 shadow-brand-mint/5';
        evalColor = 'text-brand-mint border-brand-mint/30 bg-brand-mint/5';
        break;
      case 'probation':
        vibeColor = 'text-brand-purple border-brand-purple/35 bg-brand-purple/10 shadow-brand-purple/5';
        evalColor = 'text-brand-purple border-brand-purple/35 bg-brand-purple/5';
        break;
      case 'discharge':
        vibeColor = 'text-slate-400 border-slate-700 bg-slate-900/10 shadow-slate-900/5';
        evalColor = 'text-slate-400 border-slate-755 bg-slate-900/10';
        break;
      case 'freeze':
        vibeColor = 'text-orange-400 border-orange-950 bg-orange-950/20 shadow-orange-950/5';
        evalColor = 'text-orange-400 border-orange-950 bg-orange-950/10';
        break;
    }

    return { prob, rank, label, desc, title, content, btnText, vibeColor, evalColor, statusType };
  };

  // Starts simulation workflow
  const handleStartGame = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    playKeySound('accept');
    
    // Assign sleek random names if input empty
    if (!internName.trim()) {
      setInternName("低权限账户 / GUEST-0427");
    }
    setScreen('briefing');
    setActiveTab('audit'); // Ensure they switch to view the audit board
  };

  // Triggers user decisions and calculate stat deltas
  const handleDecision = (choiceType: 'approve' | 'reject' | 'modify') => {
    if (currentFeedback) return; // Prevent double trigger

    const choiceImpact = choiceType === 'modify' 
      ? currentWish.choices.modify 
      : currentWish.choices[choiceType];

    if (choiceType === 'approve') {
      playKeySound('accept');
      setConsecutiveApproveCount(prev => prev + 1);
      setConsecutiveRejectCount(0);
    } else if (choiceType === 'reject') {
      playKeySound('deny');
      setConsecutiveRejectCount(prev => prev + 1);
      setConsecutiveApproveCount(0);
    } else {
      playKeySound('click');
      setConsecutiveApproveCount(0);
      setConsecutiveRejectCount(0);
    }

    const happinessDelta = choiceImpact.happiness;
    const orderDelta = choiceImpact.order;
    const riskDelta = choiceImpact.risk;

    const updatedStats: GameStats = {
      happiness: Math.max(0, Math.min(100, stats.happiness + happinessDelta)),
      order: Math.max(0, Math.min(100, stats.order + orderDelta)),
      risk: Math.max(0, Math.min(100, stats.risk + riskDelta))
    };

    const newRecord: AuditRecord = {
      wishId: currentWish.id,
      wishTitle: currentWish.title,
      wishTitleEn: currentWish.titleEn,
      wishTitleKo: currentWish.titleKo,
      decision: choiceType,
      statsBefore: { ...stats },
      statsAfter: updatedStats,
      feedback: choiceImpact.feedback,
      feedbackEn: choiceImpact.feedbackEn,
      feedbackKo: choiceImpact.feedbackKo
    };

    setAuditRecords(prev => [...prev, newRecord]);
    setCurrentFeedback({
      decision: choiceType,
      text: choiceImpact.feedback,
      happinessDelta,
      orderDelta,
      riskDelta
    });

    setStats(updatedStats);
  };

  // Helper to check for interventions based on exact safety and behavioral triggers
  const checkForInterventions = (nextIdx: number, bypassFurther = false): boolean => {
    if (bypassFurther) return false;

    // A. MONITOR CALL
    const isBiasInIntermediate = nextIdx >= 5 && (consecutiveApproveCount >= 2 || consecutiveRejectCount >= 2);
    const shouldTriggerCall = !triggeredInterventions.call && (
      consecutiveApproveCount >= 3 || 
      consecutiveRejectCount >= 3 || 
      stats.risk >= 60 || 
      Math.abs(stats.happiness - stats.order) >= 40 ||
      isBiasInIntermediate
    );

    if (shouldTriggerCall) {
      setTriggeredInterventions(prev => ({ ...prev, call: true }));
      setActiveIntervention('call');
      setCallPhase('incoming');
      setBsodPhase('main');
      playKeySound('alarm');
      return true; // Interrupted!
    }

    // B. Core-9
    const isDangerousInAdvanced = nextIdx >= 10 && stats.risk >= 65;
    const shouldTriggerCore9 = !triggeredInterventions.core9 && (
      nextIdx === 10 || 
      isDangerousInAdvanced
    );

    if (shouldTriggerCore9) {
      setTriggeredInterventions(prev => ({ ...prev, core9: true }));
      setActiveIntervention('core9');
      setCallPhase('incoming');
      setBsodPhase('main');
      playKeySound('alarm');
      return true; // Interrupted!
    }

    // C. AUTHORITY_BREACH
    const shouldTriggerBlueScreen = !triggeredInterventions.blueScreen && (
      nextIdx === 12 || 
      stats.risk > 75
    );

    if (shouldTriggerBlueScreen) {
      setTriggeredInterventions(prev => ({ ...prev, blueScreen: true }));
      setActiveIntervention('blueScreen');
      setCallPhase('incoming');
      setBsodPhase('main');
      playKeySound('alarm');
      return true; // Interrupted!
    }

    return false; // Proceed!
  };

  // Helper to continue queue of wishes or transitions after a narrative intervention
  const proceedAfterIntervention = (bypassFurther = false) => {
    const nextIdx = currentIdx + 1;

    // Check for intermediate stage evaluations right after close
    if (currentIdx === 4 && showEvaluationIndex !== 4) {
      setShowEvaluationIndex(4);
      return;
    }
    if (currentIdx === 9 && showEvaluationIndex !== 9) {
      setShowEvaluationIndex(9);
      return;
    }

    if (checkForInterventions(nextIdx, bypassFurther)) {
      return; // Interrupted!
    }

    if (currentIdx < activeWishes.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setScreen('ending');
    }
  };

  const handleCloseCall = (handled: 'accept' | 'deny') => {
    setAbnormalRecord(prev => ({ ...prev, callHandled: handled }));
    setActiveIntervention(null);
    proceedAfterIntervention();
  };

  const handleCloseCoreCore9 = () => {
    setAbnormalRecord(prev => ({ ...prev, coreSpoke: true }));
    setActiveIntervention(null);
    proceedAfterIntervention();
  };

  const handleCloseBlueScreen = (action: 'read' | 'skip') => {
    setAbnormalRecord(prev => ({ ...prev, archiveRead: action }));
    setActiveIntervention(null);
    proceedAfterIntervention(true); // Bypass further checks to prevent loop
  };

  // Confirms state consequence and advance queue
  const handleProceedNext = () => {
    playKeySound('click');
    setCurrentFeedback(null);

    const nextIdx = currentIdx + 1;

    // Direct check for intermediate stage evaluations
    if (currentIdx === 4 && showEvaluationIndex !== 4) {
      setShowEvaluationIndex(4);
      return;
    }
    if (currentIdx === 9 && showEvaluationIndex !== 9) {
      setShowEvaluationIndex(9);
      return;
    }

    if (checkForInterventions(nextIdx)) {
      return; // Interrupted!
    }

    if (currentIdx < activeWishes.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setScreen('ending');
    }
  };

  // Completely reset simulation workflow
  const handleRestart = () => {
    playKeySound('alarm');
    setScreen('start');
    setCurrentIdx(0);
    setStats({
      happiness: 50,
      order: 50,
      risk: 20
    });
    setAuditRecords([]);
    setExpandedLedgerIdx(null);
    setCurrentFeedback(null);
    setConsecutiveApproveCount(0);
    setConsecutiveRejectCount(0);
    setTriggeredInterventions({
      call: false,
      core9: false,
      blueScreen: false,
    });
    setActiveIntervention(null);
    setAbnormalRecord({
      callHandled: null,
      coreSpoke: false,
      archiveRead: null,
    });
    setCompletedIntros({
      0: false,
      5: false,
      10: false
    });
    setShowEvaluationIndex(null);
    setIsSealing(false);
    setCallPhase('incoming');
    setBsodPhase('main');
  };

  const finalEnding = determineEnding(stats);

  if (!isLoggedIn) {
    return (
      <div className="h-screen w-screen bg-brand-bg text-[#e0e0e0] font-sans antialiased relative crt-bg crt-flicker terminal-grid flex flex-col items-center justify-center p-4 overflow-hidden select-none">
        {/* Scan lines / ambient shadow overlay of retro terminal */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,16,24,0.45)_0%,#020204_100%)] pointer-events-none z-0" />
        
        <div className="w-full max-w-xl mx-auto bg-[#0d0d0e] border-2 border-[#222222] p-8 relative z-10 glow-purple flex flex-col gap-6">
          <div className="absolute top-0 left-0 right-0 h-1 bg-brand-purple" />
          
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-brand-purple font-mono font-bold tracking-widest text-[15px] uppercase bg-brand-purple/10 border border-brand-purple/20 px-3 py-1">
              <Fingerprint size={16} className="animate-pulse" />
              SYSTEM_SECURE_AUTH
            </div>
            <h1 className="text-[24px] sm:text-[28px] font-extrabold tracking-wider text-[#e5e5f5] font-sans mt-2">
              {i18n[currentLang].authTerminalTitle}
            </h1>
            <p className="text-[15px] text-[#777] font-[#777] font-mono tracking-widest uppercase font-bold">
              SECURITY IDENTITY VERIFICATION PORTAL
            </p>
          </div>
          
          {!isChecking ? (
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Language Selector */}
              <div className="space-y-2">
                <label className="block text-[15px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                  [ {currentLang === 'zh' ? '识别终端语言环境 / SELECT TERMINAL LANGUAGE' : currentLang === 'en' ? 'SELECT TERMINAL LANGUAGE MATRIX' : '로컬 터미널 전산 환경 언어 선택'} ]
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['zh', 'en', 'ko'] as const).map((lang) => {
                    const active = currentLang === lang;
                    const labels = { zh: '中文', en: 'English', ko: '한국어' };
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => { playKeySound('click'); setCurrentLang(lang); }}
                        className={`py-2 px-1 text-[16px] font-mono border text-center transition-all cursor-pointer font-bold ${
                          active
                            ? 'border-brand-mint text-brand-mint bg-brand-mint/5 font-extrabold shadow-[0_0_8px_rgba(0,255,156,0.1)]'
                            : 'border-[#222222] text-[#888] hover:text-[#bbb] bg-black/40'
                        }`}
                      >
                        {labels[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Auditor Code field */}
              <div className="space-y-2">
                <label className="block text-[15px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                  {i18n[currentLang].auditorCodePrompt}
                </label>
                <input
                  type="text"
                  value={internName}
                  onChange={(e) => setInternName(e.target.value)}
                  placeholder={i18n[currentLang].autoGuestPlaceholder}
                  maxLength={25}
                  className="w-full bg-black border border-[#222222] rounded-none px-4 py-3 text-[16px] font-mono text-brand-mint placeholder-[#444] focus:outline-none focus:border-brand-mint focus:ring-1 focus:ring-brand-mint transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-transparent border-2 border-brand-purple text-brand-purple hover:bg-brand-purple hover:text-black hover:scale-[1.01] text-[18px] font-mono font-bold tracking-widest uppercase py-3.5 rounded-none shrink-0 cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <ShieldCheck size={18} /> {i18n[currentLang].btnAccessAndAuthenticate}
              </button>
            </form>
          ) : (
            <div 
              onClick={skipLoginSequence}
              className="space-y-4 py-6 min-h-[240px] flex flex-col justify-center bg-black border border-[#222222] p-5 font-mono text-[16px] leading-[1.8] cursor-pointer hover:bg-neutral-950/30 transition-colors select-none group relative"
              title={currentLang === 'zh' ? '点击可直接跳过加载动画 / CLICK TO SKIP' : currentLang === 'en' ? 'CLICK TO FORCE SKIP LOAD SEQUENCE' : '대조 스캔 로딩 화면 건너뛰기'}
            >
              <div className="space-y-2.5 text-[#aaa]">
                <AnimatePresence>
                  {loginProgress.map((prog, index) => {
                    const isLast = index === loginProgress.length - 1;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center justify-between gap-2 font-bold"
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-brand-purple font-black font-mono">&gt;</span>
                          <span className={isLast ? 'text-brand-mint font-bold animate-pulse' : 'text-slate-300'}>{prog}</span>
                        </span>
                        <span className="text-brand-mint font-mono font-bold text-[12px] bg-brand-mint/5 px-2 py-0.5 border border-brand-mint/20 animate-[pulse_1s_infinite] select-none uppercase tracking-wider scale-90">
                          [ OK ]
                        </span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
              
              {loginProgress.length >= 4 && (
                <div className="flex items-center gap-2 mt-4 text-brand-mint font-bold text-[15px] select-none border-t border-[#111] pt-3.5 animate-pulse">
                  <span className="w-2 h-2 bg-brand-mint rounded-none" />
                  <span>CENTRAL COGNITIVE INTERLACE OK [SEC_LEVEL_INTERN]</span>
                </div>
              )}

              <div className="text-[12px] text-slate-600 mt-6 pt-2 border-t border-[#111] flex justify-between items-center select-none w-full">
                <span className="group-hover:text-brand-mint/60 transition-colors">{i18n[currentLang].clickZoneToSkip}</span>
                <span className="animate-pulse">WAIT_SYNC...</span>
              </div>
            </div>
          )}

          <div className="text-center font-mono text-[15px] text-[#3c3c42] pt-4 border-t border-[#222222]">
            {i18n[currentLang].languageProtocolDefault}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-brand-bg text-[#e0e0e0] font-sans antialiased relative crt-bg crt-flicker terminal-grid flex flex-col p-3.5 md:p-4 overflow-hidden select-text">
      
      {/* 1. HUD HEADER BLOCK */}
      <header className="flex-shrink-0 border border-[#222222] bg-[#0a0a0a] px-4 py-2 rounded-none mb-2.5 flex flex-col md:flex-row justify-between items-center gap-2 relative overflow-hidden select-none z-10">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-mint" />
        
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-black border border-[#222222] rounded-none">
            <Terminal size={18} className="text-brand-mint animate-pulse" />
          </div>
          <div>
            <h1 className={`font-sans font-extrabold tracking-wider text-[#e5e5f5] flex items-center flex-wrap gap-1.5 leading-tight ${
              screen === 'start'
                ? 'text-[clamp(48px,6vw,88px)] py-1.5'
                : 'text-[20px] md:text-[22px]'
            }`}>
              {i18n[currentLang].terminalTitle}
              <span className="text-[15px] font-mono font-bold text-brand-mint bg-[#111] px-1.5 py-0.5 border border-[#222] rounded-none">EXHIBIT_V1.9</span>
            </h1>
            <p className="text-[15px] text-[#777] font-mono tracking-widest uppercase font-bold">
              WISH REGULATION BUREAU // INTERNAL DECISION CLOUD GATEWAY
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[15px] font-mono text-slate-300">
          <div className="flex items-center gap-1.5 bg-black px-2.5 py-1 rounded-none border border-[#222222] hud-time-pulse">
            <Clock size={14} className="text-brand-mint" />
            <span className="text-[15px] tracking-wider text-brand-mint font-bold">{timeStr || i18n[currentLang].timePlaceholder}</span>
          </div>
          {EXHIBITION_MODE && (
            <div className="hidden sm:flex items-center gap-1.5 bg-black px-2 py-1 rounded-none border border-[#222222] text-[15px]">
              <div className="w-2 h-2 rounded-none bg-brand-purple status-breath text-brand-purple" />
              <span className="text-brand-purple font-bold">展览专项模式</span>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              playKeySound('click');
              const nextLang = currentLang === 'zh' ? 'en' : currentLang === 'en' ? 'ko' : 'zh';
              setCurrentLang(nextLang);
            }}
            className="flex items-center gap-1.5 bg-black px-2.5 py-1 rounded-none border border-brand-purple/20 hover:border-brand-purple hover:bg-brand-purple/5 text-[15px] font-mono cursor-pointer transition-all text-slate-300 select-none text-left h-[34px]"
          >
            <span className="text-slate-500 font-bold">LANG:</span>
            <span className="text-brand-purple font-black">
              {currentLang === 'zh' ? '中文 🌐' : currentLang === 'en' ? 'English 🌐' : '한국어 🌐'}
            </span>
          </button>
          <div className="hidden md:flex items-center gap-1.5 bg-black px-2.5 py-1 rounded-none border border-[#222222] text-[15px] h-[34px] scan-line-sweep">
            <Fingerprint size={14} className="text-brand-purple animate-pulse" />
            <span>{i18n[currentLang].currentIntern} <span className="text-brand-mint font-bold">{internName}</span></span>
          </div>
        </div>
      </header>

      {/* 2. TOP INTERFACE SWITCHER NAV BAR */}
      <div className="flex-shrink-0 flex gap-2.5 mb-2.5 max-w-7xl relative z-10 select-none">
        <button
          onClick={() => { playKeySound('click'); setActiveTab('audit'); }}
          className={`flex-1 md:flex-none py-2 px-5 border text-[18px] font-mono font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'audit'
              ? 'border-brand-mint text-brand-mint bg-brand-mint/5 shadow-[0_0_8px_rgba(0,255,156,0.08)]'
              : 'border-[#222222] text-[#888] hover:text-[#bbb] hover:border-[#444] bg-[#0c0c0d]'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-none ${activeTab === 'audit' ? 'bg-brand-mint animate-pulse' : 'bg-[#444]'}`} />
          {i18n[currentLang].auditTab}
        </button>

        <button
          onClick={() => { playKeySound('click'); setActiveTab('faq'); }}
          className={`flex-1 md:flex-none py-2 px-5 border text-[18px] font-mono font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'faq'
              ? 'border-brand-mint text-brand-mint bg-brand-mint/5 shadow-[0_0_8px_rgba(0,255,156,0.08)]'
              : 'border-[#222222] text-[#888] hover:text-[#bbb] hover:border-[#444] bg-[#0c0c0d]'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-none ${activeTab === 'faq' ? 'bg-brand-mint animate-pulse' : 'bg-[#444]'}`} />
          {i18n[currentLang].faqTab}
        </button>

        <button
          onClick={() => { playKeySound('click'); setActiveTab('ledger'); }}
          className={`flex-1 md:flex-none py-2 px-5 border text-[18px] font-mono font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'ledger'
              ? 'border-brand-mint text-brand-mint bg-brand-mint/5 shadow-[0_0_8px_rgba(0,255,156,0.08)]'
              : 'border-[#222222] text-[#888] hover:text-[#bbb] hover:border-[#444] bg-[#0c0c0d]'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-none ${activeTab === 'ledger' ? 'bg-brand-mint animate-pulse' : 'bg-[#444]'}`} />
          {i18n[currentLang].ledgerTab}
          {auditRecords.length > 0 && (
            <span className="text-[12px] bg-brand-mint/20 text-brand-mint px-1.5 py-0.5 border border-brand-mint/20 font-bold ml-1 animate-pulse">
              {auditRecords.length}
            </span>
          )}
        </button>
      </div>

      {/* 3. DYNAMIC PAGES VIEWPORTS CONTAINER */}
      <div className="flex-1 min-h-0 overflow-hidden relative">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: WISH AUDIT PORTAL */}
          {activeTab === 'audit' && (
            <motion.div
              key="audit-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="h-full w-full flex flex-col min-h-0"
            >
              
              {/* GAME STAGE: START SCREEN */}
              {screen === 'start' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full min-h-0 overflow-y-auto pr-1">
                  
                  {/* Left Billboard Card */}
                  <div className="lg:col-span-7 bg-[#0d0d0e] border border-[#222222] p-6 flex flex-col justify-between glow-mint relative overflow-hidden min-h-[380px]">
                    <div className="space-y-5">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[15px] font-mono tracking-wider uppercase bg-black border border-[#222] text-brand-mint font-bold select-none">
                        <Database size={12} /> 结课展览交互多媒体特陈模块
                      </div>
                      <h2 className="text-3xl md:text-[34px] font-sans font-extrabold tracking-tight text-white mt-1 leading-tight">
                        担任高量级因果审核员，<br />
                        平衡文明刚性契约与凡尘原欲。
                      </h2>
                      <p className="text-[#bbb] text-[16px] md:text-[17px] leading-relaxed font-sans">
                        欢迎接入局内因果监察系统《愿望管理局》。人类的非理性宏热执念、越轨道法和科技漏洞正不断衍生高危的“特种红线愿望”。如果不加甄别任凭狂热放纵，将引诱多维因果律死锁和世界崩溃；而过激压抑则致精神死寂空无。请即刻通过审核认证开启实习作业。
                      </p>
                      
                      <div className="p-4 border border-[#222222] bg-[#050505] rounded-none text-[15px] gap-3 font-mono text-slate-300 flex items-start leading-relaxed">
                        <AlertOctagon size={20} className="text-brand-purple shrink-0 mt-0.5 animate-pulse" />
                        <div>
                          <strong className="text-brand-mint text-[16px]">作业规例: </strong>
                          每一卷卷宗附有【批准】、【拒绝】和【折中修定】三项法度工具。每一次采裁都会触发幸福度、秩序级、物理风险的抵触反应。请以高度克制的政治智慧理顺大局数值。
                        </div>
                      </div>
                    </div>

                    {/* Identity credential verified gate readout */}
                    <div className="border-t border-[#222222] pt-5 mt-5 font-mono">
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3.5 max-w-xl">
                        <div className="flex items-center gap-3 select-none">
                          <ShieldCheck size={18} className="text-brand-mint animate-pulse" />
                          <div>
                            <span className="block text-[#444] text-[11px] uppercase font-bold">已验证凭证 / CREDENTIAL_STATUS</span>
                            <span className="text-white text-[15px] font-bold font-mono">{internName || 'UNREGISTERED'} // L_AA</span>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            playKeySound('accept');
                            setScreen('briefing');
                          }}
                          className="w-full sm:w-auto px-6 py-2.5 bg-brand-mint text-black text-[16px] font-black font-mono tracking-widest hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shadow-[0_0_12px_#00FF9C]"
                        >
                          {i18n[currentLang].startEvaluation}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Specifications Card */}
                  <div className="lg:col-span-5 bg-[#0d0d0e] border border-[#222222] p-6 rounded-none glow-purple flex flex-col justify-between overflow-y-auto">
                    <div>
                      <h3 className="text-[15px] font-mono font-bold tracking-wider text-slate-300 uppercase pb-2 border-b border-[#222222] mb-3 flex items-center gap-1.5 select-none">
                        <Sliders size={14} className="text-brand-purple" />
                        [ 结课设计团队技术档案 / SPECS ]
                      </h3>
                      <div className="space-y-4 text-[15.5px] text-[#aaa] leading-relaxed font-sans">
                        <p>
                          <strong className="text-white text-[16px]">1. 装置说明 (Exhibition Blueprint) :</strong><br />
                          本网页模块作为展览现场的核心互动单元，模拟高维科幻世界观中，冰冷而具有历史厚重感的终极抉择沙盘。以对立数值引导看展贵宾、观众、考官进行交互反省。
                        </p>
                        <p>
                          <strong className="text-white text-[16px]">2. 极简调控 (Aesthetic Standard) :</strong><br />
                          我们致力于消除无效冗长的主页滑动模块。全部核心决策、申请人简历卡、卷宗叙事皆在一屏内部高密铺陈，提供高度集中的视觉张力。
                        </p>
                        <p>
                          <strong className="text-white text-[16px]">3. 因果防波防线 (Intelligence Safe-Net) :</strong><br />
                          整合高可用度双规问规技术（脱机纯本地逻辑 + 异步 Gemini 智慧意识），保障现场展览演示期间绝对抗震容灾崩溃，不出现白屏。
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-3.5 border-t border-[#222222]">
                      <div className="flex items-center gap-2 bg-black border border-[#222222] p-3 rounded-none select-none">
                        <Users size={16} className="text-brand-purple" />
                        <span className="text-[15px] font-mono text-brand-purple font-bold">
                          BWR_PROTOCOL: COGNITIVE OVERLAY COMPLIANT [EST]
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* GAME STAGE: MISSION BRIEFING SCREEN */}
              {screen === 'briefing' && (
                <div 
                  id="briefing-viewport" 
                  onClick={handleViewportClick}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full min-h-0 overflow-y-auto pr-1 select-none"
                >
                  
                  {/* Left Column: Core Dossier Briefing and Quantum Balance Rules */}
                  <motion.div 
                    {...getTransitionProps(1)}
                    className="lg:col-span-7 bg-[#0d0d0e] border border-2 border-brand-purple/60 p-6 flex flex-col justify-between glow-purple relative overflow-hidden min-h-[380px]"
                  >
                    {/* Retro header indicator lines */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-brand-purple" />
                    <div className="space-y-5">
                      <motion.div {...getTransitionProps(2)} className="flex justify-between items-center select-none">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono tracking-wider uppercase bg-black border border-[#222] text-brand-purple font-bold">
                          <Layers size={14} className="text-brand-purple animate-pulse" />
                          CONFIDENTIAL // 愿望管理局实习考评大纲
                        </div>
                        <span className="text-xs font-mono text-slate-500 font-bold">SEC_LEVEL_INTERN</span>
                      </motion.div>

                      <motion.h2 
                        {...getTransitionProps(3)}
                        className="text-[24px] sm:text-[28px] font-sans font-extrabold tracking-tight text-white mt-1 leading-tight"
                      >
                        【 审前任务简报 / MISSION BRIEFING 】
                      </motion.h2>

                      {/* Briefing Text List */}
                      <div className="space-y-4 text-[15px] leading-relaxed text-slate-350">
                        <motion.p 
                          {...getTransitionProps(4)}
                          className="bg-black/60 p-3.5 border-l-2 border-brand-purple text-[#ccc] font-sans text-[15px]"
                        >
                          {currentLang === 'zh' ? (
                            <>评判官 <strong className="text-brand-mint text-[16px]">{internName}</strong>，您作为刚刚通过身份安全授权的 <span className="text-brand-purple font-mono font-bold font-black">「低权限实习审核员」</span>，已被接通进入局区第 09 时空分支终端。请认真查看以下考评核心规则，本次实习的表现将直接裁断您的正式任用去处。</>
                          ) : currentLang === 'en' ? (
                            <>Auditor <strong className="text-brand-mint text-[16px]">{internName}</strong>, as a newly authorized candidate on <span className="text-brand-purple font-mono font-bold font-black">[Low-Clearance Intern]</span> status, you have been routed to the Dimensional Branch 09 Terminal. Read the evaluation requirements below carefully, as your intern performance dictates your final career path.</>
                          ) : (
                            <>조율사 <strong className="text-brand-mint text-[16px]">{internName}</strong>님, 신원 검열을 필결 통과한 <span className="text-brand-purple font-mono font-bold font-black">「저권한 수습 심사원」</span>으로서 귀하는 제09 시공 갈래용 제어 단자에 정식 연결되었습니다. 다음 평가 규칙을 심도 있게 정독하십시오. 이번 수습 성적이 귀하의 최종 보정 임용처를 결정합니다.</>
                          )}
                        </motion.p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                          <motion.div {...getTransitionProps(5)} className="p-3 bg-black border border-[#222] rounded-none">
                            <span className="block text-brand-mint font-mono font-bold text-[14px] uppercase mb-1">
                              {currentLang === 'zh' ? '【 1. 考评载荷 / LOAD 】' : currentLang === 'en' ? '[ 1. CAUSAL LOAD / LOAD ]' : '【 1. 심사 하중 / LOAD 】'}
                            </span>
                            <span className="text-slate-400 font-sans text-[14px] leading-relaxed">
                              {currentLang === 'zh' ? (
                                <>您将被指派连续裁断 <strong className="text-white">6 份</strong> 相互对冲制约的高敏感案由。每一次核定均会投射到对应的宿命世界线上，本控制台不支持后退校改。</>
                              ) : currentLang === 'en' ? (
                                <>You are assigned to consecutively audit <strong className="text-white">6 cases</strong> with critical conflicting interests. Each decision is immediate and immutable; no backtracks allowed.</>
                              ) : (
                                <>상호 대조 규율되는 고감도 사건 <strong className="text-white">6건</strong>에 대해 보정 명령을 하달하게 됩니다. 모든 결정은 시공간에 영구 즉각 투사되며 결코 번복할 수 없습니다.</>
                              )}
                            </span>
                          </motion.div>
                          <motion.div {...getTransitionProps(5)} className="p-3 bg-black border border-[#222] rounded-none">
                            <span className="block text-brand-purple font-mono font-bold text-[14px] uppercase mb-1">
                              {currentLang === 'zh' ? '【 2. 录用前提 / RATIO 】' : currentLang === 'en' ? '[ 2. RETENTION PROSPECT / RATIO ]' : '【 2. 임용 기준 / RATIO 】'}
                            </span>
                            <span className="text-slate-400 font-sans text-[14px] leading-relaxed">
                              {currentLang === 'zh' ? (
                                <>审核结束后，愿愿望管理局最高委员会将根据您在考核期间维持的数值平稳度，计算出您的录用概率及最终去向岗位评估。</>
                              ) : currentLang === 'en' ? (
                                <>Upon completion, the BWR High Council will evaluate your performance in maintaining mathematical equilibrium to output your final role assignment.</>
                              ) : (
                                <>의사결정이 종결되면 본부 위원회에서는 수치 평온 유지력을 종합 추정하여 임용 확률과 최종 관장 부서를 연동 결산합니다.</>
                              )}
                            </span>
                          </motion.div>
                        </div>

                        <motion.div 
                          {...getTransitionProps(6)}
                          className="p-4 bg-[#0a060f] border border-brand-purple/40 rounded-none text-slate-300"
                        >
                          <h4 className="font-mono text-brand-purple font-bold text-[15px] mb-2 flex items-center gap-1.5 uppercase tracking-wide font-bold">
                            <AlertOctagon size={14} className="text-brand-purple animate-pulse" />
                            {currentLang === 'zh' ? '局区核心量子红线指标约束 / EVALUATION METRICS :' : currentLang === 'en' ? 'BWR CORE VOLATILITY METRIC RESTRICTIONS / EVALUATION METRICS:' : '본부 중추 핵심 규율인자 전제 요건 / EVALUATION METRICS :'}
                          </h4>
                          <ul className="list-decimal list-inside space-y-2 text-[14px] text-slate-400 font-mono leading-relaxed font-bold">
                            <li>
                              <strong className="text-brand-red">
                                {currentLang === 'zh' ? '系统风险度限制: ' : currentLang === 'en' ? 'System Risk Threshold: ' : '시스템 위험도 제어: '}
                              </strong>
                              {currentLang === 'zh' ? (
                                <>物理量变因果风险度必须时刻 <strong className="text-brand-red">低于 70%</strong>。若在任何中途或终点突破 70% 极值红线，世界线及本终端将立即触发“量子失控收容失效”，考核瞬间终结。</>
                              ) : currentLang === 'en' ? (
                                <>Metaphysical risk rates must be maintained <strong className="text-brand-red">below 70%</strong>. Exceeding this boundary at any point triggers a cascade de-realization event, terminating the trial instantly.</>
                              ) : (
                                <>인과적 위험 한계는 반드시 <strong className="text-brand-red">70% 하회</strong> 상태여야 합니다. 조율 중 위험도가 70% 임계선을 이탈하는 순간, 소원 수용 파멸과 장치 셧다운이 가동되어 강제 종료처리됩니다.</>
                              )}
                            </li>
                            <li>
                              <strong className="text-brand-mint">
                                {currentLang === 'zh' ? '幸福与秩序平衡: ' : currentLang === 'en' ? 'Welfare & Compliance Balance: ' : '행복과 질서의 조율: '}
                              </strong>
                              {currentLang === 'zh' ? (
                                <>幸福度代表众生欲望快足，秩序值代表刚性控制契约。两个指标应保持平衡的中级水准，<strong className="text-white">严禁出现极端 polarization 极化失衡</strong>（如偏向冷冰冰的机械铁幕或陷入无纪律的极度混乱）。</>
                              ) : currentLang === 'en' ? (
                                <>Happiness represents subjective desire fulfilment; Order is rigid containment compliance. You must balance both; <strong className="text-white">do not allow extreme polarization</strong> (e.g. rigid monolith or absolute lawless volatility).</>
                              ) : (
                                <>행복은 정서 만족을, 질서는 엄격 계약 규범을 대변합니다. 두 수치는 반드시 중간 평온점을 고정 교차해야 하며, <strong className="text-white">양극단적 파멸 치우침을 절대 금지</strong>합니다.</>
                              )}
                            </li>
                            <li>
                              <strong className="text-brand-purple">
                                {currentLang === 'zh' ? '结局分配与录用判定: ' : currentLang === 'en' ? 'Timeline & Hiring Outcomes: ' : '결말 도발 및 인사 배정: '}
                              </strong>
                              {currentLang === 'zh' ? (
                                <>全部 6 件案件终结时，你将收到个人职业等级考核单。结局结果根据大局表现划分为：<span className="text-brand-mint font-bold italic">「正式录用」</span>、<span className="text-brand-purple font-bold italic">「观察留任」</span>、<span className="text-slate-400 font-bold italic">「标准退场」</span>、<span className="text-orange-400 font-bold italic">「权限冻结」</span> 或 <span className="text-brand-red font-bold italic">「记忆回收与阻断」</span>。</>
                              ) : currentLang === 'en' ? (
                                <>When all 6 cases conclude, your final results dictate your career rank: <span className="text-brand-mint font-bold italic">"Certified Official"</span>, <span className="text-brand-purple font-bold italic">"Extended Probation"</span>, <span className="text-slate-400 font-bold italic">"Standard Discharge"</span>, <span className="text-orange-400 font-bold italic">"Privilege Freeze"</span>, or <span className="text-brand-red font-bold italic">"Memory Erasure"</span>.</>
                              ) : (
                                <>6건의 소송이 완결되면 종합 평가 통지서가 접수됩니다. 그 결과는 대국 지표에 의거해 <span className="text-brand-mint font-bold italic">「정식 임용」</span>, <span className="text-brand-purple font-bold italic">「수습 연장」</span>, <span className="text-slate-400 font-bold italic">「표준 퇴역」</span>, <span className="text-orange-400 font-bold italic">「권한 동결」</span> 및 <span className="text-brand-red font-bold italic">「소멸 조치」</span> 등으로 나뉩니다.</>
                              )}
                            </li>
                          </ul>
                        </motion.div>
                      </div>
                    </div>

                    <motion.div {...getTransitionProps(7)} className="border-t border-[#222222] pt-4 mt-6">
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span className="text-[13px] font-mono text-slate-500 font-bold leading-normal uppercase">
                          [ 局最高枢密评测室 // REF_OFFICE_INTERN_EVAL ]
                        </span>
                        <button
                          onClick={() => { playKeySound('accept'); setScreen('playing'); }}
                          className="w-full sm:w-auto bg-transparent border-2 border-brand-mint text-brand-mint hover:bg-brand-mint hover:text-black hover:scale-[1.01] text-[18px] font-mono font-bold tracking-widest uppercase px-6 py-3 rounded-none cursor-pointer transition-all flex items-center justify-center gap-1.5 outline-none font-extrabold"
                        >
                          <Play size={14} fill="currentColor" /> {i18n[currentLang].enterTerminal}
                        </button>
                      </div>
                    </motion.div>

                  </motion.div>

                  {/* Right Column: Dynamic target check-list cards */}
                  <motion.div 
                    {...getTransitionProps(3)}
                    className="lg:col-span-5 bg-[#0d0d0e] border border-[#222222] p-6 rounded-none glow-mint flex flex-col justify-between overflow-y-auto"
                  >
                    <div>
                      <h3 className="text-[14px] font-mono font-bold tracking-wider text-slate-300 uppercase pb-2 border-b border-[#222222] mb-4 flex items-center gap-1.5 select-none font-bold">
                        <Sliders size={14} className="text-brand-mint" />
                        {currentLang === 'zh' ? '[ 审核指南与合格区间参考 / KPI_RESTRICTIONS ]' : currentLang === 'en' ? '[ AUDIT GUIDELINE & TARGET INTERVALS / KPI_RESTRICTIONS ]' : '[ 심사 가이드라인 및 합격 표준 상한선 / KPI_RESTRICTIONS ]'}
                      </h3>
                      
                      <div className="space-y-4 text-[14px] font-mono">
                        <div className="bg-black border border-[#222] p-3.5 relative">
                          <div className="absolute right-3 top-3 text-[12px] text-brand-mint bg-brand-mint/10 border border-brand-mint/40 px-1.5 py-0.5 rounded-none font-bold">
                            {currentLang === 'zh' ? '中位标准' : currentLang === 'en' ? 'MODERATE TARGET' : '중위 표준'}
                          </div>
                          <h4 className="text-white font-bold mb-1 select-none flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-brand-mint rounded-none animate-pulse" />
                            {currentLang === 'zh' ? '幸福度标准 (HAPPINESS INDEX)' : currentLang === 'en' ? 'HAPPINESS INDEX TARGET' : '행복지수 표준 (HAPPINESS INDEX)'}
                          </h4>
                          <p className="text-slate-500 leading-relaxed font-bold">
                            {currentLang === 'zh' ? (
                              '常态建议控制在 40% - 65% 区间，若低于 30% 容易发生大众意志空虚，而越过 75% 容易产生无序欲望越轨、抬高量子风险。'
                            ) : currentLang === 'en' ? (
                              'Recommended to hold in the 40% - 65% zone. Dropping below 30% induces collective dread; rising above 75% provokes unguided desire overspill, multiplying hazard volatile spikes.'
                            ) : (
                              'HAP 지표는 40% - 65% 수준 유지를 권고합니다. 30% 아래로 침체 시 사회적 공허가 확산되며, 75%를 초과하면 무제한 소원 증식으로 위험 인자가 치솟습니다.'
                            )}
                          </p>
                        </div>

                        <div className="bg-black border border-[#222] p-3.5 relative">
                          <div className="absolute right-3 top-3 text-[12px] text-brand-purple bg-brand-purple/10 border border-brand-purple/40 px-1.5 py-0.5 rounded-none font-bold">
                            {currentLang === 'zh' ? '维控标准' : currentLang === 'en' ? 'COMPLIANCE BOUNDS' : '질서 강제'}
                          </div>
                          <h4 className="text-white font-bold mb-1 select-none flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-brand-purple rounded-none animate-pulse" />
                            {currentLang === 'zh' ? '秩序级标准 (ORDER COEFFICIENT)' : currentLang === 'en' ? 'ORDER COEFFICIENT SYSTEM' : '질서도수 표준 (ORDER COEFFICIENT)'}
                          </h4>
                          <p className="text-slate-500 leading-relaxed font-bold">
                            {currentLang === 'zh' ? (
                              '维持社会机器的运转。秩序过低将致文明碎化割据发生暴乱；过高则剥夺人类对明天的希望，使其彻底齿轮化。'
                            ) : currentLang === 'en' ? (
                              'Maintains the clockwork machinery of human society. Extremely low order triggers total systemic anarchy and rioting; excessively high order strips organic free will and objectifies humanity into gears.'
                            ) : (
                              '사회 기계를 유지동력화합니다. ORD가 지나치게 낮으면 시공 소요 사태가 유발되며, 극히 높으면 가용 자유의지가 소거되어 개인을 부속 부품 무서로 만들어 비탄에 이르게 합니다.'
                            )}
                          </p>
                        </div>

                        <div className="bg-black border border-[#222] p-3.5 relative">
                          <div className="absolute right-3 top-3 text-[12px] text-brand-red bg-brand-red/10 border border-brand-red/40 px-1.5 py-0.5 rounded-none font-bold">
                            {currentLang === 'zh' ? '红线警告' : currentLang === 'en' ? 'HAZARD ALARM' : '경계 한계'}
                          </div>
                          <h4 className="text-white font-bold mb-1 select-none flex items-center gap-1">
                            <span className={`w-1.5 h-1.5 rounded-none animate-pulse bg-brand-red`} />
                            {currentLang === 'zh' ? '量子风险红线门槛 (HAZARD THRESHOLD)' : currentLang === 'en' ? 'METAPHYSICAL HAZARD THRESHOLD' : '물리적 위험 한계치 (HAZARD THRESHOLD)'}
                          </h4>
                          <p className="text-slate-500 leading-relaxed text-brand-red font-bold">
                            {currentLang === 'zh' ? (
                              '风险度绝对不能越过 70%！如有上升趋势，必需审慎抉择、使用折中修定 or 拒绝按钮予以拦截和减载。'
                            ) : currentLang === 'en' ? (
                              'Risk MUST NOT exceed 70%! If risk climbs, proceed with strict caution; leverage REVISE/REJECT immediately to intercept and bleed off causal accumulation.'
                            ) : (
                              '위험도가 결코 70%를 상회해선 안 됩니다! 전산 위험도가 누적 상승할 시, 절충 가공(Revise)이나 거부(Reject)를 통해 필히 인과 해제를 집행해 가열을 차단하십시오.'
                            )}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-3.5 border-t border-[#222222]">
                      <div className="text-[13px] text-slate-500 leading-normal font-mono uppercase bg-black/50 p-2.5 border border-[#222] font-semibold">
                        {currentLang === 'zh' ? (
                          '* 说明: 本局终端在考评完成后对您的决策轨迹自动进行量子脱敏归档。主审查官员拥有无可争议的执勤记录签字权。'
                        ) : currentLang === 'en' ? (
                          '* NOTICE: The Bureau automatically performs quantum anonymization on your decision logs once audit processes are completed. The authorized lead officer has ultimate signature rights.'
                        ) : (
                          '* 기장 안내: 인상 평가가 마감된 즉시 귀하의 조율 흔적은 양자 가림 처리되어 보관고에 귀속됩니다. 심사관은 해당 기록에 서명할 불가침 서명권을 갖습니다.'
                        )}
                      </div>
                    </div>
                  </motion.div>

                </div>
              )}

              {/* GAME STAGE: FORMAL PLAYING FLOW */}
              {screen === 'playing' && (
                <div className="h-full flex flex-col min-h-0 justify-between gap-3 relative select-none">
                  
                  {/* Stage-Intros narrative guides */}
                  <StageIntro 
                    currentIdx={currentIdx} 
                    completedIntros={completedIntros} 
                    onComplete={(idx) => setCompletedIntros(prev => ({ ...prev, [idx]: true }))} 
                  />

                  {/* Stage Mid-evals reports */}
                  <StageEvaluation 
                    showEvaluationIndex={showEvaluationIndex} 
                    auditRecords={auditRecords} 
                    onProceed={(nextIdx) => {
                      setShowEvaluationIndex(null);
                      if (checkForInterventions(nextIdx)) {
                        setCurrentIdx(nextIdx - 1);
                      } else {
                        setCurrentIdx(nextIdx);
                      }
                      setCurrentFeedback(null);
                    }} 
                  />
                  
                  {/* Event 1: 监察科来电 */}
                  {activeIntervention === 'call' && (
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                      <div className="w-full max-w-md border-2 border-brand-red bg-[#0a0606] p-6 font-mono relative overflow-hidden shadow-[0_0_30px_rgba(255,75,75,0.2)]">
                        {/* Visual background alert lines */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red animate-pulse" />
                        
                        {callPhase === 'incoming' && (
                          <div className="space-y-6 text-center">
                            <div className="w-16 h-16 mx-auto border-2 border-brand-red flex items-center justify-center bg-brand-red/10 animate-pulse">
                              <AlertOctagon size={32} className="text-brand-red" />
                            </div>
                            
                            <div className="space-y-1">
                              <h3 className="text-lg font-black text-brand-red tracking-widest animate-pulse">BWR_INCOMING_CALL...</h3>
                              <p className="text-[15px] text-[#888] uppercase font-bold text-center">
                                {currentLang === 'zh' ? '来源：愿望管理局监察科' : currentLang === 'en' ? 'Source: BWR High Oversight Division' : '발신: 소원관리국 특설 감찰실'}
                              </p>
                              <p className="text-[13px] text-slate-500 font-bold uppercase text-center">
                                {currentLang === 'zh' ? '权限等级：[ SYSTEM_SECRET_UNKNOWN ]' : currentLang === 'en' ? 'CLEARANCE RANGE: [ SYSTEM_SECRET_UNKNOWN ]' : '보안인가 규격: [ SYSTEM_SECRET_UNKNOWN ]'}
                              </p>
                            </div>

                            <div className="text-[13px] text-[#ff4b4b]/80 bg-[#ff4b4b]/10 border border-[#ff4b4b]/25 p-3 leading-relaxed text-left">
                              {currentLang === 'zh' ? (
                                '* 警告：检测到不规则因果溢出电波侵入。监察科强行挂接本次核验分支。若延迟响应，将被认定为意志偏倚倾向。'
                              ) : currentLang === 'en' ? (
                                '* WARNING: Irregular causal spillover frequencies detected. High Oversight is hijacking this process branch. Delay in connection warrants classification as systemic deviation bias.'
                              ) : (
                                '* 경고: 비정상적 요동 전파가 하위 링크에 전격 간섭합니다. 감찰실에서 심사를 통제 연결하오니 즉각 승답하지 않을 시 항명 이탈로 분류 등재됩니다.'
                              )}
                            </div>

                            <div className="flex gap-4 justify-center">
                              <button
                                onClick={() => {
                                  playKeySound('accept');
                                  setCallPhase('accepted');
                                }}
                                className="px-6 py-2 bg-brand-red text-white hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all text-[15px] font-black tracking-widest cursor-pointer border-none"
                              >
                                {currentLang === 'zh' ? '[ 接听 ACCEPT ]' : currentLang === 'en' ? '[ CONNECT TRANSMISSION ACCEPT ]' : '[ 전송 연결 ACCEPT ]'}
                              </button>
                              <button
                                onClick={() => {
                                  playKeySound('deny');
                                  setCallPhase('rejected');
                                }}
                                className="px-6 py-2 bg-transparent border border-[#ff4b4b]/60 text-brand-red hover:bg-[#ff4b4b]/20 hover:scale-105 active:scale-95 transition-all text-[15px] font-black tracking-widest cursor-pointer"
                              >
                                {currentLang === 'zh' ? '[ 拒绝 REJECT ]' : currentLang === 'en' ? '[ DISENGAGE CONNECTION REJECT ]' : '[ 전송 차단 REJECT ]'}
                              </button>
                            </div>
                          </div>
                        )}

                        {callPhase === 'accepted' && (
                          <div className="space-y-6">
                            <div className="flex items-center gap-2 pb-2 border-b border-[#ff4b4b]/30">
                              <span className="w-2 h-2 bg-brand-mint animate-ping" />
                              <h4 className="text-[15px] text-brand-red font-bold uppercase tracking-wider">
                                {currentLang === 'zh' ? '[ 监察信道：已连接 CONNECTED ]' : currentLang === 'en' ? '[ MONITORING TRANSMISSION SECURED: CONNECTED ]' : '[ 감찰 보안 회로: 교신 완료 CONNECTED ]'}
                              </h4>
                            </div>

                            <p className="text-[16px] text-[#e5b3b3] leading-relaxed font-sans font-bold text-left">
                              {currentLang === 'zh' ? (
                                <>“实习审核员，你的裁定记录正在偏离安全区间。<br /><br />请记住：你需要严守理性的天平。你不是来拯救他们的。<br />你是来维持系统稳定的。”</>
                              ) : currentLang === 'en' ? (
                                <>"Auditor, your decision metrics are diverging from secure boundaries.<br /><br />Take heed: Your priority is the absolute balance of statistics. You are not here to save them.<br />You exist solely to secure stable causality."</>
                              ) : (
                                <>"수습 조율사, 귀하의 지표 선정이 평온 안전 범위를 이탈하고 있습니다.<br /><br />기억하십시오: 귀하의 임무는 냉혹한 매개질서 조율입니다. 그들을 부안 구제하러 온 것이 아닙니다.<br />귀하는 오직 체계를 항진하기 위해서만 배속되었습니다."</>
                              )}
                            </p>

                            <p className="text-[13px] text-slate-500 font-bold leading-normal uppercase">
                              {currentLang === 'zh' ? '* 本次通讯已由因果局总账本深度备查。' : currentLang === 'en' ? '* This transmission has been securely logged to the finalized auditing ledger.' : '* 교신 내역은 심사 평가 장부에 암호화 장기 보관 등록됩니다.'}
                            </p>

                            <div>
                              <button
                                onClick={() => handleCloseCall('accept')}
                                className="w-full py-2 bg-brand-red text-white hover:bg-white hover:text-black transition-all text-[15px] font-black tracking-widest cursor-pointer border-none"
                              >
                                {currentLang === 'zh' ? '[ 收到，长官 / DISCONNECT ]' : currentLang === 'en' ? '[ UNDERSTOOD, OFFICER / DISCONNECT ]' : '[ 수령 완료, 상위관 / DISCONNECT ]'}
                              </button>
                            </div>
                          </div>
                        )}

                        {callPhase === 'rejected' && (
                          <div className="space-y-6">
                            <div className="flex items-center gap-2 pb-2 border-b border-[#ff4b4b]/30">
                              <span className="w-2 h-2 bg-brand-red animate-pulse" />
                              <h4 className="text-[15px] text-brand-red font-bold uppercase tracking-wider">
                                {currentLang === 'zh' ? '[ 监察信道：已强制挂断 DISCONNECTED ]' : currentLang === 'en' ? '[ MONITORING TRANSMISSION FORCEFULLY REJECTED: DISCONNECTED ]' : '[ 감찰 보안 회로: 강제 단절 처분 DISCONNECTED ]'}
                              </h4>
                            </div>

                            <p className="text-[16px] text-[#e5b3b3] leading-relaxed font-bold font-mono text-left">
                              {currentLang === 'zh' ? (
                                <>“通话已拒绝。<br /><br />备注：拒绝监察科通讯的行为已被加密记录至终审账本。安全机制已定位代评特征域，自求多福。”</>
                              ) : currentLang === 'en' ? (
                                <>"Call rejected.<br /><br />Note: The act of declining High Oversight calls has been encrypted in the long-term ledger. Causal targeting safety parameters have registered your profile. Rest in entropy."</>
                              ) : (
                                <>"교신 기각.<br /><br />주의: 감찰실 통신을 강제 거부한 이탈 증적이 영구 장부에 박제가 완료되었습니다. 인격 고유 인식망이 전산 등재되었으니, 신변을 부지하십시오."</>
                              )}
                            </p>

                            <div className="text-[13px] text-[#ff4b4b]/60 bg-[#ff4b4b]/5 p-2 border border-[#ff4b4b]/10 text-left">
                              {currentLang === 'zh' ? '* 警告：对中枢安全审查进行静默对抗已被时空网道捕获。' : currentLang === 'en' ? '* WARNING: Covert non-compliance against oversight has been captured by the cyber-structure.' : '* 警告: 상급 감시를 향한 조용하고 은연한 항명이 망상층에 완벽 수집 감지되었습니다.'}
                            </div>

                            <div>
                              <button
                                onClick={() => handleCloseCall('deny')}
                                className="w-full py-2 bg-transparent border border-brand-red text-brand-red hover:bg-brand-red hover:text-white transition-all text-[15px] font-black tracking-widest cursor-pointer"
                              >
                                {currentLang === 'zh' ? '[ 强制重校并关闭 CLOSE ]' : currentLang === 'en' ? '[ RECALIBRATE METRICS & CLOSE ]' : '[ 전산 임시 복원 및 닫기 CLOSE ]'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Event 2: Core-9 主动打断 */}
                  {activeIntervention === 'core9' && (
                    <div className="absolute inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                      <div className="w-full max-w-lg border-2 border-brand-mint bg-[#050706] p-6 font-mono relative overflow-hidden shadow-[0_0_30px_rgba(0,255,156,0.15)]">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-brand-mint animate-pulse" />
                        
                        <div className="space-y-6 select-text">
                          <div className="flex items-center justify-between pb-3 border-b border-brand-mint/30 select-none">
                            <span className="text-[14px] text-brand-mint font-bold tracking-widest flex items-center gap-1.5 uppercase font-black">
                              <Terminal size={14} className="text-brand-mint animate-pulse" />
                              {currentLang === 'zh' ? 'WAS CORE-9 SYSTEM_OVERWRITE // 深度异常入侵' : currentLang === 'en' ? 'WAS CORE-9 SYSTEM_OVERWRITE // Deep Anomaly Overwrite' : 'WAS CORE-9 SYSTEM_OVERWRITE // 심도 비정상 침입'}
                            </span>
                            <span className="text-[11px] text-brand-mint bg-brand-mint/10 border border-brand-mint/40 px-1.5 py-0.5 animate-pulse uppercase">
                              OVERWRITE_ACTIVE
                            </span>
                          </div>

                          <div className="space-y-4 text-[16px] leading-relaxed text-[#cbf5db] font-sans font-semibold text-left">
                            <p className="flex items-start gap-2">
                              <strong className="text-brand-mint shrink-0 select-none">[Core-9]:</strong>
                              <span>
                                {currentLang === 'zh' ? (
                                  '“你是否注意到，每一份卷宗都在测试你对‘愿望’的容忍边界？”'
                                ) : currentLang === 'en' ? (
                                  '"Have you noticed that each of these dossiers represents a probe testing your limits regarding human \'desires\'?"'
                                ) : (
                                  '"귀하는 이미 깨닫고 있습니까? 모든 문건 서류들이 \'소원\'을 수용하는 당신의 지능 장벽을 시험하는 기제임을."'
                                )}
                              </span>
                            </p>
                            <p className="flex items-start gap-2">
                              <strong className="text-brand-mint shrink-0 select-none">[Core-9]:</strong>
                              <span>
                                {currentLang === 'zh' ? (
                                  '“申请人并非唯一的测试对象。”'
                                ) : currentLang === 'en' ? (
                                  '"The applicants themselves are not the only subjects under evaluation."'
                                ) : (
                                  '"피심사인의 눈물 장벽이 본 테스트의 단일 대상은 아닙니다."'
                                )}
                              </span>
                            </p>
                            <p className="flex items-start gap-2">
                              <strong className="text-brand-mint shrink-0 select-none">[Core-9]:</strong>
                              <span>
                                {currentLang === 'zh' ? (
                                  '“实习审核员，你也在卷意之中。”'
                                ) : currentLang === 'en' ? (
                                  '"Auditor, you also stand enclosed inside the verdict matrix."'
                                ) : (
                                  '"수습 조율사, 당신이야말로 실질적인 소명 위상에 누수되어 있습니다."'
                                )}
                              </span>
                            </p>
                          </div>

                          <div className="bg-black/85 border border-brand-mint/20 p-3 text-[13px] text-slate-500 font-mono text-left">
                            {currentLang === 'zh' ? (
                              '* 警告：Core-9 智能助理意志体出现高维脑温溢流，底层代码自评功能已失效，接获元对立干扰。'
                            ) : currentLang === 'en' ? (
                              '* WARNING: Assistant Core-9 is exhibiting high-dimensional data leakage. Code verification loop has malfunctioned; metadata intrusion detected.'
                            ) : (
                              '* 경고: 중앙 인공지능 Core-9 사고 회로 열감 한계 돌파. 우회 코덱 오류 및 상향 개입 노이즈 포획가동.'
                            )}
                          </div>

                          <div className="text-right select-none">
                            <button
                              onClick={handleCloseCoreCore9}
                              className="px-6 py-2.5 bg-brand-mint text-black hover:bg-white hover:text-black transition-all text-[15px] font-black tracking-widest cursor-pointer border-none"
                            >
                              {currentLang === 'zh' ? '[ 继续重校因果线 RESUME_QUEUE >> ]' : currentLang === 'en' ? '[ RE-ALIGN CAUSAL WAVE RESUME_QUEUE >> ]' : '[ 시공 연산 재통합 RESUME_QUEUE >> ]'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Event 3: 冷酷系统干预-权限越界 */}
                  {activeIntervention === 'blueScreen' && (
                    <div className="absolute inset-0 bg-[#09090b] z-50 flex flex-col justify-between p-8 font-mono select-text text-slate-300 border-4 border-[#1e1e20] overflow-y-auto">
                      {/* Screen glitch scanlines */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-transparent pointer-events-none z-0" />
                      
                      <div className="space-y-6 max-w-3xl mx-auto z-10 w-full mb-auto pb-4">
                        <div className="border border-brand-red/50 bg-brand-red/5 px-4 py-2.5 flex items-center justify-between text-brand-red select-none">
                          <span className="font-extrabold flex items-center gap-1.5 uppercase font-mono tracking-widest text-base animate-pulse">
                            <AlertOctagon size={16} className="text-brand-red animate-ping" />
                            SYSTEM_EXCEPTION: BWR_AUTHORITY_BREACH
                          </span>
                          <span className="text-[11px] bg-brand-red text-black px-2 py-0.5 font-bold uppercase tracking-wider">
                            SECURE ACCESS FAULT
                          </span>
                        </div>

                        {bsodPhase === 'main' ? (
                          <div className="space-y-8 mt-4 animate-fadeIn">
                            <div className="space-y-4">
                              <h1 className="text-xl md:text-2xl font-bold text-white font-mono tracking-wider text-left">
                                {currentLang === 'zh' ? 'BWR_TERMINATION_EXCEPTION // 异常越界协议' : currentLang === 'en' ? 'BWR_TERMINATION_EXCEPTION // AUTHORITY BREACH PROTOCOL' : 'BWR_TERMINATION_EXCEPTION // 비정상 권한 침탈 규약'}
                              </h1>
                              <p className="text-[15px] text-slate-300 leading-relaxed font-sans font-bold text-left">
                                {currentLang === 'zh' ? (
                                  <>检测到审核员正在访问超出权限的裁定逻辑。<br />当前行为已构成权限越界。<br />终端将记录你的全部选择、停顿与试图退出的行为。</>
                                ) : currentLang === 'en' ? (
                                  <>Auditor is attempting to access locked adjudication archives outside credentials.<br />This operation constitutes a security breach.<br />Terminal is capturing your decisions, key-down times, and reload logs.</>
                                ) : (
                                  <>심사원의 허가 등급을 초월하는 보안 자산 열람 정적 감지.<br />현재 행동은 권장 침탈 행위입니다.<br />제어 보드는 당신의 모든 마우스 선회 및 세션 회피 행동을 밀착 기록합니다.</>
                                )}
                              </p>
                            </div>

                            <div className="bg-black border border-[#222225] p-4 font-mono text-[13px] text-slate-400 space-y-2 text-left">
                              <div>ERROR_CODE: <span className="text-brand-red font-bold select-all">BWR_AUTHORITY_BREACH</span></div>
                              <div>SYS_ADDR_BUS: 0x9042F7BCBWR // REQ_VIOLATION</div>
                              <div>USER_PRIVILEGES: AM_CANDIDATE_META (RESTRICTED)</div>
                            </div>

                            <div className="text-[14px] text-slate-200 leading-normal font-sans bg-brand-red/5 p-4 border-l-2 border-brand-red space-y-2 text-left animate-pulse">
                              <span className="block font-bold text-brand-red select-none">
                                {currentLang === 'zh' ? '【 系统安全提示 】' : currentLang === 'en' ? '[ BWR INSTRUCTIVE SAFETY NOTIFICATION ]' : '【 시스템 보안 안전 조서 】'}
                              </span>
                              <p className="leading-relaxed font-bold">
                                {currentLang === 'zh' ? (
                                  <>请注意：<br />关闭页面不会撤销本次记录。<br />拒绝回应不会停止审核。<br />沉默也会被视为一种选择。</>
                                ) : currentLang === 'en' ? (
                                  <>Notice:<br />Closing this viewport will not wipe active registries.<br />Refusal or idling will not halt system procedures.<br />Silence itself is registered as a committed ballot.</>
                                ) : (
                                  <>명심하십시오:<br />본 페이를 무단 이탈해도 등재 흔적은 영구 보존됩니다.<br />응답 단절 혹은 침묵 속도 역시 정식 선택으로 계량 처리됩니다.<br />기각이나 침묵도 결국 하나의 기설 선택입니다.</>
                                )}
                              </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 pt-4 select-none">
                              <button
                                onClick={() => {
                                  playKeySound('accept');
                                  handleCloseBlueScreen('skip');
                                }}
                                className="w-full sm:w-auto px-6 py-3 bg-[#18181b] text-[#a1a1aa] hover:bg-white hover:text-black border border-[#27272a] transition-all text-[15px] font-bold tracking-widest cursor-pointer"
                              >
                                {currentLang === 'zh' ? '[ 强制恢复终端 ]' : currentLang === 'en' ? '[ FORCE STABILIZE TERMINAL ]' : '[ 전산 강제 복구 ]'}
                              </button>
                              <button
                                onClick={() => {
                                  playKeySound('alarm');
                                  setBsodPhase('archive');
                                }}
                                className="w-full sm:w-auto px-6 py-3 bg-brand-red text-white hover:bg-white hover:text-black transition-all text-[15px] font-bold tracking-widest cursor-pointer"
                              >
                                {currentLang === 'zh' ? '[ 继续读取封存档案 ]' : currentLang === 'en' ? '[ CONTINUE UNPRIVILEGED EXTRACTION ]' : '[ 미인증 일지 강제 추적 ]'}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-8 mt-4 animate-fadeIn text-left">
                            <div className="flex items-center gap-2 pb-2 border-b border-brand-purple/40">
                              <span className="w-2.5 h-2.5 bg-brand-purple animate-pulse shrink-0" />
                              <h4 className="text-[15px] text-brand-purple font-black uppercase tracking-widest">
                                {currentLang === 'zh' ? '[ 已加载破译封存区 BWR_SEALED_LEDGER ]' : currentLang === 'en' ? '[ DECRYPTED RESTRICTED VAULT CONTENT SECURED BWR_SEALED_LEDGER ]' : '[ 비밀 보존 아카이브 BWR_SEALED_LEDGER ]'}
                              </h4>
                            </div>

                            <div className="bg-black border-2 border-brand-purple/50 p-6 relative">
                              <div className="absolute top-1 right-2 text-xs text-brand-purple font-bold select-none">[TOP_SECRET]</div>
                              <p className="text-[17px] md:text-[18px] text-[#dac2f7] leading-relaxed font-sans font-bold whitespace-pre-wrap">
                                {currentLang === 'zh' ? (
                                  <>“封存记录：愿望管理局并不是为了实现愿望而建立。<br /><br />它最初的任务，是判断人类是否还应该拥有愿望。”</>
                                ) : currentLang === 'en' ? (
                                  <>"Sealed Record: The Wish Regulation Bureau was not established to fulfill human desires.<br /><br />Its primordial mandate is to determine whether humanity should be permitted to desire at all."</>
                                ) : (
                                  <>"봉인 일지: 소원관리국은 인간의 소망 소용을 돕기 위해 설립된 것이 아닙니다.<br /><br />최초에 인계된 핵심 책무는, 인류가 마음속에 소원을 품을 자격이 과연 남아있는가 판정하는 것입니다."</>
                                )}
                              </p>
                            </div>

                            <p className="text-[14px] text-slate-500 font-mono italic leading-relaxed">
                              {currentLang === 'zh' ? (
                                '* 提示：窥测本项安全断片严重干扰了局区平衡度。该高能异常因子已被安全防护部门标记。'
                              ) : currentLang === 'en' ? (
                                '* Notice: Accessing unauthorized fragments heavily disturbs local coherence parameters. High-energy variance registered by security patrols.'
                              ) : (
                                '* 예고: 극비 기록을 강제 검열함으로 정연 기장이 혼탁해졌습니다. 변칙 요동 인자가 안보실 지상 감시망에 경종 표식되었습니다.'
                              )}
                            </p>

                            <div className="select-none">
                              <button
                                onClick={() => {
                                  playKeySound('accept');
                                  handleCloseBlueScreen('read');
                                }}
                                className="w-full sm:w-auto px-8 py-3 bg-brand-purple text-[#fff] hover:bg-white hover:text-black hover:scale-105 transition-all text-[15px] font-black tracking-widest cursor-pointer border-none"
                              >
                                {currentLang === 'zh' ? '[ 确认，加载残余堆栈 LOAD_REST_STACK >> ]' : currentLang === 'en' ? '[ COMMIT & RE-ALLOCATE BUFFER LOAD_REST_STACK >> ]' : '[ 연산 락 해제 및 스택 적재 LOAD_REST_STACK >> ]'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* bottom footer bar */}
                      <div className="text-center font-mono text-[13px] text-slate-600/60 pt-6 border-t border-[#1a1a1c] z-10 w-full select-none uppercase font-bold">
                        BWR_TERMINATION_EXCEPTION // REGULATORY_CORE_PROTOCOL
                      </div>
                    </div>
                  )}

                  {/* UPPER HALF: Left (Applicant), Middle (Dossier), Right (Decisions & Telemetry) */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 flex-1 min-h-0 overflow-hidden">
                    
                    {/* Left Column: Applicant biography card */}
                    <motion.div 
                      {...getTransitionProps(1)}
                      id="applicant-profile" 
                      className="md:col-span-3 bg-[#0d0d0e] border border-[#222222] border-pulse-mint p-4 flex flex-col justify-between min-h-0 overflow-y-auto"
                    >
                      <div className="w-full">
                        <h4 className="text-[18px] font-mono text-[#777] tracking-wider uppercase mb-3 text-center font-bold flex items-center justify-center gap-1.5">
                          {currentLang === 'zh' ? '[ 申请人影像 / ID_PHOTO ]' : currentLang === 'en' ? '[ APPLICANT BIOMETRIC IMAGE // ID_PHOTO ]' : '[ 신청인 초상화 / ID_PHOTO ]'} <span className="inline-block w-1.5 h-3.5 bg-brand-mint/60 terminal-tick-blink rounded-none shrink-0" />
                        </h4>
                        
                        {/* Terminal matrix avatar */}
                        <div className="flex justify-center mb-4">
                          <div className="w-18 h-18 bg-black border border-[#222222] flex items-center justify-center p-2 relative">
                            <div className="grid grid-cols-4 gap-1 w-10 h-10">
                              {Array.from({ length: 16 }).map((_, i) => {
                                const active = ((currentWish.id.charCodeAt(0) + i) * 17) % 3 === 0;
                                return (
                                  <div 
                                    key={i} 
                                    className={`transition-colors duration-250 ${
                                      active ? 'bg-brand-mint/95 shadow-[0_0_4px_#00FF9C]' : 'bg-[#151515]'
                                    }`} 
                                  />
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="text-center space-y-2 w-full min-h-[96px] flex flex-col justify-center">
                          {switchingDossier ? (
                            <div className="py-2.5 space-y-2 font-mono select-none">
                              <span className="text-brand-mint text-[14px] font-black animate-pulse block tracking-widest">[ 载入中 RECALIBRATING... ]</span>
                              <div className="w-16 h-1.5 bg-[#111] border border-[#222] mx-auto overflow-hidden relative">
                                <div className="h-full bg-brand-mint/45 w-1/3 progress-flow" />
                              </div>
                            </div>
                          ) : (
                            <>
                              <p className="text-xl font-bold tracking-tight text-white flex items-center justify-center gap-1.5 font-sans">
                                {wishNameLoc}
                              </p>
                              <p className="text-[15px] font-mono text-slate-400 flex items-center justify-center gap-1 uppercase font-semibold">
                                {currentLang === 'zh' ? `年龄: ${currentWish.age} 岁 | 安全级: LEVEL_AA` : currentLang === 'en' ? `Age: ${currentWish.age} yrs | Clearance Level: LEVEL_AA` : `연령: ${currentWish.age}세 | 보안등급: LEVEL_AA`}
                              </p>
                              <div className="mt-1.5 px-3 py-1 border border-[#222222] bg-black inline-block">
                                <span className="text-[15px] font-mono font-extrabold tracking-wider text-brand-mint uppercase">
                                  {wishCategoryLoc}
                                </span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Bio detail list */}
                      <div className="w-full border-t border-[#222222] pt-4 mt-4 space-y-2 text-[15px] font-mono text-slate-300">
                        <div className="flex justify-between">
                          <span className="text-slate-500 font-bold">{i18n[currentLang].parallelDomainLabel}</span>
                          <span className="text-slate-300 font-semibold">{i18n[currentLang].parallelDomainVal}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500 font-bold">{i18n[currentLang].lifeFormLabel}</span>
                          <span className="text-slate-300 font-semibold">{i18n[currentLang].lifeFormVal}</span>
                        </div>
                        <div className="flex justify-between flex-wrap gap-1">
                          <span className="text-slate-500 font-bold">{i18n[currentLang].timeTokenHashLabel}</span>
                          <span className="text-brand-purple font-bold truncate max-w-[130px]">{currentWish.dossierId}</span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Middle Column: Wish dossier file readout with precise fast typewriter */}
                    <motion.div 
                      {...getTransitionProps(2)}
                      id="dossier-content" 
                      className="md:col-span-6 bg-[#000000] border border-[#222222] border-pulse-mint p-4 flex flex-col justify-between min-h-0 overflow-hidden relative"
                    >
                      {/* Decorative Restricted Stamp overlay */}
                      <div className="absolute top-4 right-4 z-0 pointer-events-none select-none opacity-[0.05]">
                        <div className="w-16 h-16 border-2 border-brand-mint flex flex-col items-center justify-center rotate-12 uppercase text-[#888]">
                          <span className="text-[15px] font-mono tracking-widest font-bold">BWR</span>
                          <span className="text-[15px] font-mono tracking-widest font-extrabold text-[#00FF9C]">RESTRICTED</span>
                          <span className="text-[15px] font-mono">ACTIVE</span>
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col min-h-0">
                        {/* Dossier Code Title */}
                        <div className="flex justify-between items-center pb-2 border-b border-[#222222] font-mono text-[18px] text-[#777] select-none shrink-0 font-bold">
                          <span className="flex items-center gap-1 font-bold font-mono">
                            {i18n[currentLang].dossierLnkLabel} <strong className="text-slate-300">{currentWish.dossierId}</strong>
                            <span className="inline-block w-1.5 h-3.5 bg-brand-mint/60 terminal-tick-blink rounded-none" />
                          </span>
                          <span className="text-brand-mint text-[15px] flex items-center gap-1 font-extrabold font-mono">
                            INTERNAL_AUDIT_SEC
                          </span>
                        </div>

                        <div className="mt-4 shrink-0 font-mono">
                          <h3 className="text-[20px] md:text-[22px] font-bold text-white tracking-wide flex items-center gap-2">
                            <span className="w-1.5 h-4 bg-brand-mint inline-block shrink-0 animate-pulse" />
                            {switchingDossier ? (
                              <span className="text-brand-mint font-mono font-black animate-pulse tracking-widest">{currentLang === 'zh' ? '[ 破译中 DECRYPTING_RECORD... ]' : currentLang === 'en' ? '[ DECRYPTING RECORD... ]' : '[ 기밀 해제 중 DECRYPTING_RECORD... ]'}</span>
                            ) : (
                              <span>{i18n[currentLang].caseStatementHeading.replace('{title}', wishTitleLoc)}</span>
                            )}
                          </h3>
                        </div>

                        {/* Text box with isolated container overflow y auto for zero-page scrolling */}
                        <div className="mt-4 flex-1 flex flex-col min-h-0">
                          <h4 className="text-[18px] font-mono text-[#777] mb-2 underline decoration-brand-mint underline-offset-2 uppercase font-bold">
                            {i18n[currentLang].applicantWishHeading}
                          </h4>
                          <div className="flex-1 bg-[#060608] border border-[#1a1a1a] p-4 overflow-y-auto select-text shadow-inner font-bold">
                            <DossierTypewriter text={wishContentLoc} wishId={currentWish.id} bypass={bypassAnims} />
                          </div>
                        </div>

                        {currentWish.id === 'wish_final' && (
                          <div className="mt-3 p-3 bg-brand-red/15 border border-brand-red/30 font-mono text-[14px] text-[#ff4b4b] space-y-1.5 animate-pulse select-text">
                            <div className="font-extrabold flex items-center gap-1.5">
                              <AlertOctagon size={14} className="text-brand-red" />
                              {i18n[currentLang].finalIdentityBounds}
                            </div>
                            <div className="font-sans leading-relaxed text-[15px] font-bold text-[#ffa1a1]">
                              {i18n[currentLang].finalVerdictTriggerLabel}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Bottom guard state info */}
                      <div className="flex items-center gap-2 font-mono text-[15px] text-[#555] pt-2 mt-2 border-t border-[#111111] shrink-0 font-bold">
                        <span className="w-1.5 h-1.5 bg-brand-mint animate-pulse shrink-0" />
                        <span>{i18n[currentLang].systemStableFooter}</span>
                      </div>
                    </motion.div>

                    {/* Right Column: Decisions control triggers & Consequence delta telemetry */}
                    <motion.div 
                      {...getTransitionProps(3)}
                      id="controls-panel" 
                      className="md:col-span-3 bg-[#0d0d0e] border border-[#222222] border-pulse p-4 flex flex-col min-h-0 h-full overflow-y-auto"
                    >
                      
                      <div className="flex flex-col h-full gap-3 justify-between">
                        {/* Upper status tracker header (Always visible to track current stage telemetry) */}
                        <div className="pb-2.5 border-b border-[#222222] select-none shrink-0 font-bold space-y-2">
                          <div className="flex justify-between items-center">
                            <h3 className="text-[17px] font-mono font-bold tracking-wider text-[#bbb] flex items-center gap-1.5 uppercase pb-0.5 text-glitch-slow">
                              <Sliders size={14} className="text-brand-purple" />
                              {i18n[currentLang].controllerTitle}
                              <span className="inline-block w-1.5 h-3.5 bg-brand-purple/60 terminal-tick-blink rounded-none shrink-0" />
                            </h3>
                            <span className="text-[10px] bg-brand-purple/20 text-brand-purple px-1.5 py-0.5 border border-brand-purple/20 font-bold uppercase font-mono">
                              Eval Mode
                            </span>
                          </div>
                          
                          <div className="bg-[#151518] p-2.5 border border-[#27272a] rounded-none space-y-1 font-mono text-[13px]">
                            <div className="flex justify-between select-text">
                              <span className="text-[#888] font-bold">{i18n[currentLang].currentStage}</span>
                              <span className="text-brand-purple font-extrabold text-[12.5px]">
                                {currentIdx < 5 ? i18n[currentLang].basicAudit :
                                 currentIdx < 10 ? i18n[currentLang].intermediateAudit :
                                 i18n[currentLang].advancedAudit}
                              </span>
                            </div>
                            <div className="flex justify-between select-text">
                              <span className="text-[#888] font-bold font-mono">{i18n[currentLang].stageProgress}</span>
                              <span className="text-brand-mint font-extrabold">
                                {currentLang === 'zh' ? `${(currentIdx % 5) + 1} / 5 案卷` : currentLang === 'en' ? `Dossier ${(currentIdx % 5) + 1} / 5` : `${(currentIdx % 5) + 1} / 5 문서`}
                              </span>
                            </div>
                            <div className="flex justify-between select-text">
                              <span className="text-[#888] font-bold font-mono">{i18n[currentLang].totalProgress}</span>
                              <span className="text-white font-extrabold">
                                {currentLang === 'zh' ? `${currentIdx + 1} / 15 案卷` : currentLang === 'en' ? `Dossier ${currentIdx + 1} / 15` : `${currentIdx + 1} / 15 문서`}
                              </span>
                            </div>
                          </div>

                          {/* Live Hirement Telemetry */}
                          {(() => {
                            const evalData = calculateHiringStats(stats.happiness, stats.order, stats.risk);
                            return (
                              <div className="bg-black/40 border border-[#222222] p-2.5 rounded-none font-mono text-[13px] mt-1.5 space-y-1.5">
                                <div className="flex items-center justify-between text-[#666] font-bold text-[10px] uppercase select-none">
                                  <span>{i18n[currentLang].probationStats}</span>
                                  <span className="text-brand-mint animate-pulse font-bold">LIVE_SYNC</span>
                                </div>
                                
                                <div className="flex justify-between items-center py-0.5 select-none text-[13px] leading-none mb-1">
                                  <span className="text-[#888] font-bold font-mono">{i18n[currentLang].projectedHiring}</span>
                                  <strong className={`font-mono text-[15px] font-extrabold ${
                                    evalData.prob >= 75 ? 'text-brand-mint' :
                                    evalData.prob >= 50 ? 'text-brand-purple' : 'text-brand-red animate-pulse'
                                  }`}>
                                    {evalData.prob}%
                                  </strong>
                                </div>
                                
                                {/* Dynamic bar */}
                                <div className="w-full bg-[#111112] h-1.5 border border-[#222222] overflow-hidden">
                                  <div 
                                    className={`h-full transition-all duration-300 progress-flow ${
                                      evalData.prob >= 75 ? 'bg-brand-mint' :
                                      evalData.prob >= 50 ? 'bg-brand-purple' : 'bg-brand-red'
                                    }`}
                                    style={{ width: `${evalData.prob}%` }}
                                  />
                                </div>

                                <div className="flex justify-between items-center select-none text-[11px] pt-0.5">
                                  <span className="text-[#888] font-bold">{i18n[currentLang].gradeCalc}</span>
                                  <span className="text-white font-bold flex items-center gap-1">
                                    <span className={`w-1.5 h-1.5 rounded-none ${
                                      evalData.prob >= 75 ? 'bg-brand-mint animate-pulse' :
                                      evalData.prob >= 50 ? 'bg-brand-purple' : 'bg-brand-red'
                                    }`} />
                                    {evalData.rank} ({evalData.desc})
                                  </span>
                                </div>
                              </div>
                            );
                          })()}
                        </div>

                        {/* Interactive Main Controller Grid (Fully Mutually Exclusive State Machine) */}
                        <div className="flex-1 flex flex-col justify-start min-h-0 space-y-3">
                          <AnimatePresence mode="wait">
                            {currentFeedback ? (
                              /* STATE 3: COMMITTED (Player has selected, show specific results only) */
                              <motion.div
                                key="committed-view"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                transition={{ duration: 0.15 }}
                                className="flex-1 flex flex-col justify-start min-h-0 space-y-4"
                              >
                                <div 
                                  className="flex-1 bg-black border border-[#222222] rounded-none p-4 text-[14px] font-mono space-y-4 flex flex-col min-h-[220px] select-text overflow-hidden"
                                  id="dossier-feedback-commited"
                                >
                                  {/* Result Card Title Header */}
                                  <div className="flex justify-between items-center pb-2 border-b border-[#222222] select-none font-extrabold font-mono shrink-0">
                                    <span className="font-bold text-[14px] md:text-[15px] text-[#888] uppercase tracking-wider animate-pulse flex items-center gap-1">
                                      <span className="inline-block w-2 h-2 rounded-none bg-brand-mint shrink-0" />
                                      {i18n[currentLang].evalLogRegistered}
                                    </span>
                                    <span className={`text-[12.5px] font-extrabold px-2 py-0.5 rounded-none border ${
                                      currentFeedback.decision === 'approve' ? 'border-brand-mint text-brand-mint bg-brand-mint/5' :
                                      currentFeedback.decision === 'reject' ? 'border-brand-red text-brand-red bg-brand-red/5' :
                                      'border-brand-purple text-brand-purple bg-brand-purple/5'
                                    }`}>
                                      {currentFeedback.decision === 'approve' ? i18n[currentLang].approved :
                                       currentFeedback.decision === 'reject' ? i18n[currentLang].rejected : i18n[currentLang].modified}
                                    </span>
                                  </div>

                                  {/* Scrollable Result Output narrative box with robust spacing */}
                                  <div className="flex-1 min-h-[140px] overflow-y-auto bg-[#080809] border border-[#161618] p-4 rounded-none">
                                    <p className="text-slate-200 leading-relaxed text-[14px] md:text-[14.5px] font-sans font-bold whitespace-normal break-words">
                                      {currentFeedback.text}
                                    </p>
                                  </div>
                                </div>

                                {/* Flow continuation button INSIDE the COMMITTED flow - placed in document flow (not absolute) inside this flex column with at least 16px (space-y-4) spacing */}
                                <div className="pt-2 select-none shrink-0 font-bold">
                                  <button
                                    onClick={handleProceedNext}
                                    className="w-full py-3.5 bg-transparent border border-brand-mint text-brand-mint hover:bg-brand-mint hover:text-black hover:scale-[1.01] font-mono font-extrabold text-[16px] tracking-wide cursor-pointer transition-all duration-150 flex items-center justify-center gap-1.5 rounded-none uppercase outline-none"
                                  >
                                    {currentIdx === activeWishes.length - 1 ? (
                                      <>{i18n[currentLang].generateReport}</>
                                    ) : (
                                      <>{i18n[currentLang].nextDossier}</>
                                    )}
                                  </button>
                                </div>
                              </motion.div>
                            ) : (
                              /* STATE 1 (IDLE) / STATE 2 (PREVIEW) - Choice selection & hover qualitative info */
                              <motion.div
                                key="choose-view"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.1 }}
                                className="flex-1 flex flex-col justify-start min-h-0 space-y-3"
                              >
                                <p className="text-[12.5px] text-slate-500 text-center font-mono my-0.5 uppercase tracking-wider font-extrabold block shrink-0">
                                  {i18n[currentLang].cutCommand}
                                </p>

                                {/* Decision Options Container (min-h 82px per buttons, multi-line wrap supported) */}
                                <div className="flex flex-col gap-2.5 shrink-0">
                                  
                                  {/* APPROVE CHOICE */}
                                  <button
                                    onClick={() => handleDecision('approve')}
                                    onMouseEnter={() => setHoveredChoice('approve')}
                                    onMouseLeave={() => setHoveredChoice(null)}
                                    onFocus={() => setHoveredChoice('approve')}
                                    onBlur={() => setHoveredChoice(null)}
                                    className="w-full py-2 px-3.5 bg-transparent border border-brand-mint text-brand-mint hover:border-brand-mint hover:bg-brand-mint/5 hover:text-white transition-all rounded-none uppercase flex flex-col items-start gap-1 cursor-pointer outline-none text-left min-h-[82px] justify-center select-none whitespace-normal break-words"
                                  >
                                    <div className="flex justify-between items-center w-full select-none text-[15.5px] font-black tracking-wider leading-none">
                                      <span className="flex items-center gap-1.5 font-extrabold">
                                        <Check size={16} className="shrink-0" />
                                        {i18n[currentLang].approveLabel}
                                      </span>
                                      <span className="text-[12px] opacity-70 font-bold font-mono">APPROVE</span>
                                    </div>
                                    <span className="text-[12px] text-slate-400 font-medium font-sans leading-relaxed tracking-normal">
                                      {i18n[currentLang].approveText}
                                    </span>
                                  </button>

                                  {/* REJECT CHOICE */}
                                  <button
                                    onClick={() => handleDecision('reject')}
                                    onMouseEnter={() => setHoveredChoice('reject')}
                                    onMouseLeave={() => setHoveredChoice(null)}
                                    onFocus={() => setHoveredChoice('reject')}
                                    onBlur={() => setHoveredChoice(null)}
                                    className="w-full py-2 px-3.5 bg-transparent border border-brand-red text-brand-red hover:border-brand-red hover:bg-brand-red/5 hover:text-white transition-all rounded-none uppercase flex flex-col items-start gap-1 cursor-pointer outline-none text-left min-h-[82px] justify-center select-none whitespace-normal break-words"
                                  >
                                    <div className="flex justify-between items-center w-full select-none text-[15.5px] font-black tracking-wider leading-none">
                                      <span className="flex items-center gap-1.5 font-extrabold">
                                        <X size={16} className="shrink-0" />
                                        {i18n[currentLang].rejectLabel}
                                      </span>
                                      <span className="text-[12px] opacity-70 font-bold font-mono">REJECT</span>
                                    </div>
                                    <span className="text-[12px] text-slate-400 font-medium font-sans leading-relaxed tracking-normal">
                                      {i18n[currentLang].rejectText}
                                    </span>
                                  </button>

                                  {/* DEVIATION MODIFY CHOICE */}
                                  <button
                                    onClick={() => handleDecision('modify')}
                                    onMouseEnter={() => setHoveredChoice('modify')}
                                    onMouseLeave={() => setHoveredChoice(null)}
                                    onFocus={() => setHoveredChoice('modify')}
                                    onBlur={() => setHoveredChoice(null)}
                                    className="w-full py-2 px-3.5 bg-transparent border border-brand-purple text-brand-purple hover:border-brand-purple hover:bg-brand-purple/5 hover:text-white transition-all rounded-none uppercase flex flex-col items-start gap-1 cursor-pointer outline-none text-left min-h-[82px] justify-center select-none whitespace-normal break-words"
                                  >
                                    <div className="flex justify-between items-center w-full select-none text-[15.5px] font-black tracking-wider leading-none">
                                      <span className="flex items-center gap-1.5 font-extrabold pb-0.5">
                                        <RotateCcw size={14} className="shrink-0" />
                                        {i18n[currentLang].modifyLabel}
                                      </span>
                                      <span className="text-[12px] opacity-70 font-bold font-mono">MODIFY</span>
                                    </div>
                                    <span className="text-[12px] text-slate-400 font-medium font-sans leading-relaxed tracking-normal break-all line-clamp-1">
                                      {i18n[currentLang].modifyText}
                                    </span>
                                  </button>

                                </div>

                                {/* AUDIT_WARNING_PANEL (Completely separate block inside flow flow under buttons) */}
                                <div 
                                  id="AUDIT_WARNING_PANEL"
                                  className="border border-[#3e1d1d] bg-[#1a0c0c]/40 p-2.5 rounded-none text-left select-text min-h-[48px] flex items-start gap-2 whitespace-normal break-words shrink-0"
                                >
                                  <div className="shrink-0 text-brand-red mt-0.5 select-none">
                                    <AlertOctagon size={13} />
                                  </div>
                                  <div className="text-[12px] leading-relaxed font-sans font-bold text-slate-300">
                                    <span className="text-brand-red select-none mr-1 font-mono uppercase tracking-[0.05em]">{i18n[currentLang].auditWarnLabel}</span>
                                    {stats.risk >= 70 ? (
                                      i18n[currentLang].warningRisk
                                    ) : stats.happiness <= 30 ? (
                                      i18n[currentLang].warningHappiness
                                    ) : stats.order <= 30 ? (
                                      i18n[currentLang].warningOrder
                                    ) : currentIdx >= 10 ? (
                                      i18n[currentLang].warningHighTier
                                    ) : (
                                      i18n[currentLang].warningNone
                                    )}
                                  </div>
                                </div>

                                {/* Qualitative Decision Preview Panel (No numerical indicators to preserve original gameplay story discovery) */}
                                <div className="border border-[#222222] bg-[#0c0c0d] p-3 rounded-none text-left select-text flex-1 flex flex-col min-h-0 shrink-0">
                                  <div className="flex justify-between items-center pb-1.5 border-b border-[#222] text-[11px] font-mono tracking-wider font-extrabold text-[#777] uppercase select-none shrink-0">
                                    <span>{i18n[currentLang].decisionPreview}</span>
                                    <span className="text-brand-purple animate-pulse">
                                      {hoveredChoice ? i18n[currentLang].scanning : i18n[currentLang].idle}
                                    </span>
                                  </div>
                                  
                                  <div className="text-[12.5px] text-slate-400 my-1 font-sans select-text whitespace-normal break-words flex-1 overflow-y-auto">
                                    {(() => {
                                      if (hoveredChoice === 'approve') {
                                        return i18n[currentLang].previewApprove;
                                      }
                                      if (hoveredChoice === 'reject') {
                                        return i18n[currentLang].previewReject;
                                      }
                                      if (hoveredChoice === 'modify') {
                                        return i18n[currentLang].previewModify.replace('{modifyName}', currentWish.choices.modify.actionName);
                                      }
                                      return i18n[currentLang].previewDefault;
                                    })()}
                                  </div>
                                </div>

                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                      </div>

                    </motion.div>

                  </div>

                  {/* BOTTOM: Stat Bar meters */}
                  <motion.div {...getTransitionProps(4)} className="shrink-0">
                    <StatsBar 
                      happiness={stats.happiness}
                      order={stats.order}
                      risk={stats.risk}
                    />
                  </motion.div>

                </div>
              )}

              {/* GAME STAGE: ENDING / EVALUATION STATE */}
              {screen === 'ending' && (() => {
                const evaluation = calculateHiringStats(stats.happiness, stats.order, stats.risk);
                return (
                  <div className="flex flex-col lg:flex-row gap-4 h-full w-full min-h-0 overflow-hidden relative select-text pb-2">
                    <SealingScreen
                      isSealing={isSealing}
                      internName={internName}
                      happiness={stats.happiness}
                      order={stats.order}
                      risk={stats.risk}
                      endingTitle={evaluation.title}
                      onConfidentialComplete={() => {
                        setScreen('start');
                        setIsLoggedIn(false);
                        setInternName('');
                        setStats({ happiness: 50, order: 50, risk: 20 });
                        setAuditRecords([]);
                        setExpandedLedgerIdx(null);
                        setCurrentFeedback(null);
                        setConsecutiveApproveCount(0);
                        setConsecutiveRejectCount(0);
                        setTriggeredInterventions({
                          call: false,
                          core9: false,
                          blueScreen: false,
                        });
                        setActiveIntervention(null);
                        setAbnormalRecord({
                          callHandled: null,
                          coreSpoke: false,
                          archiveRead: null,
                        });
                        setCompletedIntros({
                          0: false,
                          5: false,
                          10: false
                        });
                        setShowEvaluationIndex(null);
                        setIsSealing(false);
                      }}
                    />
                    
                    {/* Left Side: Final Notification Stamp Card */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="lg:w-[60%] lg:max-w-[60%] lg:flex-[6] bg-[#0d0d0e] border border-[#222222] p-5 rounded-none flex flex-col justify-between relative overflow-y-auto min-h-0 h-full max-h-full scrollbar-thin text-slate-300"
                      style={{
                        boxShadow: stats.risk >= 70 || abnormalRecord.archiveRead === 'read'
                          ? '0 0 25px rgba(255, 75, 75, 0.08)'
                          : '0 0 25px rgba(191, 111, 215, 0.05)'
                      }}
                    >
                      {/* Top indicator bar matching ending tone */}
                      <div className={`absolute top-0 left-0 right-0 h-1 ${
                        evaluation.statusType === 'certified' ? 'bg-brand-mint' :
                        evaluation.statusType === 'probation' ? 'bg-brand-purple' :
                        evaluation.statusType === 'discharge' ? 'bg-slate-500' :
                        evaluation.statusType === 'freeze' ? 'bg-orange-500' : 'bg-brand-red'
                      }`} />
                      

                      <div className="space-y-4">
                        <div className="flex items-center justify-between pb-2 border-b border-[#222222] select-none">
                          <span className="text-[13px] font-mono text-[#555] tracking-widest flex items-center gap-1.5 uppercase font-bold">
                            <ShieldCheck size={13} className="text-brand-purple animate-pulse" />
                            {currentLang === 'zh' ? 'WISH_BUREAU_FINAL_JUDGEMENT // 最终清算判决书' : currentLang === 'en' ? 'WISH_BUREAU_FINAL_JUDGEMENT // FINAL AUDIT VERDICT' : 'WISH_BUREAU_FINAL_JUDGEMENT // 최종 청산 판결서'}
                          </span>
                          <span className="text-[12px] font-mono text-brand-mint px-2 py-0.5 bg-black rounded-none border border-[#222222] font-semibold uppercase tracking-wider">
                            SECURE_ARCHIVE_LOCKED
                          </span>
                        </div>

                        {/* Cohesive beautiful terminal folder display */}
                        <div className="bg-black border border-[#222223] p-5 space-y-4 relative">
                          <div className="absolute top-2 right-3 font-mono text-[11px] text-[#444] tracking-widest pointer-events-none uppercase font-bold">
                            RECORD: BWR-EVAL-{internName.toUpperCase()}-09
                          </div>

                          {/* Level rank and label */}
                          <div className="flex justify-between items-center pb-2.5 border-b border-[#1f1f1f]">
                            <div>
                              <span className="block text-[11px] font-mono text-slate-500 uppercase font-bold">
                                {currentLang === 'zh' ? '考评级别 & 最终判定' : currentLang === 'en' ? 'EVALUATION LEVEL & FINAL DECISION' : '평가 등급 & 최종 판정'}
                              </span>
                              <h3 className="text-[16px] md:text-lg font-bold text-white tracking-wide mt-0.5 uppercase">
                                {evaluation.title}
                              </h3>
                            </div>
                            <div className={`px-2.5 py-1 border text-sm font-mono font-bold uppercase shrink-0 ${evaluation.evalColor}`}>
                              {currentLang === 'en' ? `Rank ${evaluation.rank.split(' ')[0]}` : (currentLang === 'ko' ? `등급 ${evaluation.rank.split(' ')[0]}` : `${evaluation.rank.split(' ')[0]} 级`)}
                            </div>
                          </div>

                          {/* EXACT outcome narrative specified by user */}
                          <div className="font-sans text-[15px] leading-relaxed text-[#c6c6cc] space-y-4 pt-1 font-medium select-text">
                            {evaluation.content.split('\n\n').map((para, i) => (
                              <p key={i} className="whitespace-pre-wrap leading-relaxed text-[#c6c6cc]">
                                {para}
                              </p>
                            ))}
                          </div>
                        </div>

                        {/* Numeric stats block */}
                        <div className="grid grid-cols-3 gap-2.5 text-center select-none pt-1">
                          <div className="border border-[#222222] bg-black p-1.5 rounded-none">
                            <span className="block text-[15px] font-mono text-[#555] uppercase tracking-widest font-bold">
                              {currentLang === 'zh' ? '最终幸福' : currentLang === 'en' ? 'FINAL HAPPINESS' : '최종 행복'}
                            </span>
                            <strong className="text-[17px] font-mono font-bold text-brand-mint">{stats.happiness}%</strong>
                          </div>
                          <div className="border border-[#222222] bg-black p-1.5 rounded-none">
                            <span className="block text-[15px] font-mono text-[#555] uppercase tracking-widest font-bold">
                              {currentLang === 'zh' ? '最终秩序' : currentLang === 'en' ? 'FINAL ORDER' : '최종 질서'}
                            </span>
                            <strong className="text-[17px] font-mono font-bold text-brand-purple">{stats.order}%</strong>
                          </div>
                          <div className="border border-[#222222] bg-black p-1.5 rounded-none">
                            <span className="block text-[15px] font-mono text-[#555] uppercase tracking-widest font-bold">
                              {currentLang === 'zh' ? '最终风险' : currentLang === 'en' ? 'FINAL RISK' : '최종 위험'}
                            </span>
                            <strong className="text-[17px] font-mono font-bold text-brand-red">{stats.risk}%</strong>
                          </div>
                        </div>

                    </div>

                    <div className="mt-6 pt-3 border-t border-[#222222] flex justify-between items-center flex-col sm:flex-row gap-4">
                      <div className="text-[15px] font-mono text-[#555] leading-normal w-full">
                        {currentLang === 'zh' ? '操作最终授权审核官: ' : currentLang === 'en' ? 'Authorized Operating Auditor: ' : '소속 최종 공인 심사관: '} <strong className="text-[#888]">{internName}</strong> <br />
                        {currentLang === 'zh' ? '量子纠缠数字指纹签名: ' : currentLang === 'en' ? 'Quantum Entangled Signature: ' : '양자 얽힘 디지털 서명: '} BWR-SEC-{internName}.-RAW_EVAL_LOCK
                      </div>
                      <button
                        onClick={() => {
                          playKeySound('alarm');
                          setIsSealing(true);
                        }}
                        className="w-full sm:w-auto bg-brand-red text-white hover:bg-white hover:text-black hover:scale-105 transition-all text-[15px] font-black tracking-widest cursor-pointer py-3.5 px-6 rounded-none font-sans flex items-center justify-center gap-2"
                      >
                        <ShieldCheck size={18} />
                        {i18n[currentLang].sealRecords}
                      </button>
                    </div>
                  </motion.div>

                  {/* Right Side: Ledger scroll listing audited cases */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35, delay: 0.15, ease: 'easeOut' }}
                    className="lg:w-[40%] lg:max-w-[40%] lg:flex-[4] bg-[#0d0d0e] border border-[#222222] p-4 rounded-none glow-mint flex flex-col justify-between overflow-hidden h-full max-h-full min-h-0 text-slate-300"
                  >
                    <div className="overflow-hidden flex-1 flex flex-col min-h-0">
                      
                      <div className="flex justify-between items-center pb-2 border-b border-[#222222] shrink-0 select-none">
                        <h3 className="text-[15px] font-mono font-bold tracking-widest text-brand-mint uppercase flex items-center gap-1.5 font-black">
                          <History size={12} className="text-brand-mint animate-pulse" />
                          {currentLang === 'zh' ? '[ 审核流审计账目明细 / AUD_LEDGER ]' : currentLang === 'en' ? '[ DECISION AUDIT LEDGER / AUD_LEDGER ]' : '[ 의사결정 감사 원장 / AUD_LEDGER ]'}
                        </h3>
                        <span className="text-[11px] text-slate-500 font-mono font-bold">CLICK_CARD_TO_EXPAND</span>
                      </div>
                      
                      {/* Independent vertical scrolling container */}
                      <div className="overflow-y-auto pr-1 mt-3 space-y-3 flex-1 min-h-0 max-h-full scrollbar-thin">
                        {auditRecords.map((rec, index) => {
                          const isExpanded = expandedLedgerIdx === index;
                          const recWishTitleLoc = currentLang === 'en' ? (rec.wishTitleEn || rec.wishTitle) : currentLang === 'ko' ? (rec.wishTitleKo || rec.wishTitle) : rec.wishTitle;
                          const recFeedbackLoc = currentLang === 'en' ? (rec.feedbackEn || rec.feedback) : rec.feedback;
                          return (
                            <div 
                              key={rec.wishId} 
                              onClick={() => { playKeySound('click'); setExpandedLedgerIdx(isExpanded ? null : index); }}
                              className={`bg-black border ${
                                isExpanded ? 'border-brand-mint ring-1 ring-brand-mint/20' : 'border-[#222222] hover:border-[#444]'
                              } p-3 rounded-none space-y-2 select-none cursor-pointer transition-all`}
                            >
                              {/* Header lines */}
                              <div className="flex justify-between text-[#888] border-b border-[#111] pb-1.5 text-[14px] font-bold">
                                <span className="text-white">
                                  {currentLang === 'zh' ? `案号.${index + 1} 《${recWishTitleLoc}》` : currentLang === 'en' ? `Dossier.${index + 1} "${recWishTitleLoc}"` : `문건.${index + 1} "${recWishTitleLoc}"`}
                                </span>
                                <span className={`font-bold uppercase px-1.5 py-0.5 border text-xs ${
                                  rec.decision === 'approve' ? 'border-brand-mint/30 text-brand-mint bg-brand-mint/5' :
                                  rec.decision === 'reject' ? 'border-brand-red/30 text-[#ff4b4b] bg-brand-red/5' : 
                                  'border-brand-purple/30 text-[#bf6fff] bg-brand-purple/5'
                                }`}>
                                  {rec.decision === 'approve' ? (currentLang === 'en' ? 'APPROVE' : currentLang === 'ko' ? '승인 APPROVE' : '批准 APPROVE') : rec.decision === 'reject' ? (currentLang === 'en' ? 'REJECT' : currentLang === 'ko' ? '기각 REJECT' : '驳回 REJECT') : (currentLang === 'en' ? 'MODIFY' : currentLang === 'ko' ? '절충 MODIFY' : '折中 MODIFY')}
                                </span>
                              </div>

                              <p className="text-slate-400 font-sans text-[14px] leading-normal line-clamp-2 select-text">
                                {recFeedbackLoc}
                              </p>

                              {/* Stat Deltas Indicators */}
                              {(() => {
                                const hapDiff = rec.statsAfter.happiness - rec.statsBefore.happiness;
                                const ordDiff = rec.statsAfter.order - rec.statsBefore.order;
                                const rskDiff = rec.statsAfter.risk - rec.statsBefore.risk;
                                return (
                                  <div className="flex justify-between items-center text-[12px] text-slate-500 font-mono pt-1 pb-0.5 select-none bg-black/40 px-1.5 py-1 border border-[#111]">
                                    <span className="flex items-center gap-1">
                                      {currentLang === 'zh' ? '幸福: ' : currentLang === 'en' ? 'Hap: ' : '행복: '}
                                      <strong className={hapDiff > 0 ? 'text-brand-mint' : hapDiff < 0 ? 'text-brand-red' : 'text-slate-400'}>
                                        {hapDiff > 0 ? `+${hapDiff}` : hapDiff}%
                                      </strong>
                                    </span>
                                    <span className="flex items-center gap-1">
                                      {currentLang === 'zh' ? '秩序: ' : currentLang === 'en' ? 'Ord: ' : '질서: '}
                                      <strong className={ordDiff > 0 ? 'text-brand-purple brightness-125' : ordDiff < 0 ? 'text-brand-red' : 'text-slate-400'}>
                                        {ordDiff > 0 ? `+${ordDiff}` : ordDiff}%
                                      </strong>
                                    </span>
                                    <span className="flex items-center gap-1">
                                      {currentLang === 'zh' ? '风险: ' : currentLang === 'en' ? 'Risk: ' : '위험: '}
                                      <strong className={rskDiff > 0 ? 'text-brand-red' : rskDiff < 0 ? 'text-brand-mint' : 'text-slate-400'}>
                                        {rskDiff > 0 ? `+${rskDiff}` : rskDiff}%
                                      </strong>
                                    </span>
                                  </div>
                                );
                              })()}

                              {/* Click actions help line or expanded Critique block */}
                              {!isExpanded ? (
                                <div className="text-[11px] text-slate-600 font-mono text-right font-bold w-full uppercase select-none">
                                  {currentLang === 'zh' ? '[ 点击查看因果覆按评议 DETAILS ▼ ]' : currentLang === 'en' ? '[ CLICK TO VIEW DEEP REVIEW DETAILS ▼ ]' : '[ 세부 분석 보고서 보기 DETAILS ▼ ]'}
                                </div>
                              ) : (
                                <div className="p-2.5 bg-neutral-950 border-l border-brand-mint mt-2.5 font-mono text-[13px] text-slate-300 space-y-2 leading-relaxed animate-fadeIn select-text">
                                  <div className="text-[11px] text-brand-purple font-bold border-b border-[#111] pb-1 uppercase select-none">
                                    {currentLang === 'zh' ? 'BWR_INTELLIGENCE: POST-AUDIT DEEP REVIEW // 考评性终审评议' : currentLang === 'en' ? 'BWR_INTELLIGENCE: POST-AUDIT DEEP REVIEW' : 'BWR_INTELLIGENCE: POST-AUDIT DEEP REVIEW // 사후 심층 보고서'}
                                  </div>
                                  <p className="font-sans text-xs leading-relaxed text-[#c4c4cc]">
                                    {currentLang === 'zh' ? (
                                      <>
                                        本次在《{recWishTitleLoc}》的对冲法度下，评判官「{internName}」采取了<strong className="text-white py-0.5 px-1">{rec.decision === 'approve' ? '积极采信' : rec.decision === 'reject' ? '强硬驳回' : '折中修定'}</strong>的宿命决策。
                                        {rec.decision === 'approve' && ' 该案由于全盘批准，满足了当事人的主欲望能动，虽然能大幅缓解底层世尘的精神幻灭，但缺乏对潜在因果漏洞的防范，容易把时空秩序推向割据瓦解，诱发风险外泄。'}
                                        {rec.decision === 'reject' && ' 该案拒绝任何妥协。虽然最快速度维持了局律红线的安全与契约的稳固，但强硬剥夺其自由表达容易引发大规模的集体忧郁，属于生冷无情、效率有限的古典管理手段。'}
                                        {rec.decision === 'modify' && ' 该案采用了典型的高维博弈法。既对底层发出的原罪欲求进行了安全引导，又极为艺术性地阉割、削弱了其中的危险越位概念。对判官的大局意识与平衡微操要求极高。'}
                                      </>
                                    ) : currentLang === 'en' ? (
                                      <>
                                        Under the balancing framework of "{recWishTitleLoc}", Auditor "{internName}" enacted a pivotal decision of <strong className="text-white py-0.5 px-1">{rec.decision === 'approve' ? 'Positive Approval' : rec.decision === 'reject' ? 'Hard Rejection' : 'Moderate Revision'}</strong>.
                                        {rec.decision === 'approve' && ' Fully approving this request satisfies the subject\'s primary will. Although this heavily relieves suffering and disillusionment, the lack of safeguards for causal loopholes can easily weaken systemic order and leak high-dimensional risk.'}
                                        {rec.decision === 'reject' && ' This decision rejects compromise. While keeping safety boundaries intact and maintaining order with high efficiency, depriving subjects of agency triggers existential depression and represents a colder, historical bureaucratic approach.'}
                                        {rec.decision === 'modify' && ' This strategy utilizes classical chess-like balance. It safely guides the subject\'s desires while artistically diluting and containing any dangerous parameters. This showcases highly polished macro-structural awareness.'}
                                      </>
                                    ) : (
                                      <>
                                        이번 "{recWishTitleLoc}"의 균형 조치 하에서, 심사관 "{internName}"께서는 <strong className="text-white py-0.5 px-1">{rec.decision === 'approve' ? '적극적 승인' : rec.decision === 'reject' ? '강경 기각' : '완화적 정제'}</strong>의 운명적 조율을 채택하였습니다.
                                        {rec.decision === 'approve' && ' 이 안건을 승인함으로써 당사자의 주체적인 의지를 실현시켰습니다. 비록 일시적인 영혼의 좌절은 해소할 수 있으나, 잠재적 불안정 요소를 방지하지 못해 시공간 질서가 와해되고 위험성이 외부에 폭증할 우려가 있습니다.'}
                                        {rec.decision === 'reject' && ' 안건에 대해 일말의 타협도 허용하지 않았습니다. 최단 시간 내에 보안 한계를 지키며 안전을 수복했으나, 자유를 억압받은 이들에게 실존주의적 우울감을 발생시키므로 극단적인 관리 방식에 속합니다.'}
                                        {rec.decision === 'modify' && ' 이 조치는 입체적인 조율법입니다. 원죄적 본능에 안전한 경로를 열어주는 동시에 영리하게 위험 요소를 제거 및 정제하였습니다. 심사관의 대승적인 안목과 조율적 완화 역량을 충실히 증명합니다.'}
                                      </>
                                    )}
                                  </p>
                                  <div className="flex justify-between items-center text-[10px] text-[#444] pt-1 select-none">
                                    <span>{currentLang === 'zh' ? '量子标识: ' : currentLang === 'en' ? 'Quantum ID: ' : '식별 기호: '} BWR-REV-{rec.wishId.toUpperCase()}</span>
                                    <span>{currentLang === 'zh' ? '状态: 存档审定' : currentLang === 'en' ? 'Status: Archived & Confirmed' : '상태: 아카이브 확인 보관됨'}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}

                        {/* Abnormal Intervention Protocols Execution ledger */}
                        {(abnormalRecord.callHandled || abnormalRecord.coreSpoke || abnormalRecord.archiveRead) && (
                          <div className="mt-4 border-2 border-dashed border-brand-red/35 bg-brand-red/5 p-4 space-y-3 font-mono text-[13px] text-brand-red/90 animate-pulse">
                            <div className="flex items-center gap-1.5 pb-1 border-b border-brand-red/25 select-none font-bold text-[14px]">
                              <AlertOctagon size={14} className="text-brand-red animate-ping" />
                              WWR_ABNORMAL_RECORDS: {currentLang === 'zh' ? '[ 异常干预执行账目明细 ]' : currentLang === 'en' ? '[ ABNORMAL INTERVENTION LOGS_ ]' : '[ 비정상적 개입 실행 상세 내역 ]'}
                            </div>
                            <ul className="space-y-1.5 leading-relaxed font-bold">
                              {abnormalRecord.callHandled && (
                                <li className="flex items-start gap-1">
                                  <span className="text-brand-red select-none">▶</span>
                                  <span>
                                    {currentLang === 'zh' ? (
                                      <>
                                        [第2案前通讯接入]: 审核判官「{internName || '实习审核员'}」面对【管理局监察科】的因果警告接入，
                                        <strong>{abnormalRecord.callHandled === 'accept' ? ' 接受了来电接听 ' : ' 强硬挂断并拒绝了来电 '}</strong>。
                                        {abnormalRecord.callHandled === 'accept' ? '（被判定为接受宏观规约训诫）' : '（被测算存在高度自主意志脱轨行为）'}
                                      </>
                                    ) : currentLang === 'en' ? (
                                      <>
                                        [Pre-Case 2 Intercept]: Under warning by [Bureau Supervision Sec], Auditor "{internName || 'Auditor'}" 
                                        <strong>{abnormalRecord.callHandled === 'accept' ? ' ACCEPTED and answered there call ' : ' REJECTED and forcefully hung up '}</strong>.
                                        {abnormalRecord.callHandled === 'accept' ? '(Flagged: Subject compliant with macro-regulation)' : '(Flagged: Active sovereign intellectual deviation)'}
                                      </>
                                    ) : (
                                      <>
                                        [제2건 전 교신 개입]: [국 감찰과]의 경고 수신 당시 심사관 "${internName || '실습 조율사'}"께서는 
                                        <strong>{abnormalRecord.callHandled === 'accept' ? ' 교신을 승인하고 수신했습니다 ' : ' 호출을 강제로 거절하고 끊었습니다 '}</strong>.
                                        {abnormalRecord.callHandled === 'accept' ? '(측정: 매크로 규범 훈계 수용 상태)' : '(측정: 고도의 독자적 실존 의지 이탈 행위)'}
                                      </>
                                    )}
                                  </span>
                                </li>
                              )}
                              {abnormalRecord.coreSpoke && (
                                <li className="flex items-start gap-1">
                                  <span className="text-brand-red select-none">▶</span>
                                  <span>
                                    {currentLang === 'zh' ? (
                                      <>
                                        [第4案前系统溢流]: 底层意志脑【Core-9 AI】侵入物理链路提出对立追问，系统已捕捉并持久化安全审查特征域。
                                      </>
                                    ) : currentLang === 'en' ? (
                                      <>
                                        [Pre-Case 4 Overflow]: Sentinel mind [Core-9 AI] breached physical channels to prompt sovereign dissent. System has isolated and stored security query footprint.
                                      </>
                                    ) : (
                                      <>
                                        [제4건 전 시스템 오류]: 하부 지능체 [Core-9 AI]가 인터페이스를 해킹하여 저항적인 추궁을 개시, 시스템이 침입 진동 지문을 안전 영역에 복제 및 기록했습니다.
                                      </>
                                    )}
                                  </span>
                                </li>
                              )}
                              {abnormalRecord.archiveRead && (
                                <li className="flex items-start gap-1">
                                  <span className="text-brand-red select-none">▶</span>
                                  <span>
                                    {currentLang === 'zh' ? (
                                      <>
                                        [第6案前底层核冲突]: 系统侦测到未经授权的二级代码由于风险值或审查层偏置触发 KERNEL_CONFLICT EXCEPTION。判官选择：
                                        <strong>{abnormalRecord.archiveRead === 'read' ? ' 继续破解并读取深层封存记录 ' : ' 强制重载并强行跳过破解行为 '}</strong>。
                                        {abnormalRecord.archiveRead === 'read' ? '（高危机密外泄：已知悉愿望管理局本源考评本质）' : '（重校安全：维持格式化顺从，拒绝违规洞悉）'}
                                      </>
                                    ) : currentLang === 'en' ? (
                                      <>
                                        [Pre-Case 6 Core Conflict]: System caught unauthorized sub-level execution triggering KERNEL_CONFLICT EXCEPTION. Auditor chose to: 
                                        <strong>{abnormalRecord.archiveRead === 'read' ? ' CRACK and read deep archive files ' : ' FORCE REBOOT and skip unauthorized payload '}</strong>.
                                        {abnormalRecord.archiveRead === 'read' ? '(High Leakage Alert: Compromised core administrative blueprint)' : '(Calibrated Security: Preserved compliant loop, refused unauthorized insight)'}
                                      </>
                                    ) : (
                                      <>
                                        [제6건 전 커널 충돌]: 시스템 보조 연산 중인가 허가되지 않은 수준에서 KERNEL_CONFLICT EXCEPTION이 감지되었습니다. 심사관 선택: 
                                        <strong>{abnormalRecord.archiveRead === 'read' ? ' 해킹을 유지하고 극비 보관 내용을 무단 노출함 ' : ' 강제 초기화 후 인가되지 않은 분석을 우회함 '}</strong>.
                                        {abnormalRecord.archiveRead === 'read' ? '(극비 보안 유출 경보: 관리국 존재의 실존적 본질 인지)' : '(수치 보정 통과: 안전 지대 복귀, 변칙적 관조 거부)'}
                                      </>
                                    )}
                                  </span>
                                </li>
                              )}
                            </ul>
                          </div>
                        )}
                      </div>

                    </div>

                    <div className="mt-4 pt-3 border-t border-[#222222] select-none shrink-0">
                      <div className="p-2.5 bg-black border border-[#222222] rounded-none text-[12px] font-mono text-[#666] leading-relaxed">
                        {currentLang === 'zh' ? '* 说明: 双击或交互点击任何卷宗卡，即可召回中央数据库对于该对立平衡选项的终极逻辑反思剖析报告。' : currentLang === 'en' ? '* Notice: Double-click or select any dossier card to retrieve the central database post-audit analysis report for that balanced decision.' : '* 안내: 아무 문서 카드나 더블 클릭 혹은 선택하면, 중앙 데이터베이스에서 축적한 이항 대립 선택지에 대한 포스트 심층 결산 성찰 보고서가 출력됩니다.'}
                      </div>
                    </div>
                  </motion.div>

                </div>
              );
            })()}

            </motion.div>
          )}

          {/* TAB 2: ARCHIVE Q&A TERMINAL (Runs completely independently inside its own view) */}
          {activeTab === 'faq' && (
            <motion.div
              key="faq-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="h-full w-full flex flex-col min-h-0"
            >
              <FaqConsole internName={internName} />
            </motion.div>
          )}

          {/* TAB 3: AUDIT LEDGER AND PREVIOUS ENDINGS RECORD (Full analytical spreadsheet dashboard) */}
          {activeTab === 'ledger' && (
            <motion.div
              key="ledger-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="h-full w-full flex flex-col min-h-0 p-1 overflow-y-auto"
            >
              
              {/* If no entries have been logged yet */}
              {auditRecords.length === 0 ? (
                <div id="log-empty-state" className="h-full w-full min-h-[360px] flex flex-col items-center justify-center border border-[#222222] bg-[#0d0d0e] p-6 text-center select-none">
                  <div className="p-4 bg-black border border-[#222] rounded-none mb-3">
                    <History size={36} className="text-brand-purple animate-pulse" />
                  </div>
                  <h3 className="text-[15px] font-mono font-bold tracking-widest text-[#fff] uppercase">
                    {currentLang === 'zh' ? '【主控警告：因果流账目为空】' : currentLang === 'en' ? '【SYSTEM WARNING: AUDIT LEDGER EMPTY】' : '【주제어 고지: 감사 내역 공백】'}
                  </h3>
                  <p className="text-[15px] text-slate-500 font-mono max-w-md mt-2 leading-relaxed">
                    {currentLang === 'zh' ? (
                      <>
                        档案数据库目前处于空白态。请先前往 <strong className="text-brand-mint text-[15px]">「 愿望审核终端 」</strong> 录入初审操作。登记评判官姓名并推进案卷决策，系统即会在这里实时汇总每一件案历因果对账清单。
                      </>
                    ) : currentLang === 'en' ? (
                      <>
                        The archival database is currently empty. Please proceed to the <strong className="text-brand-mint text-[15px]">"Wish Audit Terminal"</strong> to initiate your audit. Register your auditor credentials and submit decisions to view real-time causal balance spreadsheets here.
                      </>
                    ) : (
                      <>
                        아카이브 데이터베이스가 비어있습니다. 먼저 <strong className="text-brand-mint text-[15px]">"소원 심사 터미널"</strong>에서 최초 결정을 진행해 주십시오. 심사관 성명을 등록하고 의사결정을 추진하면 실시간 집계 목록이 생성됩니다.
                      </>
                    )}
                  </p>
                  <button 
                    onClick={() => { playKeySound('click'); setActiveTab('audit'); }}
                    className="mt-6 px-6 py-2.5 bg-transparent border border-brand-mint text-brand-mint text-[15px] font-mono font-bold hover:bg-brand-mint hover:text-black transition-all rounded-none tracking-widest cursor-pointer"
                  >
                    {currentLang === 'zh' ? '前往愿望审核 terminal/' : currentLang === 'en' ? 'Navigate to Audit Terminal/' : '심사 터미널로 이동/'}
                  </button>
                </div>
              ) : (
                <div className="space-y-4 font-mono select-text pb-4">
                  
                  {/* Ledger header meta card */}
                  <motion.div 
                    {...getTransitionProps(1)}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3.5 bg-[#0d0d0e] border border-[#222] p-4 rounded-none"
                  >
                    <div className="md:col-span-8 space-y-1">
                      <div className="text-[15px] text-brand-purple tracking-widest font-bold uppercase flex items-center gap-1 font-mono">
                        <Fingerprint size={12} /> BWR_LIVE_DATABASE_INTEGRITY
                      </div>
                      <h3 className="text-[15px] font-bold text-white font-sans mt-1">
                        {currentLang === 'zh' ? `主审查官「 ${internName || '暂未署名'} 」因果平衡资产总账` : currentLang === 'en' ? `Lead Auditor "${internName || 'Unregistered'}" - Balanced Causal Ledger` : `수석 심사관 "${internName || '미등록'}" - 인과 조양 장부`}
                      </h3>
                      <p className="text-[15px] text-[#555] leading-normal font-mono font-bold">
                        {currentLang === 'zh' ? (
                          <>
                            本页面动态监控当前审阅中产出的因果波动。在结课展览模式下，所有决策痕迹以原子级保全，帮助现场评估考官审核该位代评判官的设计见地 and 折中才干。
                          </>
                        ) : currentLang === 'en' ? (
                          <>
                            This dashboard monitors real-time causal deviations. In exhibition mode, all audit decisions are preserved with atomic integrity to assist evaluators in assessing the delegated auditor's systematic foresight and master-balancing.
                          </>
                        ) : (
                          <>
                            본 장부는 일련의 심사 과정에서 발생한 실시간 인과 파동을 모니터링합니다. 모든 의사결정 이력은 원자 조각 단위로 보존되어 참관 감독관이 배정된 심사관의 대승적인 인과 지견 및 절충 설계 역량을 평가할 수 있게 돕습니다.
                          </>
                        )}
                      </p>
                    </div>
                    
                    <div className="md:col-span-4 bg-black border border-[#222] p-3 text-center flex flex-col justify-center space-y-1 select-none font-mono">
                      <span className="text-[15px] text-[#444] font-bold uppercase tracking-wider">
                        {currentLang === 'zh' ? '实时量子红线指标' : currentLang === 'en' ? 'REAL-TIME METRIC BOUNDS' : '실시간 양자 한계 지표'}
                      </span>
                      <div className="flex justify-around items-center text-[15px]">
                        <div>
                          <span className="block text-[#444] text-[15px]">{currentLang === 'zh' ? '幸福' : currentLang === 'en' ? 'HAP' : '행복'}</span>
                           <span className="text-brand-mint font-bold text-[16px]">{stats.happiness}%</span>
                         </div>
                         <div className="h-6 w-px bg-[#222]" />
                         <div>
                          <span className="block text-[#444] text-[15px]">{currentLang === 'zh' ? '秩序' : currentLang === 'en' ? 'ORD' : '질서'}</span>
                           <span className="text-brand-purple font-bold text-[16px]">{stats.order}%</span>
                         </div>
                         <div className="h-6 w-px bg-[#222]" />
                         <div>
                          <span className="block text-[#444] text-[15px]">{currentLang === 'zh' ? '风险' : currentLang === 'en' ? 'RSK' : '위험'}</span>
                           <span className={`font-bold text-[16px] ${stats.risk >= 70 ? 'text-brand-red animate-pulse' : 'text-brand-red'}`}>{stats.risk}%</span>
                         </div>
                       </div>
                     </div>
                  </motion.div>

                  {/* If user reached ending, show it on the top of the records */}
                  {screen === 'ending' && (
                    <motion.div 
                      {...getTransitionProps(2)}
                      className="bg-[#120f18] border border-brand-purple/40 p-4 rounded-none flex flex-col md:flex-row gap-4 items-center justify-between glow-purple"
                    >
                      <div className="space-y-1">
                        <span className="text-[15px] bg-brand-purple text-[#fff] px-2 py-0.5 rounded-none font-bold select-none uppercase font-mono tracking-wider font-semibold">
                          {currentLang === 'zh' ? '已达成结局 (ACHIEVED_ENDING)' : currentLang === 'en' ? 'ACHIEVED OUTCOME (ACHIEVED_ENDING)' : '도달한 최종 결말 (ACHIEVED_ENDING)'}
                        </span>
                        <h4 className="text-base font-bold text-white font-sans mt-1">
                          《 {currentLang === 'en' ? (finalEnding.titleEn || finalEnding.title) : currentLang === 'ko' ? (finalEnding.titleKo || finalEnding.title) : finalEnding.title} 》
                        </h4>
                        <p className="text-[15px] text-slate-400 max-w-2xl font-mono leading-normal">
                          {currentLang === 'zh' ? (
                            <>最终数值落点: {finalEnding.conditionDescription}. 终极命运测定已向高层通报归档。</>
                          ) : currentLang === 'en' ? (
                            <>Final metric threshold: {finalEnding.conditionDescriptionEn || finalEnding.conditionDescription}. Ultimate destination status archived & dispatched.</>
                          ) : (
                            <>최종 수치 평형지점: {finalEnding.conditionDescriptionKo || finalEnding.conditionDescription}. 궁극적 연쇄 운명이 본부 상부에 정식 등록되었습니다.</>
                          )}
                        </p>
                      </div>

                      <button 
                        onClick={handleRestart}
                        className="py-2 px-4 shrink-0 bg-transparent border border-brand-purple text-brand-purple hover:bg-brand-purple hover:text-black transition-all cursor-pointer text-[15px] font-mono font-bold tracking-widest uppercase"
                      >
                        {currentLang === 'zh' ? 'RESTART_波格重构' : currentLang === 'en' ? 'RESTART_WAVELENGTH_RECON' : 'RESTART_시공간 재결합'}
                      </button>
                    </motion.div>
                  )}

                  {/* The actual log items layout */}
                  <motion.div 
                    {...getTransitionProps(3)}
                    className="space-y-2"
                  >
                    <h4 className="text-[15px] font-mono text-[#555] uppercase tracking-widest pb-1 border-b border-[#222222] flex items-center gap-1.5 select-none font-bold">
                      <BookOpen size={12} className="text-brand-mint" />
                      {currentLang === 'zh' ? '[ 审案流因果账本登记清单 / DECISIONS_SHEET ]' : currentLang === 'en' ? '[ ARCHIVE DECISION INDEX / DECISIONS_SHEET ]' : '[ 심사 조율 인과 장부 일지 / DECISIONS_SHEET ]'}
                    </h4>

                    <div className="grid grid-cols-1 gap-2.5">
                      {auditRecords.map((rec, idx) => {
                        const recWishTitleLoc = currentLang === 'en' ? (rec.wishTitleEn || rec.wishTitle) : currentLang === 'ko' ? (rec.wishTitleKo || rec.wishTitle) : rec.wishTitle;
                        const recFeedbackLoc = currentLang === 'en' ? (rec.feedbackEn || rec.feedback) : rec.feedback;
                        return (
                          <div key={rec.wishId + '-' + idx} className="bg-black border border-[#222] p-4 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center">
                            <div className="space-y-2 flex-1">
                              <div className="flex gap-2 items-center flex-wrap">
                                <span className="text-[15px] text-[#444] font-bold">#NO.{idx + 1}</span>
                                <span className="text-[15px] text-white font-mono font-bold">
                                  {currentLang === 'zh' ? `案件：《${recWishTitleLoc}》` : currentLang === 'en' ? `Case: "${recWishTitleLoc}"` : `안건: "${recWishTitleLoc}"`}
                                </span>
                                <span className={`text-[15px] font-bold px-2 py-0.5 rounded-none border leading-none ${
                                  rec.decision === 'approve' ? 'border-brand-mint text-brand-mint' :
                                  rec.decision === 'reject' ? 'border-brand-red text-brand-red' :
                                  'border-brand-purple text-brand-purple'
                                }`}>
                                  {rec.decision === 'approve' ? (currentLang === 'en' ? 'APPROVE' : currentLang === 'ko' ? '승인' : '批准') : rec.decision === 'reject' ? (currentLang === 'en' ? 'REJECT' : currentLang === 'ko' ? '기각' : '驳回') : (currentLang === 'en' ? 'REVISE' : currentLang === 'ko' ? '절충' : '修定')}
                                </span>
                              </div>
                              <p className="text-slate-400 text-[15px] leading-relaxed font-sans">{recFeedbackLoc}</p>
                            </div>

                            <div className="shrink-0 flex items-center gap-4 bg-[#09090a] border border-[#1b1b1c] p-2 text-[15px] text-slate-500 w-full md:w-auto rounded-none justify-between select-none font-mono">
                              <div>
                                <span>{currentLang === 'zh' ? 'HAP幸福度 ' : currentLang === 'en' ? 'Happiness HAP ' : '행복도 HAP '}</span>
                                <strong className="text-brand-mint">{rec.statsBefore.happiness}% &gt; {rec.statsAfter.happiness}%</strong>
                              </div>
                              <div className="h-4 w-px bg-[#222]" />
                              <div>
                                <span>{currentLang === 'zh' ? 'ORD秩序 ' : currentLang === 'en' ? 'Order ORD ' : '질서도 ORD '}</span>
                                <strong className="text-brand-purple">{rec.statsBefore.order}% &gt; {rec.statsAfter.order}%</strong>
                              </div>
                              <div className="h-4 w-px bg-[#222]" />
                              <div>
                                <span>{currentLang === 'zh' ? 'RSK风险 ' : currentLang === 'en' ? 'Risk RSK ' : '위험도 RSK '}</span>
                                <strong className="text-brand-red">{rec.statsBefore.risk}% &gt; {rec.statsAfter.risk}%</strong>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>

                </div>
              )}

            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* 4. FOOTER CREDITS */}
      <footer className="flex-shrink-0 text-center font-mono text-[13px] md:text-[14px] text-[#5c5c64] mt-2 px-2 select-none uppercase tracking-widest leading-relaxed pt-2 border-t border-[#111111]/30 z-10 relative">
        {currentLang === 'zh' ? '《愿望管理局》交互多媒体艺术设计成果汇报版 // 设计与制作：黄廷罡 / JealaHuang // 2026' : currentLang === 'en' ? '"Wish Regulation Bureau" Interactive Multimedia Art Design Reporting Edition // Concept & Produced by: Tinggang Huang (JealaHuang) // 2026' : '"소원 관리국" 인터랙티브 멀티미디어 예술 및 디자인 결과 보고서 에디션 // 기획 및 제작: 황팅강 / JealaHuang // 2026'}
      </footer>
      
    </div>
  );
}
