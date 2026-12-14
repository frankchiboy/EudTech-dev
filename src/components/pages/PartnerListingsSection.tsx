import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import PartnerListingRows from './PartnerListingRows';
import PartnerListingsFooter from './PartnerListingsFooter';

export default function PartnerListingsSection({ isEnglish }: { isEnglish: boolean }) {
  const { hash } = useLocation();
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (hash !== '#official-partner-listings') return;
    section.current?.focus({ preventScroll: true });
    section.current?.scrollIntoView();
  }, [hash]);

  return (
    <section ref={section} id="official-partner-listings" tabIndex={-1} aria-labelledby="partners-heading"
      className="scroll-mt-28 border-y border-slate-200 bg-slate-50 py-12 dark:border-slate-800 dark:bg-slate-900/60 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-7 xl:grid-cols-[1fr_2.25fr] xl:gap-12">
          <div>
            <h2 id="partners-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {isEnglish ? 'Partners and official listings' : '合作品牌與原廠名錄'}<sup>1</sup>
            </h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
              {isEnglish ? 'Find EudTech’s Taiwan company profile in each vendor’s directory.' : '查閱各品牌官方名錄中的 EudTech 台灣公司資料。'}
            </p>
          </div>
          <PartnerListingRows isEnglish={isEnglish} />
        </div>
        <PartnerListingsFooter isEnglish={isEnglish} />
      </div>
    </section>
  );
}
