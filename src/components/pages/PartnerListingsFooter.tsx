import { ArrowRight } from 'lucide-react';
import { SiteLink } from '../common/SiteLink';
import { partnerLinkStyle } from './PartnerListingRows';

export default function PartnerListingsFooter({ isEnglish }: { isEnglish: boolean }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
      <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
        <sup>1</sup>{' '}{isEnglish
          ? 'See each official listing for partner status and service scope.'
          : '各品牌的合作身分與服務範圍，以原廠頁面所列資料為準。'}
      </p>
      <SiteLink to="/contact/" className={partnerLinkStyle}>
        {isEnglish ? 'Contact EudTech' : '聯絡 EudTech'}
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </SiteLink>
    </div>
  );
}
