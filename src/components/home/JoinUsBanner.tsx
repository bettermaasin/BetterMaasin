import {
  ArrowRightIcon,
  HeartHandshakeIcon,
  MessageCircleIcon,
} from 'lucide-react';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const JoinUsBanner: FC = () => {
  const { t } = useTranslation('common');

  return (
    <section className='bg-linear-to-r from-primary-700 to-primary-600 py-12 text-white md:py-16'>
      <div className='container mx-auto px-4'>
        <div className='mx-auto max-w-3xl text-center'>
          <div className='mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/15'>
            <HeartHandshakeIcon
              className='h-6 w-6 text-white'
              aria-hidden='true'
            />
          </div>

          <h2 className='text-2xl font-bold leading-tight text-white md:text-3xl'>
            {t('joinUs.bannerTitle')}
          </h2>

          <p className='mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-blue-100 md:text-base'>
            {t('joinUs.bannerSubtitle')}
            <strong className='font-semibold text-white'>
              {' '}
              {t('joinUs.bannerHighlight')}
            </strong>
          </p>

          <div className='mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row'>
            <Link
              to='/join-us'
              className='inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-700'
            >
              {t('joinUs.joinMovement')}
              <ArrowRightIcon className='h-4 w-4' aria-hidden='true' />
            </Link>

            <span className='text-sm font-medium text-blue-200'>
              {t('joinUs.or')}
            </span>

            <a
              href='/redirect?to=discord'
              className='inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-700'
            >
              <MessageCircleIcon className='h-4 w-4' aria-hidden='true' />
              {t('joinUs.joinDiscord')}
            </a>
          </div>

          <p className='mt-6 text-sm text-blue-200'>{t('joinUs.features')}</p>
        </div>
      </div>
    </section>
  );
};

export default JoinUsBanner;
