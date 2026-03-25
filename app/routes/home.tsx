import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Scientific Calculator - Home" },
    { name: "description", content: "A modern scientific calculator built with React and Tailwind CSS" },
  ];
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated background with creative gradients */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
        
        {/* Animated blobs */}
        <div className="absolute top-0 left-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
        
        {/* Grid background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-8">
              <div className="text-8xl animate-bounce">🔢</div>
            </div>
            <h1 className="text-6xl sm:text-7xl font-bold text-white mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Scientific Calculator
            </h1>
            <p className="text-xl text-slate-300 mb-4">Powerful calculations at your fingertips</p>
          </div>

          {/* Visual Icons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition transform hover:scale-110 text-center">
              <div className="text-4xl mb-2">➕</div>
              <p className="text-slate-300 text-sm">Arithmetic</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition transform hover:scale-110 text-center">
              <div className="text-4xl mb-2">📐</div>
              <p className="text-slate-300 text-sm">Trigonometry</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-pink-500 transition transform hover:scale-110 text-center">
              <div className="text-4xl mb-2">📊</div>
              <p className="text-slate-300 text-sm">Advanced</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-green-500 transition transform hover:scale-110 text-center">
              <div className="text-4xl mb-2">⚡</div>
              <p className="text-slate-300 text-sm">Fast</p>
            </div>
          </div>

          {/* Main Calculator Card */}
          <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-slate-700 hover:border-blue-500 transition mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-5xl mb-3">🧮</div>
                <h3 className="text-lg font-bold text-blue-400 mb-2">Professional</h3>
                <p className="text-slate-300 text-sm">Enterprise-grade calculations</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-3">🎯</div>
                <h3 className="text-lg font-bold text-purple-400 mb-2">Precise</h3>
                <p className="text-slate-300 text-sm">Accurate mathematical results</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-3">✨</div>
                <h3 className="text-lg font-bold text-pink-400 mb-2">Beautiful</h3>
                <p className="text-slate-300 text-sm">Modern, intuitive interface</p>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-8 mt-8">
              <Link
                to="/calculator"
                className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-12 rounded-xl transition duration-200 transform hover:scale-105 text-xl shadow-lg text-center"
              >
                Launch Calculator ✨
              </Link>
            </div>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition">
              <div className="text-2xl mb-2">🔧</div>
              <h3 className="font-bold text-white mb-2">Rich Features</h3>
              <p className="text-slate-400 text-sm">Sin, cos, tan, log, ln, powers, roots, and more</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition">
              <div className="text-2xl mb-2">📱</div>
              <h3 className="font-bold text-white mb-2">Responsive</h3>
              <p className="text-slate-400 text-sm">Perfect on mobile, tablet, and desktop</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-pink-500 transition">
              <div className="text-2xl mb-2">⚙️</div>
              <h3 className="font-bold text-white mb-2">Smart History</h3>
              <p className="text-slate-400 text-sm">Track your calculations automatically</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-green-500 transition">
              <div className="text-2xl mb-2">🚀</div>
              <h3 className="font-bold text-white mb-2">Lightning Fast</h3>
              <p className="text-slate-400 text-sm">Instant calculations, zero delays</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating particles effect */}
    </div>
  );
}
