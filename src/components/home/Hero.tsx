import { FC } from 'react';
import {
  ArrowRightIcon,
  Building2Icon,
  LandmarkIcon,
  MapPinIcon,
  WavesIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import MeilisearchInstantSearch from '../search/MeilisearchInstantSearch';

const quickLinks = [
  {
    labelKey: 'navbar.government',
    fallback: 'Government',
    to: '/government',
    description: 'Officials, departments, and barangays',
    icon: Building2Icon,
  },
  {
    labelKey: 'navbar.tourism',
    fallback: 'Tourism',
    to: '/tourism',
    description: 'Places to visit and local highlights',
    icon: MapPinIcon,
  },
  {
    labelKey: 'navbar.statistics',
    fallback: 'Statistics',
    to: '/statistics',
    description: 'Local data and public projects',
    icon: WavesIcon,
  },
];

const Hero: FC = () => {
  const { t } = useTranslation('common');

  return (
    <section className='bg-linear-to-br from-primary-700 via-primary-600 to-primary-800 text-white md:bg-linear-to-r md:to-primary-700'>
      <div className='container mx-auto px-4 py-14 md:py-20'>
        <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-2'>
          {/* Left: title and search */}
          <div className='animate-fade-in'>
            <p className='mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-blue-100'>
              <LandmarkIcon className='h-3.5 w-3.5' aria-hidden='true' />
              {t('hero.badge', 'A community civic portal for Maasin City')}
            </p>
            <h1 className='mb-4 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl'>
              {t('hero.title')}
            </h1>
            <p className='mb-8 max-w-xl text-base leading-relaxed text-blue-100 md:text-lg'>
              {t('hero.subtitle')}
            </p>
            <div className='max-w-2xl'>
              <MeilisearchInstantSearch />
            </div>
          </div>

          {/* Right: quick links */}
          <div className='rounded-2xl border border-white/15 bg-white/10 p-5 shadow-sm backdrop-blur-xs md:p-6'>
            <h2 className='text-lg font-semibold text-white'>
              {t('hero.exploreTitle', 'Explore Maasin')}
            </h2>
            <p className='mt-1 text-sm text-blue-100'>
              {t(
                'hero.exploreDescription',
                'Find public information, services, and local data.'
              )}
            </p>
            <div className='mt-5 space-y-3'>
              {quickLinks.map(link => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className='group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60'
                  >
                    <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white'>
                      <Icon className='h-5 w-5' aria-hidden='true' />
                    </span>
                    <span className='min-w-0 flex-1'>
                      <span className='block text-sm font-medium text-white'>
                        {t(link.labelKey, link.fallback)}
                      </span>
                      <span className='block text-sm text-blue-100'>
                        {link.description}
                      </span>
                    </span>
                    <ArrowRightIcon
                      className='h-4 w-4 shrink-0 text-blue-200 transition-transform group-hover:translate-x-0.5'
                      aria-hidden='true'
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
