'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, RotateCw } from 'lucide-react';
import Link from 'next/link';

const questions = [
  {
    question: "Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by trouble relaxing?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
  },
];

export default function ScreeningTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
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
      calculateScore();
      setShowResults(true);
    }
  };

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
    setScore(0);
    setShowResults(false);
  };
  
  const getResult = () => {
    if (score <= 4) {
      return {
        level: "Low Distress",
        message: "Your responses suggest a low level of emotional distress. It's great that you're taking proactive steps for your mental well-being. Continue to practice self-care.",
      };
    } else if (score <= 9) {
      return {
        level: "Mild to Moderate Distress",
        message: "Your responses suggest you may be experiencing some mild to moderate emotional distress. It might be helpful to explore some of the resources on our site, like mindfulness exercises or stress-reduction techniques.",
      };
    } else {
      return {
        level: "Moderate to Severe Distress",
        message: "Your responses suggest you may be experiencing significant emotional distress. It could be beneficial to speak with a mental health professional. Please consider reaching out to campus counseling services or a healthcare provider.",
      };
    }
  };

  const progress = (currentQuestion / questions.length) * 100;

  if (showResults) {
    const result = getResult();
    return (
      <div className="container mx-auto py-12 px-4 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold font-headline">Screening Results</CardTitle>
            <CardDescription>This is not a diagnosis. It is a tool to help you understand your emotional well-being.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center bg-muted p-6 rounded-lg">
              <p className="text-lg font-semibold">{result.level}</p>
              <p className="text-4xl font-bold my-2">{score} / {questions.length * 3}</p>
            </div>
            <p className="text-muted-foreground">{result.message}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={restartTest} variant="outline" className="w-full">
                <RotateCw className="mr-2" />
                Retake Test
              </Button>
              <Button asChild className="w-full">
                <Link href="/">
                  <ArrowLeft className="mr-2" />
                  Back to Resources
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4 max-w-2xl">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold font-headline text-primary-foreground">Mental Wellness Screening</h2>
            <p className="text-sm text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</p>
        </div>
        <Progress value={progress} className="w-full" />
      </div>

      <Card>
        <CardContent className="pt-6">
          <p className="font-semibold text-lg mb-6">{questions[currentQuestion].question}</p>
          <RadioGroup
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
        </CardContent>
      </Card>
      
      <div className="mt-8 flex justify-end">
        <Button onClick={handleNext} disabled={answers[currentQuestion] === undefined}>
          {currentQuestion < questions.length - 1 ? "Next" : "See Results"}
        </Button>
      </div>
    </div>
  );
}
