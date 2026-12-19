import { useState, useEffect, FC } from 'react';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardHeader, CardContent } from '../ui/Card';
import { WeatherData, ForexRate } from '../../types';
import { useTranslation } from 'react-i18next';
import { fetchWeatherData } from '../../lib/weather';
import { fetchForexData } from '../../lib/forex';
import HolidaysWidget from './HolidaysWidget';
import MaasinMapWidget from './MaasinMapWidget';

const InfoWidgets: FC = () => {
  const { t } = useTranslation('common');
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [forexRates, setForexRates] = useState<ForexRate[]>([]);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(true);
  const [isLoadingForex, setIsLoadingForex] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [forexError, setForexError] = useState<string | null>(null);

  // Function to get weather icon component
  const getWeatherIcon = (iconName: string, className = 'h-8 w-8') => {
    const Icon = LucideIcons[iconName as keyof typeof LucideIcons] as
      | LucideIcon
      | undefined;
    return Icon ? <Icon className={className} aria-hidden='true' /> : null;
  };

  // Fetch weather data
  useEffect(() => {
    const getWeatherData = async () => {
      try {
        setIsLoadingWeather(true);
        setWeatherError(null);

        const transformedData = await fetchWeatherData();
        setWeatherData(transformedData);
      } catch (error) {
        console.error('Error fetching weather data:', error);
        setWeatherError(
          error instanceof Error
            ? error.message
            : 'Failed to fetch weather data'
        );
      } finally {
        setIsLoadingWeather(false);
      }
    };

    getWeatherData();
  }, []);

  // Fetch forex data
  useEffect(() => {
    const getForexData = async () => {
      try {
        setIsLoadingForex(true);
        setForexError(null);

        // Get forex data for the top 6 currencies
        const transformedData = await fetchForexData([
          'USD',
          'EUR',
          'JPY',
          'GBP',
          'AUD',
          'SGD',
        ]);
        setForexRates(transformedData);
      } catch (error) {
        console.error('Error fetching forex data:', error);
        setForexError(
          error instanceof Error ? error.message : 'Failed to fetch forex data'
        );
      } finally {
        setIsLoadingForex(false);
      }
    };

    getForexData();
  }, []);

  return (
    <section className='bg-gray-50 py-12 md:py-16'>
      <div className='container mx-auto px-4'>
        <div className='mx-auto mb-10 max-w-2xl text-center'>
          <h2 className='text-2xl font-bold text-gray-900 md:text-3xl'>
            {t('data.title')}
          </h2>
          <p className='mt-3 text-base leading-relaxed text-gray-600'>
            {t('data.description')}
          </p>
        </div>
        <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
          {/* Weather Widget */}
          <Card>
            <CardHeader className='bg-primary-50/70'>
              <h3 className='flex items-center text-lg font-semibold text-gray-900'>
                <LucideIcons.Cloud
                  className='mr-2 h-5 w-5 text-primary-600'
                  aria-hidden='true'
                />
                {t('weather.title')}
              </h3>
            </CardHeader>
            <CardContent className='@container'>
              {isLoadingWeather ? (
                <div className='flex h-40 items-center justify-center'>
                  <LucideIcons.Loader
                    className='h-7 w-7 animate-spin text-primary-600'
                    aria-hidden='true'
                  />
                </div>
              ) : weatherError ? (
                <div className='rounded-lg border border-red-100 bg-red-50 p-4 text-center text-sm text-red-700'>
                  <LucideIcons.AlertCircle
                    className='mx-auto mb-2 h-6 w-6'
                    aria-hidden='true'
                  />
                  <p>{weatherError}</p>
                </div>
              ) : (
                <div
                  className={`grid gap-4 ${
                    weatherData.length > 1
                      ? 'grid-cols-1 @md:grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {weatherData.map(location => (
                    <div
                      key={location.location}
                      className='rounded-xl border border-gray-200 bg-white p-5'
                    >
                      <div className='flex items-start justify-between gap-4'>
                        <div>
                          <p className='text-base font-semibold text-gray-900'>
                            {location.location}
                          </p>
                          <p className='text-sm capitalize text-gray-600'>
                            {location.condition}
                          </p>
                        </div>
                        <div className='text-primary-500'>
                          {getWeatherIcon(location.icon, 'h-10 w-10')}
                        </div>
                      </div>
                      <div className='mt-2 flex items-baseline'>
                        <span className='text-4xl font-bold text-gray-900'>
                          {location.temperature}°
                        </span>
                        <span className='ml-1 text-lg text-gray-500'>C</span>
                      </div>
                      <div className='mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600'>
                        <span className='inline-flex items-center gap-1.5'>
                          <LucideIcons.Droplets
                            className='h-3.5 w-3.5 text-primary-500'
                            aria-hidden='true'
                          />
                          {location.humidity}% humidity
                        </span>
                        <span className='inline-flex items-center gap-1.5'>
                          <LucideIcons.Wind
                            className='h-3.5 w-3.5 text-primary-500'
                            aria-hidden='true'
                          />
                          {Math.round(location.windSpeed * 3.6)} km/h wind
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className='mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 text-sm'>
                <p className='text-gray-500'>
                  Weather data provided by{' '}
                  <a
                    href='https://openweathermap.org/'
                    className='text-gray-700 underline decoration-gray-300 underline-offset-2 hover:text-gray-900'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    OpenWeather
                  </a>
                </p>
                <Link
                  to='/data/weather'
                  className='font-medium text-primary-600 hover:text-primary-700 hover:underline'
                >
                  Detailed Forecast
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Forex Widget */}
          <Card>
            <CardHeader className='bg-primary-50/70'>
              <h3 className='flex items-center text-lg font-semibold text-gray-900'>
                <LucideIcons.BarChart3
                  className='mr-2 h-5 w-5 text-primary-600'
                  aria-hidden='true'
                />
                {t('forex.title')}
              </h3>
            </CardHeader>
            <CardContent>
              <div className='overflow-x-auto'>
                <table className='min-w-full divide-y divide-gray-200'>
                  <thead>
                    <tr>
                      <th className='px-3 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'>
                        Currency
                      </th>
                      <th className='px-3 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500'>
                        ₱ Rate
                      </th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-gray-100 bg-white'>
                    {isLoadingForex ? (
                      <tr>
                        <td colSpan={2} className='px-3 py-8 text-center'>
                          <LucideIcons.Loader
                            className='mx-auto h-6 w-6 animate-spin text-primary-600'
                            aria-hidden='true'
                          />
                        </td>
                      </tr>
                    ) : forexError ? (
                      <tr>
                        <td
                          colSpan={2}
                          className='px-3 py-4 text-center text-sm text-red-700'
                        >
                          <LucideIcons.AlertCircle
                            className='mx-auto mb-2 h-6 w-6'
                            aria-hidden='true'
                          />
                          <p>{forexError}</p>
                        </td>
                      </tr>
                    ) : forexRates.length === 0 ? (
                      <tr>
                        <td
                          colSpan={2}
                          className='px-3 py-4 text-center text-sm text-gray-600'
                        >
                          No forex data available
                        </td>
                      </tr>
                    ) : (
                      forexRates.map(rate => (
                        <tr key={rate.code} className='hover:bg-gray-50'>
                          <td className='whitespace-nowrap px-3 py-2.5'>
                            <div className='flex items-center gap-2'>
                              <span className='font-medium text-gray-900'>
                                {rate.code}
                              </span>
                              <span className='text-sm text-gray-500'>
                                {rate.currency}
                              </span>
                            </div>
                          </td>
                          <td className='whitespace-nowrap px-3 py-2.5 text-right text-sm font-medium text-gray-900'>
                            ₱{rate.rate.toFixed(2)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              <div className='mt-4 border-t border-gray-100 pt-4 text-right'>
                <Link
                  to='/data/forex'
                  className='text-sm font-medium text-primary-600 hover:text-primary-700 hover:underline'
                >
                  More Currencies
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className='mt-6'>
          <HolidaysWidget />
        </div>
        <div className='mt-6'>
          <MaasinMapWidget />
        </div>
      </div>
    </section>
  );
};

export default InfoWidgets;
