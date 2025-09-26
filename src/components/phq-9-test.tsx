'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, RotateCw } from 'lucide-react';
import Link from 'next/link';
import CounselorConnect from './counselor-connect';

const questions = [
  {
    question: "Little interest or pleasure in doing things",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Feeling down, depressed, or hopeless",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Trouble falling or staying asleep, or sleeping too much",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Feeling tired or having little energy",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Poor appetite or overeating",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Trouble concentrating on things, such as reading the newspaper or watching television",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Thoughts that you would be better off dead or of hurting yourself in some way",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
];

const difficultyQuestion = {
  question: "If you checked off any problems, how difficult have these problems made it for you to do your work, take care of things at home, or get along with other people?",
  options: ["Not difficult at all", "Somewhat difficult", "Very difficult", "Extremely difficult"],
};

export default function Phq9Test() {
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
    answers.forEach((answerIndex, questionIndex) => {
      totalScore += questions[questionIndex].score[answerIndex];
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
    if (score <= 4) return { level: "Minimal depression", message: "Your score suggests you may have minimal or no signs of depression. Monitoring is sufficient." };
    if (score <= 9) return { level: "Mild depression", message: "Your score suggests you may have mild depression. It could be helpful to use self-help resources and re-evaluate in a few weeks." };
    if (score <= 14) return { level: "Moderate depression", message: "Your score suggests you may have moderate depression. It is advisable to consult with a healthcare professional." };
    if (score <= 19) return { level: "Moderately severe depression", message: "Your score suggests you may have moderately severe depression. A professional consultation is strongly recommended." };
    return { level: "Severe depression", message: "Your score suggests you may have severe depression. It is highly recommended to seek professional help immediately." };
  };

  const progress = (currentQuestion / (questions.length + 1)) * 100;

  if (showResults) {
    const result = getResult();
    return (
      <div className="container mx-auto py-12 px-4 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold font-headline">PHQ-9 Screening Results</CardTitle>
            <CardDescription>This is not a diagnosis. It is a tool to help you understand your emotional well-being.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center bg-muted p-6 rounded-lg">
              <p className="text-lg font-semibold">{result.level}</p>
              <p className="text-4xl font-bold my-2">{score} / {questions.length * 3}</p>
            </div>
            <p className="text-muted-foreground">{result.message}</p>
            <p className="text-xs text-muted-foreground italic">Developed by Drs. Robert L. Spitzer, Janet B.W. Williams, Kurt Kroenke and colleagues, with an educational grant from Pfizer Inc. No permission required to reproduce, translate, display or distribute.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={restartTest} variant="outline" className="w-full">
                <RotateCw className="mr-2" />
                Retake Test
              </Button>
              <Button asChild className="w-full">
                <Link href="/screening-test">
                  <ArrowLeft className="mr-2" />
                  Back to All Tests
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
            <h2 className="text-2xl font-bold font-headline text-primary-foreground">PHQ-9 Depression Test</h2>
            <p className="text-sm text-muted-foreground">Question {currentQuestion + 1} of {questions.length + 1}</p>
        </div>
        <Progress value={progress} className="w-full" />
      </div>

      <Card>
        <CardHeader>
          <CardDescription>Over the last 2 weeks, how often have you been bothered by the following problems?</CardDescription>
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
              {questions[currentQuestion].options.map((option, index) => (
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
            Next
          </Button>
        ) : (
          <Button onClick={handleSeeResults} disabled={difficultyAnswer === undefined}>
            See Results
          </Button>
        )}
      </div>
    </div>
  );
}
