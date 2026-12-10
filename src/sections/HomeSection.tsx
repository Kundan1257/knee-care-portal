import React from 'react';
import { Link } from 'react-router-dom';
import { DietaryDefenseModule, ThermalInfusionsModule } from './DietSection.js';
import { ExerciseLifestyleModule, RelaxationLifestyleModule } from './ExerciseSection.js';
import { supabase } from '../lib/supabaseClient.js';
import { Interactive3DCard } from '../components/Interactive3DCard.js';

interface PreventativeStabilityProtocolProps {
  movementIntensityScore: number;
  dailyRoutineStrainScore: number;
}

function PreventativeStabilityProtocol({
  movementIntensityScore,
  dailyRoutineStrainScore,
}: PreventativeStabilityProtocolProps) {
  const activityScore = Number.isFinite(movementIntensityScore) ? movementIntensityScore : 0;
  const routineScore = Number.isFinite(dailyRoutineStrainScore) ? dailyRoutineStrainScore : 0;
  const activitySeverity = Math.max(activityScore, routineScore);

  const zone = activitySeverity <= 3
    ? {
        style: "border-emerald-500/30 bg-emerald-950/50 text-emerald-100",
        message: "🟢 Routine Support: Baseline Comfort. Action: Your knees are moving comfortably through light daily tasks. Incorporating a light, flexible compression sleeve or knee support during prolonged standing or walks can help maintain natural joint warmth and thermal comfort."
      }
    : activitySeverity <= 7
      ? {
          style: "border-amber-500/30 bg-amber-950/50 text-amber-100",
          message: "🟡 Routine Support: Active Load Awareness. Action: Your daily routine works are adding standard structural load to your joints. Utilizing a standard supportive knee brace during daily errands or your office commute is an everyday approach to assist joint tracking, retain heat, and support overall stability while moving."
        }
      : {
          style: "border-rose-500/30 bg-rose-950/50 text-rose-100",
          message: "🔴 Routine Support: Elevated Activity Notice. Action: Sports activities or heavy routine moving increase daily joint exertion. Wearing a structured preventative knee brace during heavy physical tasks or high-impact routines serves as a supportive external wrap, helping manage mechanical stress and preserving daily movement comfort."
        };

  return (
    <section className="mt-6 max-w-md mx-auto rounded-2xl border border-emerald-400/25 bg-[#0d2e22]/85 p-5 text-emerald-50 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:p-6">
      <h2 className="text-base font-black text-slate-100 tracking-tight flex items-center gap-1.5">🛡️ Active Preventative Protocol</h2>
      <p className="mt-2 text-xs leading-5 text-emerald-100/85 font-medium">
        The Power of Joint Compression: Utilizing a supportive knee brace or wrap during active routines is a common worldwide lifestyle habit to retain natural body heat, support local ligaments, and maintain structural comfort during your normal daily routine works.
      </p>
      <div role="status" className={`mt-4 rounded-xl border p-4 text-xs leading-5 font-bold ${zone.style}`}>{zone.message}</div>
    </section>
  );
}

interface HomeSectionProps {
  setActiveSection?: (section: string) => void;
  activeBox?: string | null;
  setActiveBox?: React.Dispatch<React.SetStateAction<string | null>>;
}

