import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const PromotionBanner: FC = () => {
  const { t } = useTranslation('common');

  return (
    <section className='bg-accent-700 py-12 text-white md:py-14'>
      <div className='container mx-auto px-4'>
        <div className='flex flex-col items-start justify-between gap-6 md:flex-row md:items-center'>
          <div className='max-w-2xl'>
            <p className='text-xs font-semibold uppercase tracking-wide text-accent-100'>
              {t('promotion.badge', 'Citizen service')}
            </p>
            <h2 className='mt-2 text-2xl font-bold text-white md:text-3xl'>
              {t('promotion.philsysTitle')}
            </h2>
            <p className='mt-2 text-sm leading-relaxed text-accent-50 md:text-base'>
              {t('promotion.philsysDescription')}
            </p>
          </div>
          <div className='shrink-0'>
            <Link
              to='https://philsys.gov.ph/registration-process'
              target='_blank'
              rel='noreferrer'
            >
              <Button
                className='bg-white text-accent-800 hover:bg-gray-50'
                size='lg'
              >
                {t('promotion.registerNow')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionBanner;
