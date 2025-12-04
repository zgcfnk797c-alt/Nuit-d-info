import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Award } from 'lucide-react';
import { exercises } from '../data';
import type { Profile } from '../types';
import ExerciseCard from '../components/ExerciseCard';

const Results: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const profile = location.state?.profile as Profile;

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
                <div className="text-center">
                    <h2 className="text-2xl mb-4">Aucun profil trouvé</h2>
                    <button onClick={() => navigate('/')} className="text-blue-400 hover:underline">
                        Retour à l'accueil
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-2xl p-8 mb-8 shadow-2xl">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="bg-green-100 p-3 rounded-full">
                            <Award className="text-green-600" size={32} />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800">Votre Profil Sportif</h2>
                            <p className="text-gray-600">Basé sur vos réponses, voici vos exercices personnalisés</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mb-8">
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <div className="text-sm text-gray-600 mb-1">Niveau</div>
                            <div className="font-bold text-blue-600">{profile.level}</div>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-lg">
                            <div className="text-sm text-gray-600 mb-1">Sports</div>
                            <div className="font-bold text-purple-600">{profile.sports.join(', ')}</div>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg">
                            <div className="text-sm text-gray-600 mb-1">Fréquence</div>
                            <div className="font-bold text-green-600">{profile.frequency}</div>
                        </div>
                        <div className="bg-orange-50 p-4 rounded-lg">
                            <div className="text-sm text-gray-600 mb-1">Objectifs</div>
                            <div className="font-bold text-orange-600">{profile.goals.join(', ')}</div>
                        </div>
                    </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-6">Exercices Recommandés pour Vous</h3>

                <div className="grid md:grid-cols-3 gap-6">
                    {exercises.map(exercise => (
                        <ExerciseCard
                            key={exercise.id}
                            exercise={exercise}
                            onClick={() => navigate(`/exercise/${exercise.id}`)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Results;
