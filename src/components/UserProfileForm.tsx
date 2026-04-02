import React from 'react';
import { UserProfile } from '../types';
import { User, Target, Ruler, Weight } from 'lucide-react';

interface UserProfileFormProps {
  profile: UserProfile;
  onChange: (profile: UserProfile) => void;
}

export default function UserProfileForm({ profile, onChange }: UserProfileFormProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onChange({
      ...profile,
      [name]: name === 'healthGoal' ? value : Number(value),
    });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <User className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-semibold text-gray-800">Your Health Profile</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
            <User className="w-3 h-3" /> Age
          </label>
          <input
            type="number"
            name="age"
            value={profile.age}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            placeholder="Years"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
            <Weight className="w-3 h-3" /> Weight (kg)
          </label>
          <input
            type="number"
            name="weight"
            value={profile.weight}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            placeholder="kg"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
            <Ruler className="w-3 h-3" /> Height (cm)
          </label>
          <input
            type="number"
            name="height"
            value={profile.height}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            placeholder="cm"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-600 flex items-center gap-1">
            <Target className="w-3 h-3" /> Health Goal
          </label>
          <select
            name="healthGoal"
            value={profile.healthGoal}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
          >
            <option value="general-health">General Health</option>
            <option value="weight-loss">Weight Loss</option>
            <option value="muscle-gain">Muscle Gain</option>
            <option value="diabetes-control">Diabetes Control</option>
          </select>
        </div>
      </div>
    </div>
  );
}
