import Header from '@/components/layout/header';
import Gad7Test from '@/components/gad-7-test';
import {getTranslations} from 'next-intl/server';

export default async function Gad7TestPage({params: {locale}}: {params: {locale: string}}) {
  const t = await getTranslations({locale, namespace: 'Gad7Test'});
  
  const questions = [
    { question: t('q1') },
    { question: t('q2') },
    { question: t('q3') },
    { question: t('q4') },
    { question: t('q5') },
    { question: t('q6') },
    { question: t('q7') },
  ];

  const options = [t('option1'), t('option2'), t('option3'), t('option4')];

  const results = {
    minimal: {
      level: t('minimalLevel'),
      message: t('minimalMessage'),
    },
    mild: {
      level: t('mildLevel'),
      message: t('mildMessage'),
    },
    moderate: {
      level: t('moderateLevel'),
      message: t('moderateMessage'),
    },
    severe: {
      level: t('severeLevel'),
      message: t('severeMessage'),
    },
  };
  
  return (
    <>
      <Header />
      <main className="flex-1">
        <Gad7Test questions={questions} options={options} results={results} />
      </main>
    </>
  );
}
