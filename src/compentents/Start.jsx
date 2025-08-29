import { Code, Palette, SquareCode, Accessibility } from "lucide-react";
import { Link } from "@tanstack/react-router";

const subjects = [
  { icon: Code, color: "#FFB21E", label: "HTML" },
  { icon: Palette, color: "#BCFFE0", label: "CSS" },
  { icon: SquareCode, color: "#CFE6FF", label: "JavaScript" },
  { icon: Accessibility, color: "#FFE8FF", label: "Accessibility" },
];

export default function Pagestart() {
  return (
    <div className="bg-[#313E51] h-screen flex justify-center items-center px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* left side */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white leading-snug">
            Welcome to the <br />
            <span className="text-[#ABC1FF]">Frontend Quiz!</span>
          </h1>
          <p className="text-gray-400 mt-4">Pick a subject to get started.</p>

          {/* instructions box */}
          <div className="bg-[#3C4D67] p-4 mt-6 rounded-xl text-white">
            <h2 className="font-bold text-lg mb-2">Instructions:</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-300">
              <li>You cannot use right-click (context menu).</li>
              <li>You cannot copy any text from the quiz.</li>
              <li>Do not leave the page or switch tabs before finishing the quiz or you will get 0.</li>
            </ul>
          </div>
        </div>

        {/* right side */}
        <div className="grid grid-rows-4 gap-4">
          {subjects.map(({ icon: Icon, color, label }) => (
            <Link
              key={label}
              to={`/quiz/${label.toLowerCase()}`}
              className="flex items-center gap-3 bg-[#3C4D67] hover:bg-[#4A5D7A] 
                         text-white font-bold uppercase py-3 px-4 rounded-xl 
                         transition duration-150 ease-in-out cursor-pointer"
            >
              <Icon className="w-6 h-6" style={{ color }} />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
