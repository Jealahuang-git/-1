/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Scale, ShieldAlert, Sparkles } from 'lucide-react';
import { playKeySound } from '../utils/audio';

interface StatsBarProps {
  happiness: number;
  order: number;
  risk: number;
  currentLang?: 'zh' | 'en' | 'ko';
}

// Subcomponent to smoothly count and flash numbers
function AnimatedMetric({ 
  value, 
  colorClass, 
  flashColorClass 
}: { 
  value: number; 
  colorClass: string; 
  flashColorClass: string; 
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const [isFlashing, setIsFlashing] = useState(false);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setIsFlashing(true);
      const flashTimer = setTimeout(() => setIsFlashing(false), 550);

      const start = prevValueRef.current;
      const end = value;
      const duration = 450; // ms transition time
      const startTime = performance.now();

      let rAFId: number;

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut3 = 1 - Math.pow(1 - progress, 3);
        const newVal = Math.round(start + (end - start) * easeOut3);
        setDisplayValue(newVal);

        if (progress < 1) {
          rAFId = requestAnimationFrame(step);
        } else {
          setDisplayValue(end);
        }
      };

      rAFId = requestAnimationFrame(step);
      prevValueRef.current = value;

      return () => {
        clearTimeout(flashTimer);
        cancelAnimationFrame(rAFId);
      };
    }
  }, [value]);

  return (
    <div className="relative">
      <span className={`text-3xl font-extrabold font-mono select-all tracking-wider ${colorClass}`}>
        {displayValue}%
      </span>
      <AnimatePresence>
        {isFlashing && (
          <motion.span
            initial={{ opacity: 1, scale: 1.15, filter: "blur(1px) brightness(1.7)" }}
            animate={{ opacity: 0, scale: 1, filter: "blur(4px) brightness(1)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`absolute inset-0 select-none pointer-events-none font-extrabold font-mono tracking-wider text-center flex items-center justify-end ${flashColorClass}`}
          >
            {displayValue}%
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

// Subcomponent for each stat block to manage container flash states independently
function StatCard({
  value,
  label,
  code,
  icon: Icon,
  accentColor,
  barColor,
  alertInfo,
  isRiskExceeded,
  statsClass,
  flashBorderClass,
  flashShadowClass,
  flashBgClass
}: {
  value: number;
  label: string;
  code: string;
  icon: React.ComponentType<any>;
  accentColor: string;
  barColor: string;
  alertInfo: { label: string; color: string };
  isRiskExceeded?: boolean;
  statsClass: string;
  flashBorderClass: string;
  flashShadowClass: string;
  flashBgClass: string;
}) {
  const [isCardFlashing, setIsCardFlashing] = useState(false);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setIsCardFlashing(true);
      const timer = setTimeout(() => setIsCardFlashing(false), 550);
      prevValueRef.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <div 
      className={`flex flex-col justify-between p-3.5 rounded-none relative overflow-hidden transition-all duration-300 border bg-[#0d0d0e] ${
        isCardFlashing 
          ? `${flashBorderClass} ${flashShadowClass} ${flashBgClass} scale-[1.008]` 
          : 'border-[#222222]'
      }`}
    >
      {isRiskExceeded && (
        <div className="absolute inset-0 bg-brand-red/5 border border-brand-red animate-[pulse_1.5s_infinite] pointer-events-none" />
      )}
      <div className="absolute top-0 right-0 p-2 opacity-5 select-none pointer-events-none">
        <Icon size={64} className={accentColor} />
      </div>
      
      <div className="flex justify-between items-center mb-2 z-10">
        <span className="text-[15px] text-slate-300 font-mono tracking-wider flex items-center gap-1.5 uppercase font-bold">
          <Icon size={16} className={accentColor} />
          {label}
        </span>
        <AnimatedMetric 
          value={value} 
          colorClass={accentColor} 
          flashColorClass={accentColor} 
        />
      </div>
      
      {/* Progress Bar Container */}
      <div className="w-full bg-[#222222] h-2.5 rounded-none overflow-hidden relative mb-2 z-10">
        <motion.div
          className={`h-full ${barColor} progress-flow`}
          initial={{ width: '50%' }}
          animate={{ width: `${value}%` }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        />
      </div>

      <div className="flex justify-between items-center text-[15px] font-mono z-10">
        <span className={statsClass}>{alertInfo.label}</span>
        <span className="text-slate-500 font-bold select-none text-[15px]">{code}</span>
      </div>
    </div>
  );
}

export default function StatsBar({ happiness, order, risk, currentLang = 'zh' }: StatsBarProps) {
  useEffect(() => {
    if (risk >= 70) {
      playKeySound('alarm');
    }
  }, [risk]);

  const labels = {
    zh: {
      happiness: "【幸福值 / HAPPINESS】",
      order: "【秩序值 / SOCIAL ORDER】",
      risk: "【风险值 / METAPHYSICAL RISK】",
      hapDecay: "情感衰竭 / CRITICAL DECAY",
      hapSpike: "群盲狂欢 / EMOTIONAL SPIKE",
      hapStable: "感性均衡 / STABLE",
      ordDecay: "秩序崩解 / INSTITUTIONAL COLLAPSE",
      ordSpike: "机械死锁 / MECHANICAL CHOKEPOINT",
      ordStable: "社会稳固 / STABLE",
      riskDecay: "收容突破危险 / OMEGA BREACH",
      riskSpike: "高维常数动荡 / HEIGHTENED ANOMALY",
      riskStable: "安全收容 / COGNITIVE GREEN"
    },
    en: {
      happiness: "Happiness",
      order: "Social Order",
      risk: "Metaphysical Risk",
      hapDecay: "Affective Decay",
      hapSpike: "Emotional Spike",
      hapStable: "Affective Balance",
      ordDecay: "Social Collapse",
      ordSpike: "Mechanical Checkpoint",
      ordStable: "Social Stability",
      riskDecay: "Breach Danger",
      riskSpike: "Narrow Safety Margin",
      riskStable: "Secure Containment"
    },
    ko: {
      happiness: "【행복도 지수 / HAPPINESS】",
      order: "【사회 질서 도수 / ORDER】",
      risk: "【초차원적 위험도 / RISK】",
      hapDecay: "정서적 고갈 / CRITICAL DECAY",
      hapSpike: "군중 광란 / EMOTIONAL SPIKE",
      hapStable: "감성 균형 / STABLE",
      ordDecay: "질서 붕괴 / COLLAPSE",
      ordSpike: "기계적 교착 / CHOKEPOINT",
      ordStable: "사회 안정 / STABLE",
      riskDecay: "격리 돌파 위험 / OMEGA BREACH",
      riskSpike: "고차원 장동 / ANOMALY",
      riskStable: "안전 격리 / COGNITIVE GREEN"
    }
  }[currentLang];

  const getHappinessStatus = () => {
    if (happiness <= 30) return { label: labels.hapDecay, color: 'text-rose-500 font-bold animate-pulse' };
    if (happiness >= 75) return { label: labels.hapSpike, color: 'text-amber-400 font-semibold' };
    return { label: labels.hapStable, color: 'text-emerald-400 opacity-80' };
  };

  const getOrderStatus = () => {
    if (order <= 30) return { label: labels.ordDecay, color: 'text-rose-500 font-bold animate-pulse' };
    if (order >= 75) return { label: labels.ordSpike, color: 'text-cyan-400 font-semibold' };
    return { label: labels.ordStable, color: 'text-emerald-400 opacity-80' };
  };

  const getRiskStatus = () => {
    if (risk >= 70) return { label: labels.riskDecay, color: 'text-rose-500 font-extrabold animate-bounce' };
    if (risk >= 45) return { label: labels.riskSpike, color: 'text-amber-400 font-semibold' };
    return { label: labels.riskStable, color: 'text-emerald-400 opacity-80' };
  };

  return (
    <div id="metric-dashboard" className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#111111] border border-[#222222] p-4 rounded-none transition-all duration-300">
      <StatCard
        value={happiness}
        label={labels.happiness}
        code="PARAM_H01"
        icon={Heart}
        accentColor="text-brand-mint"
        barColor="bg-brand-mint"
        alertInfo={getHappinessStatus()}
        statsClass={happiness <= 30 ? 'text-brand-red font-bold animate-pulse' : 'text-brand-mint font-semibold'}
        flashBorderClass="border-brand-mint/45"
        flashShadowClass="shadow-[0_0_15px_rgba(0,255,156,0.22)]"
        flashBgClass="bg-brand-mint/5"
      />

      <StatCard
        value={order}
        label={labels.order}
        code="PARAM_O02"
        icon={Scale}
        accentColor="text-brand-purple"
        barColor="bg-brand-purple"
        alertInfo={getOrderStatus()}
        statsClass={order <= 30 ? 'text-brand-red font-bold animate-pulse' : 'text-brand-purple font-semibold'}
        flashBorderClass="border-brand-purple/45"
        flashShadowClass="shadow-[0_0_15px_rgba(157,78,221,0.22)]"
        flashBgClass="bg-brand-purple/5"
      />

      <StatCard
        value={risk}
        label={labels.risk}
        code="PARAM_R03"
        icon={ShieldAlert}
        accentColor="text-brand-red"
        barColor="bg-brand-red"
        alertInfo={getRiskStatus()}
        isRiskExceeded={risk >= 70}
        statsClass={risk >= 70 ? 'text-brand-red font-extrabold animate-pulse' : 'text-brand-red font-semibold'}
        flashBorderClass="border-brand-red/45"
        flashShadowClass="shadow-[0_0_15px_rgba(255,0,60,0.22)]"
        flashBgClass="bg-brand-red/5"
      />
    </div>
  );
}
