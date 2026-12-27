import React, { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  downloadCeremonyIcs,
  ORNATE_PARCHMENT_BG_PATH,
  CEREMONY_COPY,
  CEREMONY_DATE_ISO,
} from '../data/ceremonyData';
import {
  CornerAlpona,
  GoldenBrushFlourish,
  LeafFlourish,
  ScallopedActionButton,
} from './CardOrnaments';

interface CountdownTimerState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

function getUpcomingCeremonyTargetMs(nowMs: number): number {
  const configuredTarget = new Date(CEREMONY_DATE_ISO).getTime();
  if (configuredTarget > nowMs) return configuredTarget;

  const year = new Date(nowMs).getFullYear();
  const thisYearTarget = new Date(`${year}-02-11T12:00:00+05:30`).getTime();
  if (thisYearTarget > nowMs) return thisYearTarget;

  return new Date(`${year + 1}-02-11T12:00:00+05:30`).getTime();
}

function computeCountdown(): CountdownTimerState {
  const now = Date.now();
  const target = getUpcomingCeremonyTargetMs(now);
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

// February 2027 starts on Monday (1 leading blank cell before Feb 1) and has 28 days
const FEB_2027_CELLS: Array<number | null> = [
  null,
  ...Array.from({ length: 28 }, (_, i) => i + 1),
];
const MAIN_CEREMONY_DAY = 11;

export const SaveTheDateSection: React.FC = () => {
  const [countdown, setCountdown] = useState<CountdownTimerState>(() => computeCountdown());
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY.saveTheDate;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const timerUnits = [
    { label: copy.daysLabel, value: padTwo(countdown.days) },
    { label: copy.hoursLabel, value: padTwo(countdown.hours) },
    { label: copy.minutesLabel, value: padTwo(countdown.minutes) },
    { label: copy.secondsLabel, value: padTwo(countdown.seconds) },
  ];

  return (
    <section
      id="save-the-date"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-b border-[#D98D1E]/30"
    >
      {/* Full-bleed 9:16 Rice Ceremony Date Background */}
      {!bgError ? (
        <img
          src={ORNATE_PARCHMENT_BG_PATH}
          alt=""
          aria-hidden="true"
          loading="lazy" decoding="async" referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 parchment-sheet ceremonial-dotted-frame z-0"
        />
      )}

      {/* Width-wise locked (px-[14cqw]); vertically balanced across the open ivory space */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-evenly px-[11cqw] pt-[21.5cqh] pb-[28cqh]">
          {/* Heading */}
          <Reveal delay={0.05} className="text-center flex flex-col items-center">
            <p className="text-[clamp(11.5px,3cqw,13.5px)] font-semibold tracking-wider text-[#B52B1E] leading-tight">
              {copy.kicker}
            </p>
            <h2 className="mt-[0.3cqh] text-[clamp(1.15rem,4.9cqw,1.42rem)] font-bold text-[#B52B1E] leading-tight">
              {copy.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(74px,22cqw,104px)] h-auto mt-[0.3cqh]" />
            <p className="mt-[0.4cqh] text-[clamp(11.5px,3cqw,13.5px)] font-medium text-[#6E4A35]">
              {copy.lead}
            </p>
          </Reveal>

          {/* Calendar Card */}
          <Reveal delay={0.14} className="relative w-full bg-[#FFFBF2]/92 ceremonial-dotted-frame rounded-xl px-[3.6cqw] py-[1.8cqh] shadow-[0_6px_18px_rgba(92,50,14,0.07)]">
            <CornerAlpona position="tl" className="absolute top-1 left-1 w-[4.2cqw] h-[4.2cqw] opacity-65" />
            <CornerAlpona position="tr" className="absolute top-1 right-1 w-[4.2cqw] h-[4.2cqw] opacity-65" />
            <CornerAlpona position="bl" className="absolute bottom-1 left-1 w-[4.2cqw] h-[4.2cqw] opacity-65" />
            <CornerAlpona position="br" className="absolute bottom-1 right-1 w-[4.2cqw] h-[4.2cqw] opacity-65" />

            <div className="relative z-10 px-0.5">
              {/* Month Banner */}
              <div className="flex flex-col items-center text-center pb-[0.8cqh] border-b border-dashed border-[#D98D1E]/35">
                <div className="inline-flex items-center justify-center gap-1.5">
                  <LeafFlourish className="w-[clamp(13px,3.6cqw,18px)] h-auto shrink-0" />
                  <h3 className="font-serif text-[clamp(0.98rem,4.2cqw,1.18rem)] font-bold text-[#B52B1E] tracking-wide leading-none">
                    {copy.monthTitle}
                  </h3>
                  <LeafFlourish flip className="w-[clamp(13px,3.6cqw,18px)] h-auto shrink-0" />
                </div>
                <p className="mt-[0.35cqh] text-[clamp(11px,2.9cqw,13px)] font-semibold text-[#A86A14] leading-none">
                  {copy.bengaliMonth}
                </p>
              </div>

              {/* Weekday Header Strip */}
              <div className="mt-[0.8cqh] grid grid-cols-7 gap-x-0.5 rounded-md bg-[#F2B441]/18 py-[0.55cqh] text-center">
                {copy.weekdays.map((day, idx) => (
                  <span
                    key={day}
                    className={`text-[clamp(10.5px,2.75cqw,12px)] font-bold leading-none whitespace-nowrap ${
                      idx === 4 ? 'text-[#B52B1E]' : 'text-[#6E4A35]'
                    }`}
                  >
                    {day}
                  </span>
                ))}
              </div>

              {/* 5x7 Calendar Dates Grid (Feb 2027, 11th Thu highlighted) */}
              <div
                role="grid"
                aria-label={copy.monthTitle}
                className="mt-[0.65cqh] grid grid-cols-7 gap-x-0.5 gap-y-[0.35cqh] text-center"
              >
                {FEB_2027_CELLS.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} role="gridcell" className="h-[clamp(22px,3cqh,26px)]" />;
                  }
                  const isCelebrationDay = day === MAIN_CEREMONY_DAY;

                  return (
                    <div
                      key={day}
                      role="gridcell"
                      aria-selected={isCelebrationDay}
                      className="h-[clamp(22px,3cqh,26px)] flex items-center justify-center"
                    >
                      {isCelebrationDay ? (
                        <span className="inline-flex items-center justify-center w-[clamp(24px,6cqw,28px)] h-[clamp(24px,6cqw,28px)] rounded-full bg-[#B52B1E] border-[1.5px] border-[#F0B543] text-[#FFFBF2] text-[clamp(11.5px,3.1cqw,13.5px)] font-bold leading-none tabular-nums shadow-xs">
                          {day}
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-[clamp(24px,6cqw,28px)] h-[clamp(24px,6cqw,28px)] text-[clamp(11.5px,3.1cqw,13.5px)] font-semibold text-[#3B2114] leading-none tabular-nums">
                          {day}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Countdown */}
          <Reveal delay={0.22} className="w-full text-center flex flex-col items-center gap-[0.8cqh]">
            <p className="text-[clamp(11px,2.9cqw,13px)] font-bold tracking-[0.12em] uppercase text-[#B52B1E]">
              {copy.countdownHeadingUpcoming}
            </p>
            <dl
              aria-live="off"
              className="w-full py-[1.2cqh] grid grid-cols-4 items-center divide-x divide-[#D98D1E]/30 border-y border-[#D98D1E]/40"
            >
              {timerUnits.map((unit) => (
                <div key={unit.label} className="flex flex-col items-center px-0.5">
                  <dd className="font-serif text-[clamp(1.2rem,5.2cqw,1.55rem)] font-bold text-[#B52B1E] leading-none tracking-tight tabular-nums">
                    {unit.value}
                  </dd>
                  <dt className="mt-[0.4cqh] text-[clamp(10px,2.6cqw,11.5px)] font-semibold tracking-[0.1em] uppercase text-[#6E4A35]">
                    {unit.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Add to Calendar Button */}
          <Reveal delay={0.3} className="flex justify-center">
            <ScallopedActionButton
              onClick={downloadCeremonyIcs}
              label={copy.addToCalendar}
              icon={<Calendar className="w-[clamp(12px,3cqw,14px)] h-[clamp(12px,3cqw,14px)]" aria-hidden="true" />}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
