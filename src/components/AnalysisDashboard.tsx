import React from 'react';
import { AnalysisResult } from '../types';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  RadialBarChart, RadialBar, PolarAngleAxis
} from 'recharts';
import { 
  AlertTriangle, CheckCircle2, XCircle, Info, 
  Flame, Droplets, Zap, ShieldAlert, MapPin, ArrowRight,
  ChartPie, ChartBar, Target
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface AnalysisDashboardProps {
  result: AnalysisResult;
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

export default function AnalysisDashboard({ result }: AnalysisDashboardProps) {
  const macroData = [
    { name: 'Protein', value: result.nutrients.protein.value },
    { name: 'Carbs', value: result.nutrients.carbohydrates.value },
    { name: 'Fat', value: result.nutrients.fat.total.value },
    { name: 'Sugar', value: result.nutrients.sugar.value },
  ];

  const intakeData = [
    { name: 'Calories', value: result.nutrients.calories.value, limit: 2000 },
    { name: 'Sugar', value: result.nutrients.sugar.value, limit: 50 },
    { name: 'Sodium', value: result.nutrients.sodium.value, limit: 2300 },
    { name: 'Fat', value: result.nutrients.fat.total.value, limit: 70 },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return <CheckCircle2 className="w-8 h-8 text-emerald-500" />;
      case 'moderate': return <AlertTriangle className="w-8 h-8 text-amber-500" />;
      case 'unhealthy': return <XCircle className="w-8 h-8 text-red-500" />;
      default: return <Info className="w-8 h-8 text-blue-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'moderate': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'unhealthy': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Health Score Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={cn(
          "md:col-span-2 p-8 rounded-3xl border-2 flex flex-col md:flex-row items-center gap-8 shadow-sm",
          getStatusColor(result.evaluation)
        )}>
          <div className="relative w-40 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart 
                innerRadius="80%" 
                outerRadius="100%" 
                barSize={10} 
                data={[{ value: result.healthScore }]} 
                startAngle={90} 
                endAngle={450}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                <RadialBar
                  background
                  dataKey="value"
                  cornerRadius={30}
                  fill={result.evaluation === 'healthy' ? '#10b981' : result.evaluation === 'moderate' ? '#f59e0b' : '#ef4444'}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold">{result.healthScore}</span>
              <span className="text-xs font-semibold uppercase tracking-wider opacity-70">Score</span>
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-3">
              {getStatusIcon(result.evaluation)}
              <h2 className="text-3xl font-bold capitalize">{result.evaluation} Choice</h2>
            </div>
            <p className="text-lg opacity-90 leading-relaxed">
              {result.productName ? `Analysis for ${result.productName}` : "We've analyzed your food label based on your health goals."}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center gap-4">
          <div className="flex items-center gap-3 text-emerald-600">
            <Flame className="w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-500">Total Calories</span>
              <span className="text-2xl font-bold text-gray-900">{result.nutrients.calories.value} {result.nutrients.calories.unit}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-blue-600">
            <Droplets className="w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-500">Total Sugar</span>
              <span className="text-2xl font-bold text-gray-900">{result.nutrients.sugar.value} {result.nutrients.sugar.unit}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-amber-600">
            <Zap className="w-6 h-6" />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-500">Total Sodium</span>
              <span className="text-2xl font-bold text-gray-900">{result.nutrients.sodium.value} {result.nutrients.sodium.unit}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <ChartPie className="w-5 h-5 text-emerald-500" />
            Macronutrient Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <ChartBar className="w-5 h-5 text-emerald-500" />
            Nutrient vs Recommended Intake
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={intakeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Hidden Ingredients & Warnings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-500" />
            Hidden Ingredients Detected
          </h3>
          <div className="space-y-4">
            {result.hiddenIngredients.length > 0 ? (
              result.hiddenIngredients.map((ing, idx) => (
                <div key={idx} className="p-4 bg-red-50 rounded-2xl border border-red-100 space-y-1">
                  <span className="font-bold text-red-800 block">{ing.name}</span>
                  <p className="text-sm text-red-700">{ing.warning}</p>
                  <p className="text-xs text-red-600 font-medium italic">Risk: {ing.risk}</p>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-400 italic">No harmful hidden ingredients detected.</div>
            )}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-500" />
            Local Context (Bangladesh)
          </h3>
          <div className="space-y-4">
            {result.localFoodWarnings?.map((warning, idx) => (
              <div key={idx} className="flex gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                <AlertTriangle className="w-5 h-5 text-blue-600 shrink-0" />
                <p className="text-sm text-blue-800">{warning}</p>
              </div>
            ))}
            <div className="pt-4 border-t border-gray-100">
              <h4 className="text-sm font-bold text-gray-700 mb-3">Healthier Local Alternatives:</h4>
              <div className="flex flex-wrap gap-2">
                {result.localAlternatives?.map((alt, idx) => (
                  <span key={idx} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold border border-emerald-100">
                    {alt}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation & Recommendations */}
      <div className="bg-emerald-900 text-white p-8 rounded-3xl shadow-xl space-y-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Info className="w-6 h-6 text-emerald-400" />
            Simple Explanation
          </h3>
          <div className="prose prose-invert max-w-none text-emerald-50/90">
            <ReactMarkdown>{result.simpleExplanation}</ReactMarkdown>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <Target className="w-6 h-6 text-emerald-400" />
            Personalized Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.personalizedSuggestions.map((suggestion, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                <ArrowRight className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-sm text-emerald-50 leading-relaxed">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
