import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageBubble } from '../chat/MessageBubble';
import { Star, DollarSign, Heart } from 'lucide-react';

export const StepStyle = ({ onSelect }) => {
  const [selected, setSelected] = useState(null);

  const styles = [
    {
      id: 'luxury',
      label: 'Luxury',
      description: 'Premium lodges & exclusive experiences',
      icon: Star,
      color: 'text-yellow-600',
    },
    {
      id: 'mid-range',
      label: 'Mid-range',
      description: 'Great comfort with excellent value',
      icon: Heart,
      color: 'text-[#2C5F63]',
    },
    {
      id: 'affordable',
      label: 'Safe/Clean/Comfortable/Affordable',
      description: 'Budget-friendly without compromise',
      icon: DollarSign,
      color: 'text-green-600',
    },
  ];

  const handleSelect = (style) => {
    setSelected(style.id);
    setTimeout(() => {
      onSelect(style.id);
    }, 300);
  };

  return (
    <div className="space-y-4">
      <MessageBubble
        message="What style of travel suits you best?"
        type="bot"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-3"
      >
        {styles.map((style, index) => {
          const Icon = style.icon;
          return (
            <motion.button
              key={style.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              onClick={() => handleSelect(style)}
              className={`w-full relative overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                selected === style.id
                  ? 'border-[#E69F5C] bg-[#E69F5C]/10'
                  : 'border-gray-200 hover:border-[#E69F5C] bg-white'
              } shadow-md hover:shadow-lg p-5`}
              data-testid={`style-${style.id}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-full bg-gray-50 ${style.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-gray-800 text-lg">{style.label}</h3>
                  <p className="text-sm text-gray-600 mt-1">{style.description}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
};
