import React, { useState } from 'react';
import { UserProfile, AnalysisResult } from './types';
import UserProfileForm from './components/UserProfileForm';
import ImageUploader from './components/ImageUploader';
import AnalysisDashboard from './components/AnalysisDashboard';
import { analyzeNutritionLabel } from './lib/gemini';
import { Scan, Apple, Info, Github, Heart, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [profile, setProfile] = useState<UserProfile>({
    age: 25,
    weight: 70,
    height: 175,
    healthGoal: 'general-health',
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = async (base64: string) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const analysis = await analyzeNutritionLabel(base64, profile);
      setResult(analysis);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze the image. Please make sure the nutrition label is clear and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfdfc] text-gray-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 group-hover:rotate-12 transition-transform duration-300">
              <Scan className="w-7 h-7 text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <h1 className="text-xl font-black tracking-tight text-gray-900">NutriScan</h1>
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Smart Label AI</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 transition-colors">How it works</a>
            <a href="#" className="text-sm font-semibold text-gray-600 hover:text-emerald-600 transition-colors">WHO Guidelines</a>
            <button className="px-5 py-2.5 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold hover:bg-emerald-100 transition-all">
              Sign In
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-6 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold border border-emerald-100 shadow-sm"
          >
            <ShieldCheck className="w-4 h-4" />
            AI-Powered Nutrition Analysis
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black tracking-tight text-gray-900 leading-[1.1]"
          >
            Understand what you <span className="text-emerald-600">eat</span>, instantly.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-500 leading-relaxed"
          >
            Scan any food label to uncover hidden ingredients, analyze nutrients, and get personalized health scores based on your body and goals.
          </motion.p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Profile & Upload */}
          <div className="lg:col-span-4 space-y-8 sticky top-32">
            <UserProfileForm profile={profile} onChange={setProfile} />
            
            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100 space-y-4">
              <div className="flex items-center gap-2 text-emerald-800">
                <Info className="w-5 h-5" />
                <h3 className="font-bold">Why provide a profile?</h3>
              </div>
              <p className="text-sm text-emerald-700/80 leading-relaxed">
                Your age, weight, and goals help our AI calculate your specific Daily Value (DV) requirements, making the analysis 100% personalized to you.
              </p>
            </div>
          </div>

          {/* Main Interaction Area */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.div
                  key="input-section"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-12"
                >
                  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                        <Scan className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Step 1: Scan Label</h3>
                        <p className="text-sm text-gray-500">Upload a clear photo of the nutrition facts table</p>
                      </div>
                    </div>
                    <ImageUploader onImageSelect={handleImageSelect} isAnalyzing={isAnalyzing} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { icon: <Apple className="w-6 h-6" />, title: "OCR Scanning", desc: "Extracts text from any label image automatically." },
                      { icon: <Heart className="w-6 h-6" />, title: "Health Scoring", desc: "Calculates a 0-100 score based on WHO standards." },
                      { icon: <ShieldCheck className="w-6 h-6" />, title: "Hidden Risks", desc: "Detects trans fats and harmful preservatives." }
                    ].map((feature, i) => (
                      <div key={i} className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                          {feature.icon}
                        </div>
                        <h4 className="font-bold text-gray-900">{feature.title}</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="output-section"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Analysis Complete</h3>
                        <p className="text-xs text-gray-500">Based on your {profile.healthGoal.replace('-', ' ')} goal</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setResult(null)}
                      className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-bold transition-colors flex items-center gap-2"
                    >
                      <Scan className="w-4 h-4" />
                      Scan Another
                    </button>
                  </div>

                  <AnalysisDashboard result={result} />
                </motion.div>
              )}
            </AnimatePresence>

            {isAnalyzing && (
              <div className="fixed inset-0 z-[60] bg-white/60 backdrop-blur-md flex items-center justify-center">
                <div className="bg-white p-8 rounded-3xl shadow-2xl border border-emerald-100 flex flex-col items-center gap-4 max-w-sm text-center">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin" />
                    <Scan className="w-6 h-6 text-emerald-600 absolute inset-0 m-auto animate-pulse" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Analyzing Label...</h3>
                  <p className="text-gray-500 text-sm">Our AI is extracting nutrients and evaluating health risks. This usually takes a few seconds.</p>
                </div>
              </div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-700 text-sm font-medium flex items-center gap-3"
              >
                <Info className="w-5 h-5 text-red-500" />
                {error}
              </motion.div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center">
              <Scan className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-gray-900">NutriScan AI</span>
          </div>
          
          <div className="flex items-center gap-8 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-emerald-600 transition-colors flex items-center gap-2">
              <Github className="w-4 h-4" />
              Open Source
            </a>
          </div>
          
          <p className="text-sm text-gray-400">
            © 2026 NutriScan. Empowering healthy choices.
          </p>
        </div>
      </footer>
    </div>
  );
}
