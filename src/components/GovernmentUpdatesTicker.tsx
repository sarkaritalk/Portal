import React from 'react';
import { ArrowUpRight, BellRing, Clock3 } from 'lucide-react';
import { ServiceArticle } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface GovernmentUpdatesTickerProps {
  articles: ServiceArticle[];
  onNavigate: (tab: string, param?: string) => void;
}

type TickerLink = {
  id: string;
  categoryHi: string;
  categoryEn: string;
  titleHi: string;
  titleEn: string;
  url: string;
  deadlinePrompt?: boolean;
};

const OFFICIAL_LINKS: TickerLink[] = [
  {
    id: 'pib',
    categoryHi: 'सरकारी घोषणाएँ',
    categoryEn: 'Government Updates',
    titleHi: 'भारत सरकार की नवीनतम प्रेस विज्ञप्तियाँ',
    titleEn: 'Latest Government of India press releases',
    url: 'https://www.pib.gov.in/ViewRss.aspx?lang=1&reg=1',
  },
  {
    id: 'ncs',
    categoryHi: 'सरकारी नौकरियाँ',
    categoryEn: 'Government Jobs',
    titleHi: 'नेशनल करियर सर्विस पर सरकारी नौकरी की रिक्तियाँ',
    titleEn: 'Government job vacancies — National Career Service',
    url: 'https://www.ncs.gov.in/pages/govt-job-vacancies.aspx',
    deadlinePrompt: true,
  },
  {
    id: 'employment-news',
    categoryHi: 'रोज़गार समाचार',
    categoryEn: 'Employment News',
    titleHi: 'केंद्र और राज्य सरकार की नौकरियाँ — रोज़गार समाचार',
    titleEn: 'Central and State Government vacancies — Employment News',
    url: 'https://employmentnews.gov.in/',
    deadlinePrompt: true,
  },
  {
    id: 'upsc',
    categoryHi: 'भर्ती और परीक्षाएँ',
    categoryEn: 'Recruitment & Exams',
    titleHi: 'UPSC की सक्रिय परीक्षाएँ और आवेदन सूचनाएँ',
    titleEn: 'UPSC active examinations and application notices',
    url: 'https://www.upsc.gov.in/active-examinations/',
    deadlinePrompt: true,
  },
  {
    id: 'bpsc',
    categoryHi: 'बिहार भर्ती',
    categoryEn: 'Bihar Recruitment',
    titleHi: 'BPSC की भर्ती सूचनाएँ',
    titleEn: 'BPSC recruitment notices',
    url: 'https://bpsc.bihar.gov.in/recruitment/',
    deadlinePrompt: true,
  },
  {
    id: 'bssc',
    categoryHi: 'बिहार भर्ती',
    categoryEn: 'Bihar Recruitment',
    titleHi: 'BSSC की आधिकारिक सूचनाएँ और विज्ञापन',
    titleEn: 'BSSC official notices and advertisements',
    url: 'https://bssc.bihar.gov.in/',
    deadlinePrompt: true,
  },
  {
    id: 'schemes',
    categoryHi: 'सरकारी योजनाएँ',
    categoryEn: 'Government Schemes',
    titleHi: 'केंद्र और राज्य सरकार की योजनाएँ खोजें — myScheme',
    titleEn: 'Find Central and State Government schemes — myScheme',
    url: 'https://www.myscheme.gov.in/',
  },
];

export const GovernmentUpdatesTicker: React.FC<GovernmentUpdatesTickerProps> = ({ articles, onNavigate }) => {
  const { isHindi, isEnglish, pick } = useLanguage();

  const publishedGuides = [...articles]
    .filter(article => article.status === 'published' && article.statusVerification === 'verified')
    .sort((a, b) => new Date(b.verifiedDate).getTime() - new Date(a.verifiedDate).getTime())
    .slice(0, 4);

  const renderOfficialLinks = (copy = false) => OFFICIAL_LINKS.map(item => (
    <a
      key={`${copy ? 'copy-' : ''}${item.id}`}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={copy ? -1 : 0}
      className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.07] px-3 py-2 text-[11px] sm:text-xs font-semibold text-white/95 transition-colors hover:border-amber-300/60 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300"
    >
      <span className="text-amber-300">{pick(item.categoryHi, item.categoryEn, `${item.categoryHi} • ${item.categoryEn}`)}</span>
      <span className="text-white/90">{pick(item.titleHi, item.titleEn, `${item.titleHi} • ${item.titleEn}`)}</span>
      {item.deadlinePrompt && (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2 py-1 text-[10px] font-black text-slate-950">
          <Clock3 className="h-3 w-3" />
          {pick('अंतिम तिथि देखें', 'Check Last Date', 'अंतिम तिथि देखें / Check Last Date')}
        </span>
      )}
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300" />
    </a>
  ));

  const renderGuides = (copy = false) => publishedGuides.map(article => (
    <button
      key={`${copy ? 'copy-' : ''}${article.id}`}
      type="button"
      tabIndex={copy ? -1 : 0}
      onClick={() => onNavigate('article', article.slug)}
      className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-2 text-[11px] sm:text-xs font-semibold text-white/95 transition-colors hover:border-sky-200/60 hover:bg-sky-300/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-200"
    >
      <span className="rounded-full bg-sky-200/15 px-2 py-1 text-[10px] font-black uppercase tracking-wide text-sky-200">
        {pick('सत्यापित गाइड', 'Verified Guide', 'सत्यापित गाइड • Verified')}
      </span>
      <span>{isHindi ? article.titleHi : isEnglish ? article.titleEn : `${article.titleHi} • ${article.titleEn}`}</span>
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-sky-200" />
    </button>
  ));

  return (
    <section
      aria-label={pick('सरकारी अपडेट और आधिकारिक सूचनाएँ', 'Government updates and official notices')}
      className="w-full overflow-hidden rounded-2xl border border-white/20 bg-slate-950/65 shadow-lg shadow-slate-950/20 backdrop-blur-md"
    >
      <div className="flex min-h-[58px] items-stretch">
        <div className="z-10 flex shrink-0 items-center gap-2 border-r border-white/15 bg-gradient-to-br from-red-600 to-red-700 px-3 sm:px-4">
          <BellRing className="h-4 w-4 shrink-0 text-white" />
          <span className="max-w-[92px] text-[10px] sm:max-w-none sm:text-xs font-black leading-tight tracking-wide text-white">
            {pick('सरकारी अपडेट', 'GOVT UPDATES', 'सरकारी अपडेट • GOVT UPDATES')}
          </span>
        </div>

        <div className="government-ticker__viewport flex min-w-0 flex-1 items-center overflow-hidden">
          <div className="government-ticker__track flex w-max shrink-0 items-center gap-3 py-2.5 pl-3">
            <div className="flex shrink-0 items-center gap-3">
              {renderOfficialLinks()}
              {renderGuides()}
            </div>
            <div className="flex shrink-0 items-center gap-3" aria-hidden="true">
              {renderOfficialLinks(true)}
              {renderGuides(true)}
            </div>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 px-3 py-1.5 text-[10px] leading-relaxed text-slate-300 sm:px-4">
        {pick(
          'आवेदन की स्थिति और अंतिम तिथि हमेशा संबंधित आधिकारिक पोर्टल पर जाँचें। सरकारी TALK एक स्वतंत्र सूचना पोर्टल है।',
          'Always verify application status and closing dates on the relevant official portal. SARKARI TALK is an independent information portal.',
          'आधिकारिक पोर्टल पर अंतिम तिथि जाँचें • Verify deadlines on official portals'
        )}
      </p>
    </section>
  );
};
