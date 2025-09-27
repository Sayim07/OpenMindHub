import Header from '@/components/layout/header';
import Phq9Test from '@/components/phq-9-test';
import {getTranslations} from 'next-intl/server';


export default async function Phq9TestPage({params: {locale}}: {params: {locale: string}}) {
  const t = await getTranslations({locale, namespace: 'Phq9Test'});

  const questions = [
    { question: t('q1') },
    { question: t('q2') },
    { question: t('q3') },
    { question: t('q4') },
    { question: t('q5') },
    { question: t('q6') },
    { question: t('q7') },
    { question: t('q8') },
    { question: t('q9') },
  ];

  const difficultyQuestion = {
    question: t('difficultyQuestion'),
    options: [t('difficultyOption1'), t('difficultyOption2'), t('difficultyOption3'), t('difficultyOption4')],
  };

  const options = [t('option1'), t('option2'), t('option3'), t('option4')];

  const results = {
    minimal: { level: t('minimalLevel'), message: t('minimalMessage') },
    mild: { level: t('mildLevel'), message: t('mildMessage') },
    moderate: { level: t('moderateLevel'), message: t('moderateMessage') },
    moderatelySevere: { level: t('moderatelySevereLevel'), message: t('moderatelySevereMessage') },
    severe: { level: t('severeLevel'), message: t('severeMessage') },
  };

  return (
    <>
      <Header />
      <main className="flex-1">
        <Phq9Test questions={questions} options={options} difficultyQuestion={difficultyQuestion} results={results} />
      </main>
    </>
  );
}
