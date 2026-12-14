import { ArrowUpRight } from 'lucide-react';
import { officialPartners } from '../../data/officialPartners';

export const partnerLinkStyle = 'inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-cyan-800 underline underline-offset-4 hover:text-cyan-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:text-cyan-300 dark:hover:text-cyan-100 dark:focus-visible:outline-cyan-300';

export default function PartnerListingRows({ isEnglish }: { isEnglish: boolean }) {
  return (
    <ul role="list" className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-700 dark:border-slate-700">
      {officialPartners.map(({ brand, company, directory, zh, en, url }) => {
        const label = brand === 'Comino'
          ? isEnglish ? 'Comino partner directory' : 'Comino 原廠合作名錄'
          : `${directory} ${isEnglish ? 'company profile' : '公司資料'}`;

        return (
          <li key={brand} className="grid items-center gap-2 py-5 sm:grid-cols-[1fr_1.15fr_1.1fr] sm:gap-5">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{brand}</h3>
              <p className="mt-1 break-words text-xs leading-5 text-slate-600 dark:text-slate-300">{company}</p>
            </div>
            <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">{isEnglish ? en : zh}</p>
            <a href={url} target="_blank" rel="noopener noreferrer" className={partnerLinkStyle}>
              <span>{label}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
