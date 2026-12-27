import React, { useState } from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  GOOGLE_MAPS_URL,
  VENUE_BG_IMAGE_PATH,
  CEREMONY_COPY,
} from '../data/ceremonyData';
import {
  CornerAlpona,
  GoldenBrushFlourish,
  ScallopedActionButton,
  VenueMapIllustration,
} from './CardOrnaments';
import venueEntranceImg from '../assets/background-images/bengali_venue_entrance_1797084070388.jpg';

export const VenueSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const [bgError, setBgError] = useState(false);
  const copy = CEREMONY_COPY.venue;
  const contact = CEREMONY_COPY.footer;

  return (
    <section
      id="venue"
      className="relative aspect-[9/16] w-full overflow-hidden bg-[#FFF8EB] border-b border-[#D98D1E]/30"
    >
      {/* Full-bleed 9:16 Rice Ceremony Venue Background */}
      {!bgError ? (
        <img
          src={VENUE_BG_IMAGE_PATH}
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
        <div className="h-full w-full flex flex-col items-center justify-evenly px-[11cqw] pt-[22.5cqh] pb-[28cqh]">
          {/* Heading */}
          <Reveal delay={0.05} className="text-center flex flex-col items-center">
            <p className="text-[clamp(11px,2.9cqw,13px)] font-semibold tracking-wider text-[#B52B1E] leading-tight">
              {copy.kicker}
            </p>
            <h2 className="mt-[0.25cqh] text-[clamp(1.15rem,4.9cqw,1.42rem)] font-bold text-[#B52B1E] leading-tight">
              {copy.heading}
            </h2>
            <GoldenBrushFlourish className="w-[clamp(74px,22cqw,102px)] h-auto mt-[0.25cqh]" />
            <p className="mt-[0.35cqh] text-[clamp(11px,2.9cqw,13px)] text-[#6E4A35]">
              {copy.lead}
            </p>
          </Reveal>

          {/* Venue Card */}
          <div className="relative w-full bg-[#FFFBF2]/92 ceremonial-dotted-frame rounded-xl px-[4cqw] py-[2cqh] shadow-[0_6px_18px_rgba(92,50,14,0.07)]">
            <CornerAlpona position="tl" className="absolute top-1 left-1 w-[4.2cqw] h-[4.2cqw] opacity-65" />
            <CornerAlpona position="tr" className="absolute top-1 right-1 w-[4.2cqw] h-[4.2cqw] opacity-65" />
            <CornerAlpona position="bl" className="absolute bottom-1 left-1 w-[4.2cqw] h-[4.2cqw] opacity-65" />
            <CornerAlpona position="br" className="absolute bottom-1 right-1 w-[4.2cqw] h-[4.2cqw] opacity-65" />

            <div className="relative z-10 flex flex-col items-center">
              <Reveal delay={0.14} className="w-full">
                <figure className="w-full rounded-lg border-2 border-[#D98D1E] bg-[#FFFDF8] p-[0.7cqw]">
                  <div className="rounded-md overflow-hidden bg-[#F5E6CB]">
                    {!imgError ? (
                      <img
                        src={venueEntranceImg}
                        alt="শিবম ম্যারেজ হল, রবীন্দ্র নগর, দুর্গাপুর–১২"
                        loading="lazy" decoding="async" referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-[15.5cqh] object-cover object-center"
                      />
                    ) : (
                      <VenueMapIllustration />
                    )}
                  </div>
                </figure>
              </Reveal>

              <Reveal delay={0.22} className="mt-[1cqh] w-full text-center flex flex-col items-center">
                <p className="text-[clamp(10.5px,2.75cqw,12px)] font-bold tracking-[0.14em] text-[#A86A14]">
                  {copy.badgeLabel}
                </p>
                <h3 className="mt-[0.2cqh] font-serif text-[clamp(1.08rem,4.4cqw,1.3rem)] font-bold text-[#B52B1E] leading-snug">
                  {copy.hallName}
                </h3>

                <p className="mt-[0.4cqh] inline-flex items-start justify-center gap-1.5 text-center text-[clamp(11.5px,3.05cqw,13.5px)] font-medium text-[#3B2114] leading-snug">
                  <MapPin
                    className="w-[clamp(11px,3cqw,13.5px)] h-[clamp(11px,3cqw,13.5px)] text-[#B52B1E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{copy.addressFull}</span>
                </p>
              </Reveal>

              <Reveal delay={0.28} className="mt-[1.1cqh] w-full flex justify-center">
                <ScallopedActionButton
                  href={GOOGLE_MAPS_URL}
                  label={copy.openMaps}
                  icon={<ExternalLink className="w-[clamp(12px,3cqw,14px)] h-[clamp(12px,3cqw,14px)]" aria-hidden="true" />}
                />
              </Reveal>
            </div>
          </div>

          {/* Residence & Contact */}
          <div className="w-full text-center flex flex-col items-center gap-[0.45cqh]">
            <p className="text-[clamp(11px,2.9cqw,12.5px)] font-bold tracking-[0.1em] text-[#B52B1E]">
              {copy.residenceTitle}
            </p>
            <p className="text-[clamp(11.5px,3cqw,13.5px)] font-medium text-[#3B2114] leading-snug">
              {copy.residenceFull}
            </p>
            <a
              href={contact.contactOneHref}
              className="mt-[0.25cqh] inline-flex items-center gap-1.5 text-[clamp(12.5px,3.3cqw,15px)] font-bold text-[#B52B1E] hover:text-[#932016] transition-colors underline decoration-[#D98D1E]/75 underline-offset-3"
            >
              <Phone className="w-[clamp(11px,2.9cqw,13px)] h-[clamp(11px,2.9cqw,13px)] text-[#B52B1E] shrink-0" aria-hidden="true" />
              <span>{contact.contactOneLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