function KineticAlignmentModule() {
  const [structuralLayer, setStructuralLayer] = React.useState('Patellar Tracking Wrap');
  const [activityLoad, setActivityLoad] = React.useState(5);

  const checklistItems = [
    'Base-layer tension verified directly under patella tracking path',
    'Lateral anchors secured to counter rotational load variance',
    'Medial stabilization checked before high-flexion sports impact',
  ];

  return (
    <div className="space-y-5 text-sm text-slate-100">
      <div>
        <label htmlFor="structural-layer" className="mb-2 block font-bold text-white">
          Select Structural Layer
        </label>
        <select
          id="structural-layer"
          value={structuralLayer}
          onChange={(event) => setStructuralLayer(event.target.value)}
          className="w-full rounded-lg border border-emerald-500/35 bg-[#051811] px-3 py-2 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
        >
          <option>Patellar Tracking Wrap</option>
          <option>Hinged Unloader Brace</option>
          <option>Elastic Compression Sleeve</option>
        </select>
      </div>

      <fieldset className="space-y-3">
        <legend className="mb-3 font-bold text-white">Alignment checklist</legend>
        {checklistItems.map((item) => (
          <label key={item} className="flex items-start gap-3 text-white">
            <input
              type="checkbox"
              className="mt-1 size-4 shrink-0 accent-cyan-400"
            />
            <span>{item}</span>
          </label>
        ))}
      </fieldset>

      <div>
        <label htmlFor="mechanical-activity-load" className="block font-bold text-white">
          Mechanical Activity Load Tracking
        </label>
        <input
          id="mechanical-activity-load"
          type="range"
          min="0"
          max="10"
          value={activityLoad}
          onChange={(event) => setActivityLoad(Number(event.target.value))}
          className="mt-3 w-full cursor-pointer accent-cyan-400"
        />
        <div className="flex justify-between gap-4 text-xs font-semibold text-emerald-100/85">
          <span>Low Friction (Walking)</span>
          <span>High Impact (Sporting)</span>
        </div>
      </div>
    </div>
  );
}

const dailyPreventionChecks = [
  {
    id: 'starting-fitness',
    label: 'Starting fitness / walking after 30',
    checklist: [
      { title: 'Sleeve Window', detail: 'If you use a sleeve, try it for a longer walk and remove it if it feels uncomfortable.' },
      { title: '3-Minute Gentle Warm-Up', detail: 'Start with easy marching, ankle circles, and a few comfortable knee bends before walking.' },
      { title: 'Daily Anti-Inflammatory Habit', detail: 'Add a colorful fruit or vegetable to one meal and drink water regularly.' },
    ],
  },
  {
    id: 'stiffness',
    label: 'Knee stiffness on stairs or mornings',
    checklist: [
      { title: 'Sleeve Window', detail: 'If comfortable, use a sleeve during stair-heavy parts of your day; check that it is not too tight.' },
      { title: '3-Minute Gentle Warm-Up', detail: 'Before stairs, gently march in place and move your ankles and knees through a comfortable range.' },
      { title: 'Daily Anti-Inflammatory Habit', detail: 'Choose a whole-food snack such as berries, nuts, or vegetables and keep water nearby.' },
    ],
  },
  {
    id: 'sleeve',
    label: 'Using a knee sleeve (fit & timing check)',
    checklist: [
      { title: 'Sleeve Window', detail: 'Wear it for the activity when you want support; check for smooth fit and remove it if you notice discomfort.' },
      { title: '3-Minute Gentle Warm-Up', detail: 'With or without a sleeve, ease in with gentle marching and pain-free knee bends before activity.' },
      { title: 'Daily Anti-Inflammatory Habit', detail: 'Pair your routine with a simple whole-food choice, such as leafy greens or fruit.' },
    ],
  },
  {
    id: 'diet',
    label: 'Anti-inflammatory diet & drink check',
    checklist: [
      { title: 'Sleeve Window', detail: 'If you use a sleeve, reserve it for activities when it feels supportive and comfortable.' },
      { title: '3-Minute Gentle Warm-Up', detail: 'Take a short movement break with easy marching and gentle, comfortable knee bends.' },
      { title: 'Daily Anti-Inflammatory Habit', detail: 'Choose water or unsweetened tea and include a colorful fruit or vegetable today.' },
    ],
  },
];

