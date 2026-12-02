"use client";

import { useState } from "react";

type Flag = {
  id: string;
  name: string;
  image: string;
};

type Props = {
  title: string;
  flags: Flag[];
};

type Question = {
  flag: Flag;
  options: Flag[];
};

function shuffle<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

export default function GuessTheFlag({ title, flags }: Props) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function startGame(count: number) {
    const chosenFlags = shuffle(flags).slice(0, count);

    const newQuestions = chosenFlags.map((flag) => {
      const incorrectOptions = shuffle(
        flags.filter((item) => item.id !== flag.id),
      ).slice(0, 3);

      return {
        flag,
        options: shuffle([flag, ...incorrectOptions]),
      };
    });

    setQuestions(newQuestions);
    setQuestionIndex(0);
    setSelectedId(null);
    setScore(0);
    setFinished(false);
  }

  const currentQuestion = questions[questionIndex];

  function selectAnswer(id: string) {
    if (!currentQuestion || selectedId !== null || finished) return;

    setSelectedId(id);

    if (id === currentQuestion.flag.id) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (selectedId === null || finished) return;

    if (questionIndex + 1 >= questions.length) {
      setFinished(true);
      return;
    }

    setQuestionIndex((previous) => previous + 1);
    setSelectedId(null);
  }

  return (
    <section className="mx-auto max-w-5xl rounded-3xl border border-[#bba47a] bg-[#fff9eb] p-5 text-[#203d3b] shadow-xl sm:p-10">
      <h2 className="text-center font-serif text-4xl sm:text-5xl">{title}</h2>

      <p className="mt-4 text-center">
        Look carefully at each flag and choose the correct answer.
      </p>

      {/* GAME LENGTH */}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {[
          { label: "Quick quiz", count: 5 },
          { label: "Challenge", count: 10 },
          { label: "All flags", count: flags.length },
        ].map((level) => (
          <button
            key={level.label}
            type="button"
            disabled={flags.length < 4 || flags.length < level.count}
            onClick={() => startGame(level.count)}
            className="rounded-xl bg-[#203d3b] px-6 py-3 font-bold text-white transition hover:bg-[#355b50] disabled:opacity-40"
          >
            {level.label} · {level.count}
          </button>
        ))}
      </div>

      {questions.length === 0 ? (
        <p className="mt-10 text-center font-bold">Choose a quiz to begin!</p>
      ) : finished ? (
        /* RESULTS */

        <div className="mt-10 rounded-2xl border-2 border-[#b68b53] bg-[#f4e8d1] p-8 text-center">
          <span className="text-6xl">🏆</span>

          <h3 className="mt-5 font-serif text-4xl">Quiz complete!</h3>

          <p className="mt-6 text-5xl font-black">
            {score} / {questions.length}
          </p>

          <p className="mt-4 text-xl">
            {Math.round((score / questions.length) * 100)}%
          </p>

          <p className="mt-4">
            {score === questions.length
              ? "Perfect score! Fantastic work!"
              : "Well done! Keep exploring and learning."}
          </p>

          <button
            type="button"
            onClick={() => startGame(questions.length)}
            className="mt-8 rounded-xl bg-[#203d3b] px-6 py-3 font-bold text-white"
          >
            Play again
          </button>
        </div>
      ) : currentQuestion ? (
        <>
          {/* PROGRESS */}

          <div className="mt-8 text-center">
            <p className="font-bold">
              Question {questionIndex + 1} / {questions.length}
            </p>

            <p className="mt-2">Score: {score}</p>

            <progress
              aria-label="Quiz progress"
              value={questionIndex + (selectedId !== null ? 1 : 0)}
              max={questions.length}
              className="mt-4 h-4 w-full max-w-md accent-[#355b50]"
            />
          </div>

          {/* FLAG DISPLAY */}

          <div className="mx-auto mt-10 max-w-lg border-[8px] border-[#67452f] bg-white p-4 shadow-xl">
            <img
              src={currentQuestion.flag.image}
              alt="Mystery flag"
              draggable={false}
              className="mx-auto h-48 w-full object-contain sm:h-64"
            />
          </div>

          <h3 className="mt-8 text-center text-2xl font-bold">
            Which place does this flag represent?
          </h3>

          {/* ANSWER OPTIONS */}

          <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
            {currentQuestion.options.map((option) => {
              const answered = selectedId !== null;
              const correct = option.id === currentQuestion.flag.id;
              const selected = option.id === selectedId;

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={answered}
                  onClick={() => selectAnswer(option.id)}
                  className={`min-h-20 rounded-xl border-2 p-4 text-lg font-bold transition ${
                    answered && correct
                      ? "border-green-600 bg-green-100"
                      : answered && selected
                        ? "border-red-600 bg-red-100"
                        : "border-[#bba47a] bg-white enabled:hover:bg-[#f4e8d1]"
                  }`}
                >
                  {option.name}

                  {answered && correct && " ✓"}
                  {answered && selected && !correct && " ✗"}
                </button>
              );
            })}
          </div>

          {/* FEEDBACK */}

          <div role="status" className="mt-6 text-center">
            {selectedId !== null && (
              <p className="text-xl font-bold">
                {selectedId === currentQuestion.flag.id
                  ? "Correct! Brilliant work!"
                  : `Not quite! The answer is ${currentQuestion.flag.name}.`}
              </p>
            )}
          </div>

          {selectedId !== null && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={nextQuestion}
                className="rounded-xl bg-[#203d3b] px-8 py-4 font-bold text-white"
              >
                {questionIndex + 1 === questions.length
                  ? "See my results"
                  : "Next flag →"}
              </button>
            </div>
          )}
        </>
      ) : null}
    </section>
  );
}
