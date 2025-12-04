import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { qcmQuestions, initialProfile } from '../data';
import type { Profile } from '../types';
import QcmOption from '../components/QcmOption';
import ProgressBar from '../components/ProgressBar';

const QCM: React.FC = () => {
    const navigate = useNavigate();
    const [qcmStep, setQcmStep] = useState<number>(0);
    const [profile, setProfile] = useState<Profile>(initialProfile);

    const currentQuestion = qcmQuestions[qcmStep];
    const progress = ((qcmStep + 1) / qcmQuestions.length) * 100;
    const currentValue = profile[currentQuestion.id] as string | string[];

    const handleQcmAnswer = (questionId: keyof Profile, answer: string) => {
        setProfile(prev => {
            const currentValue = prev[questionId];

            if (Array.isArray(currentValue)) {
                const arr = currentValue as string[];
                if (arr.includes(answer)) {
                    return { ...prev, [questionId]: arr.filter(a => a !== answer) } as Profile;
                } else {
                    return { ...prev, [questionId]: [...arr, answer] } as Profile;
                }
            }

            return { ...prev, [questionId]: answer } as Profile;
        });
    };

    const isOptionSelected = (option: string) => {
        if (currentQuestion.multiple) {
            return Array.isArray(currentValue) && currentValue.includes(option);
        }
        return typeof currentValue === 'string' && currentValue === option;
    };

    const isNextDisabled = () => {
        if (currentQuestion.multiple) {
            return !(Array.isArray(currentValue) && currentValue.length > 0);
        }
        return !(typeof currentValue === 'string' && currentValue.length > 0);
    };

    const nextQcmStep = () => {
        if (qcmStep < qcmQuestions.length - 1) {
            setQcmStep(prev => prev + 1);
        } else {
            // Pass the profile state to the results page
            navigate('/results', { state: { profile } });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8 flex items-center justify-center">
            <div className="w-full max-w-3xl">
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-white text-sm font-medium">Question {qcmStep + 1} sur {qcmQuestions.length}</span>
                        <span className="text-blue-300 text-sm font-medium">{Math.round(progress)}%</span>
                    </div>
                    <ProgressBar progress={progress} />
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-2xl">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8">
                        {currentQuestion.question}
                    </h2>

                    <div className="space-y-4">
                        {currentQuestion.options.map((option, index) => (
                            <QcmOption
                                key={index}
                                option={option}
                                isSelected={isOptionSelected(option)}
                                onClick={() => handleQcmAnswer(currentQuestion.id, option)}
                            />
                        ))}
                    </div>

                    <div className="flex gap-4 mt-8">
                        {qcmStep > 0 && (
                            <button
                                onClick={() => setQcmStep(prev => Math.max(0, prev - 1))}
                                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                            >
                                Retour
                            </button>
                        )}
                        <button
                            onClick={nextQcmStep}
                            disabled={isNextDisabled()}
                            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl disabled:shadow-none"
                        >
                            {qcmStep === qcmQuestions.length - 1 ? 'Voir mes résultats' : 'Suivant'}
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QCM;
