import { FC, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CrossIcon,
  FlameIcon,
  PhoneIcon,
  ShieldIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import hotlinesData from '../../data/hotlines/hotlines.json';

interface Hotline {
  name: string;
  category: string;
  numbers: string[];
  description?: string;
}

const findHotlineByText = (list: Hotline[], text: string): Hotline | null =>
  list.find(hotline => {
    const haystack =
      hotline.name +
      ' ' +
      (hotline.description || '') +
      ' ' +
      hotline.numbers.join(' ');
    return haystack.toLowerCase().includes(text);
  }) ?? null;

const emergencyHotlines = hotlinesData.emergencyHotlines as Hotline[];
const disasterHotlines = hotlinesData.disasterHotlines as Hotline[];
const securityHotlines = hotlinesData.securityHotlines as Hotline[];

const pinned = [
  {
    label: 'Unified 911',
    icon: <AlertCircleIcon className='h-4 w-4' aria-hidden='true' />,
    hotline: findHotlineByText(emergencyHotlines, '911'),
  },
  {
    label: 'Police',
    icon: <ShieldIcon className='h-4 w-4' aria-hidden='true' />,
    hotline: findHotlineByText(securityHotlines, 'police'),
  },
  {
    label: 'Fire',
    icon: <FlameIcon className='h-4 w-4' aria-hidden='true' />,
    hotline: findHotlineByText(disasterHotlines, 'fire'),
  },
  {
    label: 'Disaster',
    icon: <TriangleAlertIcon className='h-4 w-4' aria-hidden='true' />,
    hotline: findHotlineByText(disasterHotlines, 'cdrrmo'),
  },
  {
    label: 'Medical',
    icon: <CrossIcon className='h-4 w-4' aria-hidden='true' />,
    hotline: findHotlineByText(emergencyHotlines, 'soym'),
  },
].filter(item => item.hotline) as {
  label: string;
  icon: ReactNode;
  hotline: Hotline;
}[];

const QuickHotlines: FC = () => {
  const { t } = useTranslation('common');

  return (
    <section className='bg-linear-to-r from-red-800 via-red-700 to-red-600 text-white'>
      <div className='relative h-1.5 overflow-hidden'>
        <span aria-hidden='true' className='transition-line' />
      </div>
      <div className='container mx-auto px-4 py-4 sm:py-6'>
        <div className='mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-4'>
          <h2 className='flex items-center gap-2 text-base font-semibold text-white md:text-lg'>
            <span className='flex h-7 w-7 items-center justify-center rounded-full bg-white/15'>
              <AlertCircleIcon
                className='h-4 w-4 text-white'
                aria-hidden='true'
              />
            </span>
            {t('emergency.title')}
          </h2>
          <Link
            to='/hotlines'
            className='inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/25 transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60'
          >
            {t('emergency.viewAll')}
            <ArrowRightIcon className='h-3.5 w-3.5' aria-hidden='true' />
          </Link>
        </div>

        <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5'>
          {pinned.map(item => (
            <a
              key={item.label}
              href={`tel:${item.hotline.numbers[0].replace(/\D/g, '')}`}
              aria-label={`Call ${item.label}: ${item.hotline.numbers[0]}`}
              className='flex min-h-11 items-center gap-3 rounded-lg border border-white/15 bg-white/10 px-3 py-2.5 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 lg:gap-2 lg:px-2.5 xl:gap-3 xl:px-3'
            >
              <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/15 text-white lg:h-8 lg:w-8 xl:h-9 xl:w-9'>
                {item.icon}
              </span>
              <div className='min-w-0 flex-1'>
                <p className='text-[11px] font-medium uppercase tracking-wide text-red-100'>
                  {item.label}
                </p>
                <p className='whitespace-nowrap text-sm font-semibold leading-tight text-white lg:text-[13px] xl:text-sm'>
                  {item.hotline.numbers[0]}
                </p>
                <p
                  className='truncate text-[11px] leading-snug text-red-100/85'
                  title={item.hotline.name}
                >
                  {item.hotline.name}
                </p>
              </div>
              <span className='inline-flex shrink-0 items-center gap-1 self-center whitespace-nowrap rounded-full bg-white px-2.5 py-1.5 text-[11px] font-semibold text-red-700 shadow-sm lg:px-2 xl:px-2.5'>
                <PhoneIcon className='h-3.5 w-3.5' aria-hidden='true' />
                <span className='lg:hidden'>Tap to call</span>
                <span className='hidden lg:inline'>Call</span>
              </span>
            </a>
          ))}
        </div>

        <p className='mt-3 text-xs text-red-100 sm:mt-4'>
          {t('emergency.quickNote')}
        </p>
      </div>
    </section>
  );
};

export default QuickHotlines;
