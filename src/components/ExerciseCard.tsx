import React from 'react';
import { Check, ChevronRight } from 'lucide-react';
import type { Exercise } from '../types';

interface ExerciseCardProps {
    exercise: Exercise;
    onClick: () => void;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onClick }) => {
    return (
        <div
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-1"
            onClick={onClick}
        >
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                <h4 className="text-xl font-bold mb-2">{exercise.name}</h4>
                <div className="flex items-center gap-2 text-sm">
                    <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">{exercise.category}</span>
                    <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full">{exercise.difficulty}</span>
                </div>
            </div>

            <div className="p-6">
                <div className="mb-4">
                    <div className="text-sm text-gray-600 mb-2">Muscles ciblés</div>
                    <div className="flex flex-wrap gap-2">
                        {exercise.muscles.map((muscle, i) => (
                            <span key={i} className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-700">{muscle}</span>
                        ))}
                    </div>
                </div>

                <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-2">Bénéfices</div>
                    {exercise.benefits.slice(0, 2).map((benefit, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-gray-600 mb-1">
                            <Check className="text-green-500 flex-shrink-0" size={16} />
                            <span>{benefit}</span>
                        </div>
                    ))}
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2 transition-colors">
                    Voir les détails
                    <ChevronRight size={20} />
                </button>
            </div>
        </div>
    );
};

export default ExerciseCard;
