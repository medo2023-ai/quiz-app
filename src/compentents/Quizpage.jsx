import { useParams } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import questions from "../quizdata.json";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";

export default function Quizpage() {
  const { subject } = useParams({ from: "/quiz/$subject" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const questionData = questions[subject][currentIndex];
  const totalQuestions = questions[subject].length;
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60); // seconds
  const [quizClosed, setQuizClosed] = useState(false);

  const timerRef = useRef(null);
  const timeUpRef = useRef(false);

  useEffect(() => {
    // Timer
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1 && !timeUpRef.current) {
          clearInterval(timerRef.current);
          timeUpRef.current = true;
          setQuizClosed(true);
          setCurrentIndex(totalQuestions);
          toast.error("Time's up! Your quiz is closed.");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Prevent right-click & copy
    const handleContextMenu = e => {
      e.preventDefault();
      toast.error("Not allowed to do this");
    };
    const handleCopy = e => {
      e.preventDefault();
      toast.error("Copy not allowed");
    };

    // Detect tab visibility change
    const handleVisibility = () => {
      if (document.hidden && !quizClosed && currentIndex !== totalQuestions && !timeUpRef.current) {
        clearInterval(timerRef.current);
        timeUpRef.current = true;
        setQuizClosed(true);
        setScore(0);
        setCurrentIndex(totalQuestions);
        toast.error("You left the quiz! Your quiz is now closed.");
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopy);

    return () => {
      clearInterval(timerRef.current);
      document.removeEventListener("visibilitychange", handleVisibility);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopy);
    };
  }, [currentIndex, totalQuestions, quizClosed]);

  function handleAnswer(option, index) {
    setSelected(index);
    if (option === questionData.answer) {
      setScore(prev => prev + 1);
    }
  }

  if (currentIndex === totalQuestions) {
    return (
      <div className="bg-[#313E51] h-screen flex flex-col justify-center items-center text-white px-4">
        <Toaster position="top-center" reverseOrder={false} />
        <h1 className="text-4xl font-bold mb-4">Final Result</h1>
        <p className="text-xl">
          Your grade: <span className="text-[#ABC1FF] font-bold">{score}/{totalQuestions}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#313E51] h-screen px-4  flex items-center justify-center text-white">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start w-full max-w-6xl">
        {/* left side */}
        <div className="mb-6 md:mb-0">
          <p className="text-xl font-bold mb-4">
            Time Left: 
            <span className={`${timeLeft < 10 ? "text-red-500" : ""} rounded-md ml-2`}>
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
            </span>
          </p>

          <h2 className="text-[#ABC1FF] text-2xl font-bold uppercase mb-6">{subject}</h2>
          <div>
            <p className="text-[#3A4B5F] text-xl sm:text-2xl font-semibold mb-2">
              Question {currentIndex + 1} of {totalQuestions}
            </p>
            <p className="text-xl sm:text-2xl font-semibold mb-4">{questionData.question}</p>
            <div className="bg-gray-600 h-2 rounded-xl">
              <div
                className="h-full bg-purple-500 rounded-xl"
                style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* right side */}
        <div className="flex flex-col items-center justify-start font-semibold">
          {questionData.options.map((option, index) => (
            <button
              key={index}
              className={`flex items-center gap-4 w-full  px-4 py-3 rounded-xl border transition cursor-pointer mt-3
                ${selected === index
                  ? "bg-purple-600 border-purple-400"
                  : "bg-[#3E4C66] border-gray-600 hover:bg-[#4b5b77]"
                }`}
              onClick={() => handleAnswer(option, index)}
            >
              <span className="bg-gray-200 text-gray-800 font-bold rounded-md px-3 py-1">
                {String.fromCharCode(65 + index)}
              </span>
              <span>{option}</span>
            </button>
          ))}

          <button
            onClick={() => {
              setCurrentIndex(prev => prev + 1);
              setSelected(null);
            }}
            className="mt-6 bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-bold cursor-pointer w-full p-6"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
