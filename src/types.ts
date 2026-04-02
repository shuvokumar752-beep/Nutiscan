export interface UserProfile {
  age: number;
  weight: number;
  height: number;
  healthGoal: 'weight-loss' | 'muscle-gain' | 'diabetes-control' | 'general-health';
}

export interface Nutrient {
  name: string;
  value: number;
  unit: string;
  dailyValuePercentage?: number;
  status: 'low' | 'moderate' | 'high';
}

export interface HiddenIngredient {
  name: string;
  warning: string;
  risk: string;
}

export interface AnalysisResult {
  productName?: string;
  healthScore: number; // 0-100
  evaluation: 'healthy' | 'moderate' | 'unhealthy';
  nutrients: {
    calories: Nutrient;
    sugar: Nutrient;
    sodium: Nutrient;
    fat: {
      total: Nutrient;
      saturated: Nutrient;
      trans: Nutrient;
    };
    protein: Nutrient;
    carbohydrates: Nutrient;
  };
  hiddenIngredients: HiddenIngredient[];
  simpleExplanation: string;
  personalizedSuggestions: string[];
  localFoodWarnings?: string[];
  localAlternatives?: string[];
}
