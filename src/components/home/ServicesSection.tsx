import { FC } from 'react';
import { ArrowRightIcon, ConstructionIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ServicesSection: FC = () => {
  const { t } = useTranslation('common');

  return (
    <section className='bg-white py-12 md:py-16'>
      <div className='container mx-auto px-4'>
        <div className='mx-auto max-w-3xl rounded-2xl border border-amber-200 bg-amber-50/70 p-6 text-center md:p-10'>
          <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700'>
            <ConstructionIcon className='h-6 w-6' aria-hidden='true' />
          </div>
          <p className='inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800'>
            {t('comingSoon.badge')}
          </p>
          <h2 className='mt-4 text-2xl font-bold text-gray-900 md:text-3xl'>
            {t('comingSoon.heading')}
          </h2>
          <p className='mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-700 md:text-base'>
            {t('comingSoon.noteTitle')}
          </p>
          <p className='mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-gray-700 md:text-base'>
            {t('comingSoon.noteBody')}
          </p>
          <div className='mt-6'>
            <Link
              to='/services'
              className='inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2'
            >
              {t('navbar.services')}
              <ArrowRightIcon className='h-4 w-4' aria-hidden='true' />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
