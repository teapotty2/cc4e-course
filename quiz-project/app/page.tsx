'use client';

import { useState } from 'react';

// Personality types and their coffee pairings
const personalities = {
  boldAdventurer: {
    name: 'Bold Adventurer',
    coffee: 'Double Espresso',
    tagline: 'You live for intensity',
    emoji: '⚡',
  },
  cozyClassic: {
    name: 'Cozy Classic',
    coffee: 'Medium Roast Drip',
    tagline: 'Comfort in every cup',
    emoji: '🏠',
  },
  sweetEnthusiast: {
    name: 'Sweet Enthusiast',
    coffee: 'Caramel Latte',
    tagline: "Life's too short for bitter",
    emoji: '🍬',
  },
  socialButterfly: {
    name: 'Social Butterfly',
    coffee: 'Cappuccino',
    tagline: 'Coffee is better with company',
    emoji: '🦋',
  },
  healthNut: {
    name: 'Health Nut',
    coffee: 'Oat Milk Americano',
    tagline: 'Wellness in every sip',
    emoji: '💪',
  },
  indulgentTreat: {
    name: 'Indulgent Treat',
    coffee: 'Mocha with Whip',
    tagline: 'Coffee is dessert',
    emoji: '🍫',
  },
};

type PersonalityKey = keyof typeof personalities;

