import { useTranslation } from 'react-i18next';

export function IndexPageContent() {
  const { t } = useTranslation();
  return <>{t('index_greeting')}</>;
}
