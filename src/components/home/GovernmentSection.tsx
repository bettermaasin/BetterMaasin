import { FC, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRightIcon, Building2Icon, HouseIcon } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

const IconBadge: FC<{ children: ReactNode }> = ({ children }) => (
  <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600'>
    {children}
  </div>
);

const GovernmentSection: FC = () => {
  const { t } = useTranslation('common');

  const offices = [
    {
      id: 'city',
      title: t('government.city'),
      description: t('government.cityDescription'),
      link: '/government/executive',
      icon: <Building2Icon className='h-6 w-6' aria-hidden='true' />,
    },
    {
      id: 'barangay',
      title: t('government.barangays'),
      description: t('government.barangaysDescription'),
      link: '/government/barangays',
      icon: <HouseIcon className='h-6 w-6' aria-hidden='true' />,
    },
  ];

  return (
    <section className='bg-white py-12 md:py-16'>
      <div className='container mx-auto px-4'>
        <div className='mx-auto mb-10 max-w-2xl text-center'>
          <h2 className='text-2xl font-bold text-gray-900 md:text-3xl'>
            {t('government.title')}
          </h2>
          <p className='mt-3 text-base leading-relaxed text-gray-600'>
            {t('government.description')}
          </p>
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          {offices.map(office => (
            <Card key={office.id} hoverable className='h-full text-center'>
              <CardContent className='flex h-full flex-col p-6 md:p-8'>
                <IconBadge>{office.icon}</IconBadge>
                <h3 className='text-lg font-semibold text-gray-900'>
                  {office.title}
                </h3>
                <p className='mt-2 flex-1 text-sm leading-relaxed text-gray-600'>
                  {office.description}
                </p>
                <Link
                  to={office.link}
                  className='mt-5 inline-flex items-center justify-center gap-1 text-sm font-medium text-primary-600 transition-colors hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2'
                >
                  {t('government.learnMore', 'Learn More')}
                  <ArrowRightIcon className='h-4 w-4' aria-hidden='true' />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GovernmentSection;
