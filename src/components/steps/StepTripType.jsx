import { motion } from 'framer-motion';
import { MessageBubble } from '../chat/MessageBubble';
import { useState } from 'react';

export const StepTripType = ({ onSelect, userName }) => {
  const [selected, setSelected] = useState(null);

  const tripTypes = [
    {
      id: 'safari',
      label: 'Safari Adventure',
      image: 'https://images.unsplash.com/photo-1548781612-d0b9cdefd259?auto=compress&cs=tinysrgb&w=400',
      emoji: '🦁',
    },
    {
      id: 'beach',
      label: 'Beach Holiday (Zanzibar)',
      image: 'https://images.unsplash.com/photo-1769961262833-b048f52633a8?auto=compress&cs=tinysrgb&w=400',
      emoji: '🏖️',
    },
    {
      id: 'adventure',
      label: 'Adventure Trip',
      image: 'https://images.unsplash.com/photo-1577971132997-c10be9372519?auto=compress&cs=tinysrgb&w=400',
      emoji: '🏔️',
    },
    {
      id: 'honeymoon',
      label: 'Honeymoon Special',
      image: 'https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg?auto=compress&cs=tinysrgb&w=400',
      emoji: '💑',
    },
    {
      id: 'not_sure',
      label: 'Not Sure Yet',
      image: null,
      emoji: '🤔',
    },
  ];

  const handleSelect = (tripType) => {
    setSelected(tripType.id);
    setTimeout(() => {
      onSelect(tripType.id);
    }, 300);
  };

  return (
    <div className="space-y-4">
      <MessageBubble
        message={`Wonderful, ${userName}! What kind of African experience are you dreaming of?`}
        type="bot"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {tripTypes.map((trip, index) => (
          <motion.button
            key={trip.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            onClick={() => handleSelect(trip)}
            className={`relative overflow-hidden rounded-xl border-2 transition-all cursor-pointer group ${
              selected === trip.id
                ? 'border-[#E69F5C] bg-[#E69F5C]/10'
                : 'border-transparent hover:border-[#E69F5C] bg-white'
            } shadow-md hover:shadow-lg p-4`}
            data-testid={`trip-type-${trip.id}`}
          >
            {trip.image && (
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                <img
                  src={trip.image}
                  alt={trip.label}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="relative z-10 flex items-center gap-3">
              <span className="text-3xl">{trip.emoji}</span>
              <span className="font-medium text-gray-800 text-left">{trip.label}</span>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};