function DailyPreventionCheck() {
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const selectedCheck = dailyPreventionChecks.find((check) => check.id === selectedId);

  return (
    <Interactive3DCard className="w-full rounded-2xl border border-emerald-400/25 bg-[#0F2E22]/90 p-5 text-slate-100 sm:p-6">
      <section aria-labelledby="daily-prevention-check-title">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="daily-prevention-check-title" className="text-xl font-black tracking-tight text-slate-100">
              20-Second Daily Knee Prevention Check
            </h2>
            <p className="mt-2 text-sm leading-6 font-medium text-emerald-100/85">
              Select what fits you best today for an instant, non-medical prevention plan:
            </p>
          </div>
          <div className="scanner-pulse shrink-0 rounded-full">
            <svg viewBox="0 0 100 100" className="size-16 sm:size-20" role="img" aria-label="Daily Knee Load Index: 72 out of 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgb(52 211 153 / 16%)" strokeWidth="7" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#34d399"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="264"
                strokeDashoffset="74"
                transform="rotate(-90 50 50)"
              />
              <text x="50" y="47" textAnchor="middle" fill="#fef3c7" fontSize="19" fontWeight="800">72</text>
              <text x="50" y="62" textAnchor="middle" fill="#a7f3d0" fontSize="8" fontWeight="700">LOAD INDEX</text>
            </svg>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          {dailyPreventionChecks.map((check) => {
            const isSelected = selectedId === check.id;

            return (
              <button
                key={check.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(check.id)}
                className={`rounded-full border px-4 py-2.5 text-left text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300 ${
                  isSelected
                    ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                    : 'border-slate-700 bg-slate-800/80 text-slate-100 hover:border-emerald-400/70 hover:bg-slate-800'
                }`}
              >
                {check.label}
              </button>
            );
          })}
        </div>

        {selectedCheck && (
          <div
            aria-live="polite"
            className="mt-5 rounded-xl border border-emerald-400/25 bg-[#051811]/80 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:p-5"
          >
            <h3 className="text-base font-extrabold text-slate-100">Your everyday checklist</h3>
            <ol className="mt-3 space-y-3">
              {selectedCheck.checklist.map((item) => (
                <li key={item.title} className="text-sm leading-5 text-emerald-100/85">
                  <span className="font-bold text-emerald-200">{item.title}: </span>
                  {item.detail}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs leading-5 text-slate-400">
              This is general wellness information, not medical advice or a diagnosis. Stop any activity that causes discomfort and consult a qualified health professional with concerns.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link
                to="/help"
                className="wellness-cta w-full rounded-full border border-emerald-300/50 bg-gradient-to-b from-emerald-400 to-emerald-600 px-5 py-3.5 text-center text-sm font-black text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-200 active:translate-y-[2px] active:shadow-[0_2px_0_#065f46]"
              >
                Ask Our Free AI Knee Prevention Coach →
              </Link>
              <Link
                to="/diet"
                className="w-full rounded-full border border-emerald-400/50 bg-emerald-950/40 px-5 py-3 text-center text-sm font-bold text-emerald-100 transition hover:bg-emerald-900/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-200 active:scale-[0.98]"
              >
                Scan a Food or Drink →
              </Link>
            </div>
          </div>
        )}
      </section>
    </Interactive3DCard>
  );
}

function FoodScannerPreviewCard() {
  return (
    <Interactive3DCard className="w-full rounded-2xl border border-emerald-400/30 bg-[#0A2218] p-5 text-slate-100 sm:p-6">
      <section aria-labelledby="food-scanner-preview-title">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3 py-1 text-[10px] font-black tracking-[0.16em] text-emerald-200">
            AI FOOD &amp; JOINT-INFLAMMATION SCANNER
          </span>
          <span className="text-xs font-bold text-amber-200">LIVE PREVIEW</span>
        </div>
        <h2 id="food-scanner-preview-title" className="mt-3 text-xl font-black tracking-tight text-slate-100">
          Scan what&apos;s on your plate
        </h2>
        <p className="mt-1 text-sm leading-6 text-emerald-100/80">
          Get a quick, food-based inflammation insight with your camera.
        </p>

        <Link to="/diet" className="mt-4 block focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300">
          <div className="relative flex aspect-[2/1] items-center justify-center overflow-hidden rounded-xl border border-emerald-400/20 bg-gradient-to-br from-[#0F2E22] to-[#051811]">
            <div className="absolute inset-0 opacity-40" aria-hidden="true">
              <svg viewBox="0 0 400 180" className="h-full w-full">
                <ellipse cx="200" cy="92" rx="93" ry="66" fill="#d8c49a" fillOpacity=".13" stroke="#fef3c7" strokeOpacity=".48" strokeWidth="3" />
                <ellipse cx="200" cy="92" rx="73" ry="48" fill="#0a2218" stroke="#6ee7b7" strokeOpacity=".4" strokeWidth="2" />
                <circle cx="172" cy="83" r="20" fill="#34d399" fillOpacity=".7" />
                <circle cx="214" cy="72" r="15" fill="#fbbf24" fillOpacity=".75" />
                <circle cx="228" cy="105" r="18" fill="#fb923c" fillOpacity=".72" />
                <path d="M155 108c22-18 42 17 61-2s31-13 42 2" fill="none" stroke="#a7f3d0" strokeOpacity=".8" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="scan-beam" aria-hidden="true" />
            <span className="absolute right-3 top-3 rounded-xl border border-white/25 bg-[#0A2218]/75 px-3 py-2 text-xs font-black text-amber-100 shadow-lg backdrop-blur-md">
              Joint-Safe Score: 92/100
            </span>
            <span className="relative z-[1] mt-12 rounded-full border border-emerald-200/30 bg-[#0A2218]/75 px-4 py-2 text-xs font-black text-emerald-100 backdrop-blur-sm">
              Open food scanner →
            </span>
          </div>
        </Link>
      </section>
    </Interactive3DCard>
  );
}

function ZoomMobilityWaitlist() {
  const [email, setEmail] = React.useState('');
  const [preferredTime, setPreferredTime] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const { error } = await supabase
        .from('zoom_waitlist')
        .insert({ email: email.trim(), preferred_time: preferredTime });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      setIsSubmitted(true);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to join the waitlist. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Interactive3DCard className="metallic-sheen w-full rounded-2xl border border-amber-400/40 bg-gradient-to-br from-[#0F2E22] via-[#0A2218] to-[#171d12] p-5 text-slate-100 sm:p-6">
      <section aria-labelledby="zoom-mobility-waitlist-title">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/10 px-3 py-1 text-[10px] font-black tracking-wider text-amber-100">
          <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_10px_3px_rgba(52,211,153,0.45)] animate-pulse" aria-hidden="true" />
          FOUNDING 8-SEAT COHORT • LIMITED SPOTS
        </span>
        <h2 id="zoom-mobility-waitlist-title" className="mt-3 text-lg font-black tracking-tight text-slate-100">
          Live 30-Min Joint-Safe Mobility &amp; Yoga (Zoom)
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Gentle, knee-friendly small-group sessions led by a Certified RYT-200 Instructor. Join the free waitlist—we&apos;ll notify you once 8 spots fill.
        </p>
        <p className="mt-3 inline-flex rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-sm font-extrabold text-amber-100">
          $149 <span className="ml-1 font-semibold text-amber-100/75">/ 4-week cohort</span>
        </p>

        {isSubmitted ? (
          <p role="status" className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-950/50 p-4 text-sm font-bold leading-6 text-emerald-100">
            You&apos;re on the waitlist! We&apos;ll email you as soon as the first 8-spot batch opens.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <div>
              <label htmlFor="zoom-waitlist-email" className="sr-only">Email address</label>
              <input
                id="zoom-waitlist-email"
                type="email"
                required
                autoComplete="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-emerald-500/35 bg-[#051811] px-4 py-3 text-sm text-white placeholder:text-emerald-100/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
              />
            </div>
            <div>
              <label htmlFor="zoom-waitlist-time" className="sr-only">Preferred time zone or slot</label>
              <select
                id="zoom-waitlist-time"
                required
                value={preferredTime}
                onChange={(event) => setPreferredTime(event.target.value)}
                className="w-full rounded-xl border border-emerald-500/35 bg-[#051811] px-4 py-3 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
              >
                <option value="" disabled>Select your time zone / slot</option>
                <option>US / Canada Morning (EST)</option>
                <option>UK / Europe Evening (CET)</option>
                <option>India Morning / Evening (IST)</option>
              </select>
            </div>
            {errorMessage && (
              <p role="alert" className="text-sm leading-5 text-rose-300">
                Unable to join the waitlist: {errorMessage}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="wellness-cta w-full rounded-full border border-emerald-300/50 bg-gradient-to-b from-emerald-400 to-emerald-600 px-5 py-3.5 text-sm font-black text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-200 active:translate-y-[2px] active:shadow-[0_2px_0_#065f46] disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting ? 'Joining...' : 'Join Free Waitlist →'}
            </button>
          </form>
        )}

        <p className="mt-3 text-xs leading-5 text-slate-400">
          General wellness &amp; gentle mobility guidance only, not medical therapy.
        </p>
      </section>
    </Interactive3DCard>
  );
}

export const HomeSection: React.FC<HomeSectionProps> = ({ setActiveSection, activeBox, setActiveBox }) => {
  const [dietScanRequest, setDietScanRequest] = React.useState(0);

    const handleNavigation = (target: string) => {
    // 1. Try to find the exact container ID on the page (e.g., id="ex" or id="about")
    let element = document.getElementById(target);
    
    // 2. Foolproof Fallback: If the ID isn't found, search for the actual components by their names
    if (!element) {
      if (target === 'ex') {
        // Looks for your Exercise or AI Help section wrapper tags
        element = document.querySelector('section, [class*="HelpSection"], [class*="help"]');
      } else if (target === 'about') {
        // Looks for your informational card panels or footer elements
        element = document.querySelector('footer, [class*="about"], [class*="About"]');
      }
    }

    // 3. Perform a smooth native browser scroll transition down to the section
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (setActiveSection) {
      setActiveSection(target);
    } else {
      window.location.hash = target;
    }
  };

  const lifestyleCards = [
    {
      id: 'diet',
      title: 'Joint-Friendly Diet Plan',
      icon: '🌿',
      style: 'bg-emerald-950/40 border-emerald-500/30 hover:border-emerald-400',
    },
    {
      id: 'tea',
      title: 'Soothing Herbal Teas',
      icon: '☕',
      style: 'bg-amber-950/40 border-amber-500/30 hover:border-amber-400',
    },
    {
      id: 'exercise',
      title: 'Gentle Knee Exercises',
      icon: '🏋️‍♂️',
      style: 'bg-indigo-950/40 border-indigo-500/30 hover:border-indigo-400',
    },
    {
      id: 'kinetic-alignment',
      title: 'Knee Sleeve & Brace Guide',
      icon: '🦿',
      style: 'bg-slate-900/90 border-slate-700/80 hover:border-slate-500',
    },
    {
      id: 'relaxation',
      title: 'Joint Relaxation & Recovery',
      icon: '🧘‍♂️',
      style: 'bg-purple-950/40 border-purple-500/30 hover:border-purple-400',
    },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8 flex flex-col gap-8 font-sans antialiased text-slate-100">
      <DailyPreventionCheck />
      <FoodScannerPreviewCard />
      <ZoomMobilityWaitlist />

      {/* 1. PSYCHOLOGICAL SENIOR RELATION CARD */}
      <div className="w-full rounded-[2rem] border border-emerald-400/25 bg-[#0d2e22]/85 p-6 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md flex flex-col gap-4 relative min-h-fit pb-6 overflow-visible">
        <div>
          <h3 className="text-xl font-black text-slate-100 tracking-tight leading-snug">
            Daily Knee Relief &amp; Joint Protection Made Simple
          </h3>
          <p className="text-sm text-emerald-100/85 font-semibold mt-1">
            Check if your meals fight joint inflammation, track daily knee comfort, and get guided knee-sleeve routines for sports or daily mobility.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            to="/"
            onClick={(event) => {
              event.preventDefault();
              setActiveBox?.('diet');
              setDietScanRequest((request) => request + 1);
            }}
            className="wellness-cta w-full rounded-full border border-emerald-300/50 bg-gradient-to-b from-emerald-400 to-emerald-600 px-5 py-4 text-center text-sm font-black text-slate-950 active:translate-y-[2px] active:shadow-[0_2px_0_#065f46]"
          >
            Try Free Anti-Inflammatory Diet Scanner
          </Link>
          <Link
            to="/tracker"
            className="w-full rounded-full border border-emerald-400/60 bg-emerald-950/40 px-5 py-4 text-center text-sm font-bold text-emerald-100 transition hover:bg-emerald-900/60 active:scale-[0.98]"
          >
            Open Free Daily Joint Tracker
          </Link>
          <p className="text-center text-xs font-medium text-slate-400">
            100% Free to try • No sign-up required
          </p>
        </div>

        <section className="w-full flex flex-col gap-4" aria-label="Lifestyle support">
          <h4 className="text-base font-extrabold text-slate-100 uppercase tracking-tight">Lifestyle Support</h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {lifestyleCards.map((card) => {
              const isActive = activeBox === card.id;

              return (
                <div key={card.id} className={`w-full rounded-2xl border p-4 text-white shadow-sm transition-colors ${card.style} ${isActive ? 'ring-2 ring-white/20' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`lifestyle-${card.id}`}
                    onClick={() => setActiveBox?.(isActive ? null : card.id)}
                    className="w-full rounded-xl p-1 text-left hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-4">
                        <span className="text-2xl shrink-0" aria-hidden="true">{card.icon}</span>
                        <span className="font-black text-sm">{card.title}</span>
                      </span>
                      <span className="text-slate-200 text-lg" aria-hidden="true">{isActive ? '−' : '+'}</span>
                    </span>
                  </button>
                  <div
                    id={`lifestyle-${card.id}`}
                    hidden={!isActive}
                    className="mt-4 border-t border-white/10 pt-4"
                  >
                    {activeBox === 'diet' && <DietaryDefenseModule scanRequest={dietScanRequest} />}
                    {activeBox === 'tea' && <ThermalInfusionsModule />}
                    {activeBox === 'exercise' && <ExerciseLifestyleModule />}
                    {activeBox === 'kinetic-alignment' && <KineticAlignmentModule />}
                    {activeBox === 'relaxation' && <RelaxationLifestyleModule />}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* 2. STABILITY BREAKTHROUGH CARD */}
      <div className="w-full overflow-hidden rounded-[2.5rem] border border-emerald-400/25 bg-gradient-to-br from-[#0d2e22]/95 via-[#09241a] to-[#061c15] p-8 text-emerald-50 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md flex flex-col items-start">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-1.5 text-xs font-bold tracking-wider text-yellow-400 uppercase">
          <span>★</span> STABILITY BREAKTHROUGH
        </div>
        <h2 className="mt-6 text-4xl font-extrabold tracking-tight uppercase leading-tight">
          Natural Stability <span className="inline-block animate-pulse">🦵</span>
        </h2>
        <p className="mt-5 text-sm md:text-base font-bold text-yellow-400 bg-white/5 border border-yellow-500/30 px-5 py-4 rounded-xl w-full leading-relaxed">
          Private &amp; Local Tracking:

        </p>
                <p className="mt-5 text-sm md:text-base leading-relaxed text-slate-200 font-medium">
          Your daily knee comfort and brace logs stay safely on your device.
        </p>

                   {/* --- COPIED THE OPEN, CLICKABLE BUTTONS ZONE --- */}
        <div className="mt-8 w-full flex flex-col gap-3 relative z-50 pointer-events-auto block clear-both">
          
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNavigation('ex');
            }}
            className="wellness-cta w-full rounded-full border border-emerald-300/50 bg-gradient-to-b from-emerald-400 to-emerald-600 py-4 text-center text-sm md:text-base font-black text-slate-950 active:translate-y-[2px] active:shadow-[0_2px_0_#065f46] cursor-pointer block relative z-50 pointer-events-auto"
          >
            Explore Movement Guides
          </button>

          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNavigation('about');
            }}
            className="w-full rounded-full border border-emerald-400/40 bg-emerald-950/40 py-4 text-center text-sm md:text-base font-bold text-emerald-50 transition hover:bg-emerald-900/60 active:scale-[0.98] cursor-pointer block relative z-50 pointer-events-auto"
          >
            Learn More
          </button>
          
        </div>
     

      </div>

      <PreventativeStabilityProtocol movementIntensityScore={3} dailyRoutineStrainScore={0} />

      {/* 3. DUAL BENEFIT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
        <div className="p-6 rounded-2xl border border-emerald-400/25 bg-[#0d2e22]/85 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md flex flex-col items-start gap-2.5">
          <span className="text-3xl">🛡️</span>
          <h4 className="font-extrabold text-base text-slate-100">Stability & Confidence</h4>
          <p className="text-sm text-emerald-100/85 leading-relaxed font-medium">Dynamic protection designed to reinforce joints.</p>
        </div>
        <div className="p-6 rounded-2xl border border-emerald-400/25 bg-[#0d2e22]/85 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md flex flex-col items-start gap-2.5">
          <span className="text-3xl">⚡</span>
          <h4 className="font-extrabold text-base text-slate-100">Natural Support</h4>
          <p className="text-sm text-emerald-100/85 leading-relaxed font-medium">Targeted pathways that minimize direct joint loading friction.</p>
        </div>
      </div>

      {/* 6. EXPERT BANNER */}
      <div className="w-full mt-6 p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center flex flex-col gap-2.5">
        <div className="text-xs font-black tracking-widest uppercase text-emerald-200">Consistency Is Key • Expert Support Required</div>
        <p className="text-sm md:text-base text-emerald-100 font-bold leading-relaxed italic">
          "Your Recovery Journey: Every small action contributes to long-term joint health."
        </p>
      </div>

      <section aria-labelledby="prevention-guides-heading" className="mt-2 rounded-2xl border border-emerald-400/20 bg-[#0d2e22]/60 p-5 text-left">
        <h2 id="prevention-guides-heading" className="text-base font-extrabold text-emerald-100">Free Knee Prevention Guides</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <li><Link className="text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-100" to="/guides">Browse all knee prevention guides</Link></li>
          <li><Link className="text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-100" to="/guides/knee-sleeve-hours">How many hours to wear a knee sleeve?</Link></li>
          <li><Link className="text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-100" to="/guides/knee-sleeve-fit-test">How tight should a knee sleeve be?</Link></li>
          <li><Link className="text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-100" to="/guides/stiff-knees-morning">A bedside warm-up for stiff knees</Link></li>
          <li><Link className="text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-100" to="/guides/chair-stand-knee-pain">Stand up from a chair more comfortably</Link></li>
          <li><Link className="text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 hover:text-emerald-100" to="/guides/night-knee-wrap">Knee sleeve or wrap for sleeping?</Link></li>
        </ul>
      </section>

      {/* 7. PERFECT COMPACT FOOTER */}
      {/*
      <footer className="w-full mt-10 pt-6 border-t border-gray-200 flex flex-col items-center gap-5 text-center text-sm font-medium text-gray-400">
        <div className="flex items-center gap-1.5 font-black text-gray-700 text-base"><span>🦵</span> Knee-Care</div>
        <div className="flex justify-center gap-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
          <span className="cursor-pointer" onClick={() => handleNavigation('privacy')}>PRIVACY</span>
          <span>|</span>
          <span className="cursor-pointer" onClick={() => handleNavigation('contact')}>CONTACT</span>
          <span>|</span>
          <span className="cursor-pointer" onClick={() => handleNavigation('support')}>SUPPORT</span>
        </div>
        <div className="text-xs text-gray-400 mt-1">
          <p>© 2026 Knee-Care. All rights reserved.</p>
          <p className="font-bold text-emerald-700/80 mt-1 uppercase text-xs">All clinical movement recovery strategies are registered post-surgical protocols.</p>
        </div>
      </footer>
*/}
    </div>
  );
};

export default HomeSection;