// Quiz questions
const questions = [
  {
    question: "What's your ideal weekend morning?",
    answers: [
      { text: 'Sleeping in, then a slow breakfast at home', icon: '🛏️', personality: 'cozyClassic' as PersonalityKey },
      { text: 'Up early for a workout or hike', icon: '🏃', personality: 'healthNut' as PersonalityKey },
      { text: 'Brunch with friends at a trendy spot', icon: '🥂', personality: 'socialButterfly' as PersonalityKey },
      { text: 'Treating myself to something indulgent', icon: '🍫', personality: 'indulgentTreat' as PersonalityKey },
    ],
  },
  {
    question: 'Pick a vacation style:',
    answers: [
      { text: 'Adventure trip - hiking, skydiving, the works', icon: '⛰️', personality: 'boldAdventurer' as PersonalityKey },
      { text: 'Cozy cabin with books and no plans', icon: '🏡', personality: 'cozyClassic' as PersonalityKey },
      { text: 'Group trip with lots of social activities', icon: '🎉', personality: 'socialButterfly' as PersonalityKey },
      { text: 'Wellness retreat - yoga, healthy food, relaxation', icon: '🧘', personality: 'healthNut' as PersonalityKey },
    ],
  },
  {
    question: "It's Friday night. You're most likely:",
    answers: [
      { text: 'Out with friends, wherever the night takes you', icon: '🎊', personality: 'socialButterfly' as PersonalityKey },
      { text: 'Enjoying a decadent dessert at home', icon: '🍰', personality: 'indulgentTreat' as PersonalityKey },
      { text: 'Curled up with comfort food and a movie', icon: '🛋️', personality: 'cozyClassic' as PersonalityKey },
      { text: 'Staying up late on an exciting project', icon: '🌙', personality: 'boldAdventurer' as PersonalityKey },
    ],
  },
  {
    question: 'Your approach to trying new restaurants:',
    answers: [
      { text: 'Always first in line for the newest, boldest flavors', icon: '🔥', personality: 'boldAdventurer' as PersonalityKey },
      { text: 'Looking for healthy, clean-eating options', icon: '🥗', personality: 'healthNut' as PersonalityKey },
      { text: 'Straight to the dessert menu', icon: '🍮', personality: 'sweetEnthusiast' as PersonalityKey },
      { text: 'Wherever my friends want to go', icon: '👯', personality: 'socialButterfly' as PersonalityKey },
    ],
  },
  {
    question: "What's in your ideal care package?",
    answers: [
      { text: 'Cozy blanket, candles, comfort snacks', icon: '🕯️', personality: 'cozyClassic' as PersonalityKey },
      { text: 'All the sweets - cookies, candy, chocolate', icon: '🍬', personality: 'sweetEnthusiast' as PersonalityKey },
      { text: 'Protein bars, vitamins, workout gear', icon: '💪', personality: 'healthNut' as PersonalityKey },
      { text: 'Something luxurious and indulgent', icon: '🎁', personality: 'indulgentTreat' as PersonalityKey },
    ],
  },
  {
    question: 'How do you recharge after a long week?',
    answers: [
      { text: 'Baking or cooking something delicious', icon: '🧁', personality: 'sweetEnthusiast' as PersonalityKey },
      { text: 'A good sweat session at the gym', icon: '🏋️', personality: 'healthNut' as PersonalityKey },
      { text: 'Catching up with friends over drinks', icon: '🎤', personality: 'socialButterfly' as PersonalityKey },
      { text: 'Planning my next adventure', icon: '🚀', personality: 'boldAdventurer' as PersonalityKey },
    ],
  },
];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleStart = () => {
    setStarted(true);
  };

  const handleAnswer = (personality: PersonalityKey) => {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateResults = () => {
    const counts: Record<string, number> = {};
    answers.forEach((answer) => {
      counts[answer] = (counts[answer] || 0) + 1;
    });

    const total = answers.length;
    const results = Object.entries(counts)
      .map(([key, count]) => ({
        key: key as PersonalityKey,
        percentage: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.percentage - a.percentage);

    return results;
  };

  const restartQuiz = () => {
    setStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
  };

  // Welcome Screen
  if (!started) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <div className="text-6xl mb-6">☕</div>
          <h1 className="text-3xl font-semibold text-gray-900 mb-4">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-gray-500 mb-8">
            Answer 6 quick questions and discover your perfect coffee match.
          </p>
          <button
            onClick={handleStart}
            className="px-8 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Start Quiz
          </button>
        </div>
      </main>
    );
  }

  // Results Screen
  if (showResults) {
    const results = calculateResults();
    const topResult = results[0];
    const topPersonality = personalities[topResult.key];

    return (
      <main className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="max-w-lg w-full">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">{topPersonality.emoji}</div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">
              You&apos;re a {topPersonality.name}!
            </h1>
            <p className="text-gray-500 italic">&ldquo;{topPersonality.tagline}&rdquo;</p>
          </div>

          <div className="border border-gray-200 rounded-xl p-6 mb-6">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
              Your Coffee Match
            </h2>
            <div className="text-xl font-semibold text-gray-900">
              {topPersonality.coffee}
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-6 mb-8">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
              Your Full Breakdown
            </h2>
            <div className="space-y-3">
              {results.map((result) => {
                const p = personalities[result.key];
                return (
                  <div key={result.key} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{p.emoji}</span>
                      <span className="text-gray-700">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gray-900 rounded-full"
                          style={{ width: `${result.percentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-500 w-10 text-right">
                        {result.percentage}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-6 mb-8">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
              All Your Coffee Matches
            </h2>
            <div className="space-y-3">
              {results.map((result) => {
                const p = personalities[result.key];
                return (
                  <div key={result.key} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">{p.name}</span>
                    <span className="text-gray-900 font-medium">{p.coffee}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={restartQuiz}
            className="w-full py-3 border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Take Quiz Again
          </button>
        </div>
      </main>
    );
  }

  // Quiz Screen
  const question = questions[currentQuestion];

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="mb-8">
          <div className="flex gap-2 mb-6">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`h-1 flex-1 rounded-full ${
                  index <= currentQuestion ? 'bg-gray-900' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-400 mb-2">
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <h2 className="text-xl font-semibold text-gray-900">{question.question}</h2>
        </div>

        <div className="space-y-3">
          {question.answers.map((answer, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(answer.personality)}
              className="w-full p-4 text-left border border-gray-200 rounded-xl hover:border-gray-900 hover:bg-gray-50 transition-all flex items-center gap-3"
            >
              <span className="text-xl">{answer.icon}</span>
              <span className="text-gray-700">{answer.text}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
