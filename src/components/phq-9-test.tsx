
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, RotateCw } from 'lucide-react';
import {Link} from '@/navigation';
import CounselorConnect from './counselor-connect';
import { useTranslations } from 'next-intl';

const scoreValues = [0, 1, 2, 3];

type Question = { question: string };
type DifficultyQuestion = { question: string; options: string[] };
type Results = {
  minimal: { level: string; message: string; };
  mild: { level: string; message: string; };
  moderate: { level: string; message: string; };
  moderatelySevere: { level: string; message: string; };
  severe: { level: string; message: string; };
};

type Phq9TestProps = {
  questions: Question[];
  options: string[];
  difficultyQuestion: DifficultyQuestion;
  results: Results;
};

export default function Phq9Test({ questions, options, difficultyQuestion, results }: Phq9TestProps) {
  const t = useTranslations('Phq9Test');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [difficultyAnswer, setDifficultyAnswer] = useState<number | undefined>(undefined);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (answers[currentQuestion] === undefined) return;
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCurrentQuestion(currentQuestion + 1); // Move to difficulty question
    }
  };

  const handleSeeResults = () => {
    if (difficultyAnswer === undefined) return;
    calculateScore();
    setShowResults(true);
  }

  const calculateScore = () => {
    let totalScore = 0;
    answers.forEach((answerIndex) => {
      totalScore += scoreValues[answerIndex];
    });
    setScore(totalScore);
  };

  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setDifficultyAnswer(undefined);
    setScore(0);
    setShowResults(false);
  };
  
  const getResult = () => {
    if (score <= 4) return results.minimal;
    if (score <= 9) return results.mild;
    if (score <= 14) return results.moderate;
    if (score <= 19) return results.moderatelySevere;
    return results.severe;
  };

  const progress = (currentQuestion / (questions.length + 1)) * 100;

  if (showResults) {
    const result = getResult();
    return (
      <div className="container mx-auto py-12 px-4 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold font-headline">{t('resultsTitle')}</CardTitle>
            <CardDescription>{t('resultsDescription')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center bg-muted p-6 rounded-lg">
              <p className="text-lg font-semibold">{result.level}</p>
              <p className="text-4xl font-bold my-2">{score} / {questions.length * 3}</p>
            </div>
            <p className="text-muted-foreground">{result.message}</p>
            <p className="text-xs text-muted-foreground italic">{t('disclaimer')}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={restartTest} variant="outline" className="w-full">
                <RotateCw className="mr-2" />
                {t('retakeButton')}
              </Button>
              <Button asChild className="w-full">
                <Link href="/screening-test">
                  <ArrowLeft className="mr-2" />
                  {t('backToTestsButton')}
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <CounselorConnect />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4 max-w-2xl">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold font-headline text-primary-foreground">{t('testTitle')}</h2>
            <p className="text-sm text-muted-foreground">{t('questionProgress', { current: currentQuestion + 1, total: questions.length + 1 })}</p>
        </div>
        <Progress value={progress} className="w-full" />
      </div>

      <Card>
        <CardHeader>
          <CardDescription>{t('prompt')}</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
        {currentQuestion < questions.length ? (
          <>
            <p className="font-semibold text-lg mb-6">{questions[currentQuestion].question}</p>
            <RadioGroup
              key={currentQuestion}
              value={answers[currentQuestion]?.toString()}
              onValueChange={(value) => handleAnswer(parseInt(value))}
              className="space-y-4"
            >
              {options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3 border p-4 rounded-md has-[:checked]:bg-accent has-[:checked]:border-primary">
                  <RadioGroupItem value={index.toString()} id={`q${currentQuestion}-o${index}`} />
                  <Label htmlFor={`q${currentQuestion}-o${index}`} className="text-base flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </>
        ) : (
          <>
             <p className="font-semibold text-lg mb-6">{difficultyQuestion.question}</p>
             <RadioGroup
              key="difficulty"
              value={difficultyAnswer?.toString()}
              onValueChange={(value) => setDifficultyAnswer(parseInt(value))}
              className="space-y-4"
            >
              {difficultyQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3 border p-4 rounded-md has-[:checked]:bg-accent has-[:checked]:border-primary">
                  <RadioGroupItem value={index.toString()} id={`diff-o${index}`} />
                  <Label htmlFor={`diff-o${index}`} className="text-base flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </>
        )}
        </CardContent>
      </Card>
      
      <div className="mt-8 flex justify-end">
        {currentQuestion < questions.length ? (
          <Button onClick={handleNext} disabled={answers[currentQuestion] === undefined}>
            {t('nextButton')}
          </Button>
        ) : (
          <Button onClick={handleSeeResults} disabled={difficultyAnswer === undefined}>
            {t('seeResultsButton')}
          </Button>
        )}
      </div>
    </div>
  );
}
