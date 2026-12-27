import React, { useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { FOOTER_BG_IMAGE_PATH, CEREMONY_COPY } from '../data/ceremonyData';
import {
  GoldenBrushFlourish,
  LotusDivider,
  RiceBowlCrest,
} from './CardOrnaments';
import { Watermark } from './watermark';
import { Reveal } from './Reveal';

export const FooterSection: React.FC = () => {
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY.footer;
  const heroCopy = CEREMONY_COPY.hero;

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-t border-[#D98D1E]/30 text-center">
      {/* Full-bleed 9:16 Rice Ceremony Closing Family Illustration */}
      {!bgError ? (
        <img
          src={FOOTER_BG_IMAGE_PATH}
          alt="Illustrated Bengali Rice Ceremony closing artwork showing parents and baby with kalash, payesh bowl, and brass diya"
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

      {/* Width-wise locked (px-[15cqw]); vertically balanced across the open ivory space */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-evenly px-[12cqw] pt-[20cqh] pb-[34.5cqh]">
          <Reveal delay={0.05} className="flex flex-col items-center">
            <RiceBowlCrest className="h-[clamp(28px,5.4cqh,42px)] w-auto" />
            <p className="mt-[0.5cqh] font-serif text-[clamp(1.6rem,7.8cqw,2.15rem)] font-bold text-[#B52B1E] leading-tight">
              {heroCopy.childName}
            </p>
            <p className="text-[clamp(12px,3.15cqw,14px)] font-bold text-[#A86A14]">
              {heroCopy.title}
            </p>
            <GoldenBrushFlourish className="w-[clamp(82px,25cqw,118px)] h-auto mt-[0.35cqh]" />
          </Reveal>

          <Reveal delay={0.14} className="flex flex-col items-center gap-[0.45cqh]">
            <p className="text-[clamp(12px,3.2cqw,14.5px)] font-semibold text-[#3B2114] leading-snug">
              {copy.blessing}
            </p>
            <p className="text-[clamp(12px,3.2cqw,14.5px)] font-bold text-[#B52B1E] leading-snug">
              {copy.hostLine}
            </p>
            <a
              href={copy.contactOneHref}
              className="text-[clamp(11.5px,3cqw,13.5px)] font-semibold text-[#6E4A35] hover:text-[#B52B1E] underline decoration-[#D98D1E]/70 underline-offset-2"
            >
              {copy.contactOneLabel}
            </a>
          </Reveal>

          <Reveal delay={0.22} className="w-full flex flex-col items-center gap-[1.4cqh]">
            <LotusDivider className="w-full max-w-[54cqw]" />

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#8E1A22] hover:bg-[#73141B] text-[#FFFBF2] border border-[#E5A93B]/80 px-[clamp(16px,4.6cqw,24px)] py-[clamp(6px,0.9cqh,8px)] text-[clamp(10.5px,2.8cqw,12.5px)] font-semibold tracking-wide shadow-sm transition-colors cursor-pointer"
            >
              <ChevronUp className="w-[clamp(11px,3cqw,13.5px)] h-[clamp(11px,3cqw,13.5px)] text-[#F7CE78]" aria-hidden="true" />
              <span>{copy.backToTop}</span>
            </button>
          </Reveal>

          <Reveal delay={0.3} className="w-full">
            <Watermark className="mt-1 pt-2" />
          </Reveal>
        </div>
      </div>
    </footer>
  );
};
