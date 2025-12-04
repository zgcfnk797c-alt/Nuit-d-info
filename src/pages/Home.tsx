import React from 'react';
import { Activity, ChevronRight, Users, BookOpen, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-12">
                    <div className="flex justify-center mb-6">
                        <div className="bg-white rounded-full p-4 shadow-xl animate-bounce-slow">
                            <Activity className="text-blue-600" size={64} />
                        </div>
                    </div>
                    <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
                        Devenez le CTO de Votre Santé Posturale
                    </h1>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto font-light">
                        Réalisez correctement vos mouvements sportifs et évitez les blessures grâce à nos conseils personnalisés
                    </p>
                    <button
                        onClick={() => navigate('/qcm')}
                        className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        Commencer le questionnaire
                        <ChevronRight size={24} />
                    </button>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mt-16">
                    <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 text-white border border-white/20 hover:bg-opacity-20 transition-all">
                        <Users className="mb-4" size={48} />
                        <h3 className="text-2xl font-bold mb-3">Profilage Personnalisé</h3>
                        <p className="text-blue-100">
                            Établissez votre profil sportif unique pour des recommandations adaptées
                        </p>
                    </div>

                    <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 text-white border border-white/20 hover:bg-opacity-20 transition-all">
                        <BookOpen className="mb-4" size={48} />
                        <h3 className="text-2xl font-bold mb-3">Instructions Détaillées</h3>
                        <p className="text-blue-100">
                            Suivez des instructions précises étape par étape pour chaque mouvement
                        </p>
                    </div>

                    <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 text-white border border-white/20 hover:bg-opacity-20 transition-all">
                        <ShoppingCart className="mb-4" size={48} />
                        <h3 className="text-2xl font-bold mb-3">Produits Recommandés</h3>
                        <p className="text-blue-100">
                            Découvrez les équipements Decathlon adaptés à votre pratique
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
