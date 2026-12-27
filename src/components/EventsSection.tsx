import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  downloadCeremonyIcs,
  EVENTS_BG_IMAGE_PATH,
  CEREMONY_COPY,
  CeremonyTabId,
  FAMILY_MEMBERS,
  SCHEDULE_DETAILS,
} from '../data/ceremonyData';
import {
  CornerAlpona,
  GoldenBrushFlourish,
  LeafFlourish,
  ScallopedActionButton,
} from './CardOrnaments';

export const EventsSection: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<CeremonyTabId>('family');
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY;

  const activeRows = selectedTab === 'family' ? FAMILY_MEMBERS : SCHEDULE_DETAILS;
  const activeHeading =
    selectedTab === 'family' ? copy.events.familyTab : copy.events.scheduleTab;

  return (
    <section
      id="events"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-b border-[#D98D1E]/30"
    >
      {/* Full-bleed 9:16 Rice Ceremony Schedule Background */}
      {!bgError ? (
        <img
          src={EVENTS_BG_IMAGE_PATH}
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
        <div className="h-full w-full flex flex-col items-center justify-evenly px-[11cqw] pt-[23.5cqh] pb-[26.5cqh]">
          {/* Heading */}
          <Reveal delay={0.05} className="text-center flex flex-col items-center">
            <p className="text-[clamp(11px,2.9cqw,13px)] font-semibold tracking-wider text-[#B52B1E] leading-tight">
              {copy.events.kicker}
            </p>
            <h2 className="mt-[0.25cqh] text-[clamp(1.12rem,4.8cqw,1.4rem)] font-bold text-[#B52B1E] leading-tight">
              {copy.events.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(72px,21cqw,100px)] h-auto mt-[0.25cqh]" />
            <p className="mt-[0.35cqh] text-[clamp(11px,2.9cqw,13px)] text-[#6E4A35]">
              {copy.events.lead}
            </p>
          </Reveal>

          {/* 2 Tabs: Family | Schedule */}
          <Reveal delay={0.14} className="w-full">
            <div
              role="tablist"
              aria-label={copy.events.heading}
              className="w-full grid grid-cols-2 gap-[2.2cqw]"
            >
              {(
                [
                  { id: 'family', label: copy.events.familyTab },
                  { id: 'schedule', label: copy.events.scheduleTab },
                ] as const
              ).map((tab) => {
                const isSelected = tab.id === selectedTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`min-h-[42px] h-[5.8cqh] max-h-[50px] flex items-center justify-center rounded-xl px-2 text-center text-[clamp(11.5px,3.1cqw,14px)] font-bold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B52B1E] ${
                      isSelected
                        ? 'bg-[#B52B1E] text-[#FFFBF2] border-2 border-[#F0B543] shadow-sm'
                        : 'bg-[#FFFBF2]/92 text-[#3B2114] border border-[#D98D1E]/60 hover:border-[#B52B1E]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Details Card */}
          <Reveal delay={0.22} className="w-full">
            <div
              id={`panel-${selectedTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${selectedTab}`}
              className="relative w-full bg-[#FFFBF2]/92 ceremonial-dotted-frame rounded-xl px-[4cqw] py-[1.9cqh] shadow-[0_6px_18px_rgba(92,50,14,0.07)]"
            >
              <CornerAlpona position="tl" className="absolute top-1 left-1 w-[4.2cqw] h-[4.2cqw] opacity-60" />
              <CornerAlpona position="tr" className="absolute top-1 right-1 w-[4.2cqw] h-[4.2cqw] opacity-60" />
              <CornerAlpona position="bl" className="absolute bottom-1 left-1 w-[4.2cqw] h-[4.2cqw] opacity-60" />
              <CornerAlpona position="br" className="absolute bottom-1 right-1 w-[4.2cqw] h-[4.2cqw] opacity-60" />

              <div className="relative z-10 px-0.5">
                <div className="flex items-center justify-center gap-1.5 pb-[0.85cqh] border-b border-dashed border-[#D98D1E]/35">
                  <LeafFlourish className="w-[clamp(12px,3.3cqw,16px)] h-auto shrink-0" />
                  <h3 className="font-serif text-[clamp(11px,3cqw,13.5px)] font-bold text-[#B52B1E]">
                    {activeHeading}
                  </h3>
                  <LeafFlourish flip className="w-[clamp(12px,3.3cqw,16px)] h-auto shrink-0" />
                </div>

                <div className="mt-[0.55cqh]">
                  {activeRows.map((row, index) => (
                    <div key={row.id}>
                      <div className="py-[0.8cqh] flex items-center gap-[2.2cqw]">
                        <span className="w-[21cqw] shrink-0 text-right font-serif text-[clamp(11px,2.9cqw,13px)] font-bold text-[#B52B1E]">
                          {row.label} :
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-[1.8cqh] w-[1px] bg-[#D98D1E]/45 shrink-0"
                        />
                        <span className="flex-1 min-w-0 text-left text-[clamp(11.5px,3.05cqw,14px)] font-semibold text-[#3B2114] leading-snug">
                          {row.value}
                        </span>
                      </div>
                      {index < activeRows.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D98D1E]/38 to-transparent"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Add to Calendar Button */}
          <Reveal delay={0.28} className="flex justify-center">
            <ScallopedActionButton
              onClick={downloadCeremonyIcs}
              label={copy.utility.saveDate}
              icon={<Calendar className="w-[clamp(12px,3cqw,14px)] h-[clamp(12px,3cqw,14px)]" aria-hidden="true" />}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
