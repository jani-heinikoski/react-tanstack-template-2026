import { useTranslation } from 'react-i18next';

export function AboutPageContent() {
  const { t } = useTranslation();
  return <>{t('about_greeting')}</>;
}
