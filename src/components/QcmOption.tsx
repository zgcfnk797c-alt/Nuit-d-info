import React from 'react';
import { Check } from 'lucide-react';

interface QcmOptionProps {
    option: string;
    isSelected: boolean;
    onClick: () => void;
}

const QcmOption: React.FC<QcmOptionProps> = ({ option, isSelected, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full p-6 rounded-xl border-2 transition-all text-left flex items-center justify-between ${isSelected
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-blue-300 bg-white hover:bg-gray-50'
                }`}
        >
            <span className="text-lg font-medium text-gray-800">{option}</span>
            {isSelected && <Check className="text-blue-500" size={24} />}
        </button>
    );
};

export default QcmOption;
