import type { Exercise, QcmQuestion } from './types';

export const initialProfile = {
    level: '',
    sports: [],
    frequency: '',
    injuries: '',
    goals: []
};

export const qcmQuestions: QcmQuestion[] = [
    {
        id: 'level',
        question: 'Quel est votre niveau sportif ?',
        options: ['Débutant', 'Intermédiaire', 'Avancé', 'Expert']
    },
    {
        id: 'sports',
        question: 'Quels sports pratiquez-vous ?',
        options: ['Musculation', 'Yoga', 'Cardio', 'Sports collectifs', 'Fitness'],
        multiple: true
    },
    {
        id: 'frequency',
        question: "Quelle est votre fréquence d'entraînement ?",
        options: ['Jamais', '1-2 fois/semaine', '3-4 fois/semaine', '5+ fois/semaine']
    },
    {
        id: 'goals',
        question: 'Quels sont vos objectifs ?',
        options: ['Perte de poids', 'Gain musculaire', 'Flexibilité', 'Bien-être général', 'Performance'],
        multiple: true
    }
];

export const exercises: Exercise[] = [
    {
        id: 1,
        name: 'Squat Parfait',
        category: 'Musculation',
        difficulty: 'Intermédiaire',
        duration: '3-4 séries de 12 répétitions',
        muscles: ['Quadriceps', 'Fessiers', 'Ischio-jambiers'],
        benefits: ['Renforce le bas du corps', 'Améliore la posture', 'Prévient les blessures'],
        instructions: [
            "Écartez les pieds à largeur d'épaules",
            'Gardez le dos droit et la poitrine sortie',
            "Descendez en poussant les fesses vers l'arrière",
            "Les genoux ne dépassent pas les orteils",
            'Remontez en poussant sur les talons'
        ],
        mistakes: [
            '❌ Dos courbé → Risque de blessure lombaire',
            "❌ Genoux vers l'intérieur → Risque aux genoux",
            '❌ Talons qui décollent → Perte d\'équilibre'
        ],
        products: [
            { name: 'Tapis de fitness', price: 19.99, url: '#' },
            { name: 'Kettlebell 8kg', price: 24.99, url: '#' }
        ]
    },
    {
        id: 2,
        name: 'Salutation au Soleil',
        category: 'Yoga',
        difficulty: 'Débutant',
        duration: '5-10 minutes',
        muscles: ['Corps entier', 'Souplesse', 'Équilibre'],
        benefits: ['Étire tout le corps', 'Renforce les muscles', 'Améliore la respiration'],
        instructions: [
            'Commencez debout, mains jointes devant la poitrine',
            'Levez les bras au-dessus de la tête en inspirant',
            'Penchez-vous en avant, mains vers le sol',
            'Passez en planche puis en chien tête en bas',
            'Revenez lentement à la position debout'
        ],
        mistakes: [
            '❌ Respiration bloquée → Tension musculaire',
            '❌ Mouvements brusques → Risque d\'élongation',
            '❌ Dos rond → Mauvaise posture'
        ],
        products: [
            { name: 'Tapis de yoga premium', price: 29.99, url: '#' },
            { name: 'Bloc de yoga', price: 9.99, url: '#' }
        ]
    },
    {
        id: 3,
        name: 'Pompes Correctes',
        category: 'Musculation',
        difficulty: 'Intermédiaire',
        duration: '3 séries de 10-15 répétitions',
        muscles: ['Pectoraux', 'Triceps', 'Épaules', 'Abdominaux'],
        benefits: ['Renforce le haut du corps', 'Stabilité du tronc', 'Force fonctionnelle'],
        instructions: [
            'Position de planche, mains sous les épaules',
            'Corps aligné de la tête aux pieds',
            'Descendez en pliant les coudes à 90°',
            'Gardez les abdos contractés',
            'Remontez en poussant fort'
        ],
        mistakes: [
            '❌ Hanches qui tombent → Cambrure excessive',
            '❌ Coudes trop écartés → Stress sur les épaules',
            '❌ Descente partielle → Efficacité réduite'
        ],
        products: [
            { name: 'Poignées de pompes', price: 14.99, url: '#' },
            { name: 'Tapis de sol épais', price: 24.99, url: '#' }
        ]
    }
];
