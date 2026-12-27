import React, { useState } from 'react';
import { FAMILY_MESSAGE_BG_IMAGE_PATH, CEREMONY_COPY } from '../data/ceremonyData';
import {
  CornerAlpona,
  GoldenBrushFlourish,
  LeafFlourish,
  LotusDivider,
} from './CardOrnaments';
import { Reveal } from './Reveal';

export const FamilyMessageSection: React.FC = () => {
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY.familyMessage;

  return (
    <section
      id="family-message"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-b border-[#D98D1E]/30"
    >
      {/* Full-bleed 9:16 Rice Ceremony Invitation Background */}
      {!bgError ? (
        <img
          src={FAMILY_MESSAGE_BG_IMAGE_PATH}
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

      {/* Width-wise locked (px-[16.5cqw]); vertically balanced across the open ivory arch */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-evenly px-[13cqw] pt-[17.5cqh] pb-[20.5cqh]">
          {/* Heading */}
          <Reveal delay={0.05} className="text-center flex flex-col items-center">
            <p className="text-[clamp(11.5px,3cqw,13.5px)] font-semibold tracking-wider text-[#B52B1E] leading-tight">
              {copy.kicker}
            </p>
            <h2 className="mt-[0.3cqh] text-[clamp(1.2rem,5.2cqw,1.5rem)] font-bold text-[#B52B1E] leading-tight">
              {copy.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(76px,23cqw,108px)] h-auto mt-[0.35cqh]" />
            <p className="mt-[0.5cqh] text-[clamp(12px,3.2cqw,14.5px)] font-semibold text-[#6E4A35] leading-[1.45]">
              {copy.lead}
            </p>
          </Reveal>

          {/* Spacious Quote Card */}
          <Reveal delay={0.14} className="relative w-full bg-[#FFFBF2]/92 ceremonial-dotted-frame rounded-xl px-[4.6cqw] py-[2.8cqh] text-center shadow-[0_6px_18px_rgba(92,50,14,0.07)]">
            <CornerAlpona position="tl" className="absolute top-1 left-1 w-[4.4cqw] h-[4.4cqw] opacity-65" />
            <CornerAlpona position="tr" className="absolute top-1 right-1 w-[4.4cqw] h-[4.4cqw] opacity-65" />
            <CornerAlpona position="bl" className="absolute bottom-1 left-1 w-[4.4cqw] h-[4.4cqw] opacity-65" />
            <CornerAlpona position="br" className="absolute bottom-1 right-1 w-[4.4cqw] h-[4.4cqw] opacity-65" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center justify-center gap-1.5">
                <LeafFlourish className="w-[clamp(13px,3.6cqw,17px)] h-auto shrink-0" />
                <p className="text-[clamp(11px,2.9cqw,13px)] font-bold tracking-wider text-[#B52B1E]">
                  {copy.cardKicker}
                </p>
                <LeafFlourish flip className="w-[clamp(13px,3.6cqw,17px)] h-auto shrink-0" />
              </div>

              <h3 className="mt-[0.55cqh] font-serif text-[clamp(1.08rem,4.4cqw,1.3rem)] font-bold text-[#3B2114]">
                {copy.cardTitle}
              </h3>

              <div className="mt-[0.75cqh] h-[1.5px] w-[16cqw] bg-gradient-to-r from-transparent via-[#D98D1E] to-transparent" />

              <blockquote className="mt-[1.2cqh] text-[clamp(12px,3.2cqw,14.5px)] italic text-[#543220] leading-[1.64]">
                {copy.quote}
              </blockquote>

              <div className="mt-[1.5cqh] flex flex-col items-center">
                <p className="text-[clamp(11px,2.9cqw,13px)] font-medium text-[#6E4A35]">
                  {copy.signatureLabel}
                </p>
                <p className="text-[clamp(12.5px,3.3cqw,15px)] font-bold text-[#B52B1E]">
                  {copy.signature}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Residence Block */}
          <Reveal delay={0.22} className="w-full text-center flex flex-col items-center">
            <LotusDivider className="mb-[1cqh] w-full max-w-[56cqw]" />
            <p className="text-[clamp(11px,2.9cqw,13px)] font-bold tracking-[0.12em] text-[#B52B1E]">
              {copy.residenceLabel}
            </p>
            <p className="mt-[0.35cqh] text-[clamp(11.5px,3.05cqw,14px)] font-medium text-[#3B2114] leading-snug">
              {copy.residenceAddress}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
