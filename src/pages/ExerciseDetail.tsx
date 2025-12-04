import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, AlertCircle, Image, Play, ShoppingCart } from 'lucide-react';
import { exercises } from '../data';

const ExerciseDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const exercise = exercises.find(e => e.id === Number(id));

    if (!exercise) {
        return <div>Exercice non trouvé</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
            <div className="max-w-6xl mx-auto">
                <button
                    onClick={() => navigate(-1)}
                    className="text-white mb-6 flex items-center gap-2 hover:text-blue-300 transition-colors"
                >
                    ← Retour
                </button>

                <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white">
                        <h1 className="text-4xl font-bold mb-4">{exercise.name}</h1>
                        <div className="flex gap-4 flex-wrap">
                            <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">{exercise.category}</span>
                            <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">{exercise.difficulty}</span>
                            <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">⏱️ {exercise.duration}</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 p-8">
                        {/* Instructions */}
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <BookOpen className="text-blue-600" size={28} />
                                Instructions Étape par Étape
                            </h3>
                            <div className="space-y-4">
                                {exercise.instructions.map((instruction, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0 shadow-md">
                                            {i + 1}
                                        </div>
                                        <p className="text-gray-700 pt-1">{instruction}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-sm">
                                <h4 className="font-bold text-red-700 mb-2 flex items-center gap-2">
                                    <AlertCircle size={20} />
                                    Erreurs à Éviter
                                </h4>
                                <div className="space-y-2">
                                    {exercise.mistakes.map((mistake, i) => (
                                        <p key={i} className="text-sm text-red-600">{mistake}</p>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Visualisation */}
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <Image className="text-blue-600" size={28} />
                                Visualisation
                            </h3>

                            <div className="bg-gray-100 rounded-xl p-8 mb-4 flex items-center justify-center h-64 shadow-inner">
                                <div className="text-center">
                                    <Play className="mx-auto mb-4 text-gray-400" size={64} />
                                    <p className="text-gray-600">Animation de l'exercice</p>
                                    <p className="text-sm text-gray-500">(Images/GIF seraient affichés ici)</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                                    <div className="text-green-700 font-bold mb-2">✅ Posture Correcte</div>
                                    <div className="bg-gray-200 h-32 rounded flex items-center justify-center text-gray-500 text-sm shadow-inner">
                                        Image
                                    </div>
                                </div>
                                <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                                    <div className="text-red-700 font-bold mb-2">❌ Posture Incorrecte</div>
                                    <div className="bg-gray-200 h-32 rounded flex items-center justify-center text-gray-500 text-sm shadow-inner">
                                        Image
                                    </div>
                                </div>
                            </div>

                            <div className="bg-blue-50 rounded-lg p-4">
                                <h4 className="font-bold text-blue-800 mb-2">Muscles Sollicités</h4>
                                <div className="flex flex-wrap gap-2">
                                    {exercise.muscles.map((muscle, i) => (
                                        <span key={i} className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm shadow-sm">
                                            {muscle}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Produits Recommandés */}
                    <div className="bg-gray-50 p-8 border-t">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <ShoppingCart className="text-blue-600" size={28} />
                            Produits Decathlon Recommandés
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {exercise.products.map((product, i) => (
                                <div key={i} className="bg-white rounded-lg p-6 shadow hover:shadow-lg transition-all border border-gray-100">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h4 className="font-bold text-gray-800 text-lg mb-1">{product.name}</h4>
                                            <p className="text-2xl font-bold text-blue-600">{product.price}€</p>
                                        </div>
                                        <div className="bg-gray-200 w-20 h-20 rounded flex items-center justify-center text-xs text-gray-500 shadow-inner">
                                            Image
                                        </div>
                                    </div>
                                    <a
                                        href={product.url}
                                        className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                                    >
                                        Voir sur Decathlon.fr
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExerciseDetail;
