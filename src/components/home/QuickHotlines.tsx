import { FC, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CrossIcon,
  FlameIcon,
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
      <div className='container mx-auto px-4 py-6'>
        <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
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
            <div
              key={item.label}
              className='flex items-center gap-3 rounded-lg border border-white/15 bg-white/10 p-3'
            >
              <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/15 text-white'>
                {item.icon}
              </span>
              <div className='min-w-0'>
                <p className='text-[10px] font-medium uppercase tracking-wide text-red-100'>
                  {item.label}
                </p>
                <a
                  href={`tel:${item.hotline.numbers[0].replace(/\D/g, '')}`}
                  className='block truncate text-sm font-semibold text-white hover:text-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60'
                >
                  {item.hotline.numbers[0]}
                </a>
                <p
                  className='truncate text-xs text-red-100'
                  title={item.hotline.name}
                >
                  {item.hotline.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className='mt-4 text-xs text-red-100'>{t('emergency.quickNote')}</p>
      </div>
    </section>
  );
};

export default QuickHotlines;
