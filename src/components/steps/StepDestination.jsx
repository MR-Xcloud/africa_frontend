import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { Check } from 'lucide-react';

export const StepDestination = ({ onSubmit }) => {
  const [selected, setSelected] = useState([]);
  const NOT_SURE_ID = 'not_sure';

  const destinations = [
    { id: 'kenya', label: 'Kenya', flag: '🇰🇪' },
    { id: 'tanzania', label: 'Tanzania', flag: '🇹🇿' },
    { id: 'uganda', label: 'Uganda', flag: '🇺🇬' },
    { id: 'rwanda', label: 'Rwanda', flag: '🇷🇼' },
    { id: 'combined', label: 'Combined tours', flag: '🌍' },
    { id: 'not_sure', label: 'Not sure – recommend for me', flag: '✨' },
  ];

  const toggleDestination = (id) => {
    setSelected((prev) => {
      if (id === NOT_SURE_ID) {
        return prev.includes(NOT_SURE_ID) ? [] : [NOT_SURE_ID];
      }

      const withoutNotSure = prev.filter((d) => d !== NOT_SURE_ID);
      return withoutNotSure.includes(id)
        ? withoutNotSure.filter((d) => d !== id)
        : [...withoutNotSure, id];
    });
  };

  const handleContinue = () => {
    if (selected.length > 0) {
      onSubmit(selected);
    }
  };

  return (
    <div className="space-y-4">
      {/* Remove default AI message, let ChatContainer handle it */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
      >
        {destinations.map((dest, index) => (
          <motion.button
            key={dest.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            onClick={() => toggleDestination(dest.id)}
            className={`relative overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
              selected.includes(dest.id)
                ? 'border-[#2C5F63] bg-[#2C5F63]/10'
                : 'border-gray-200 hover:border-[#2C5F63] bg-white'
            } shadow-md hover:shadow-lg p-4`}
            data-testid={`destination-${dest.id}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{dest.flag}</span>
                <span className="font-medium text-gray-800">{dest.label}</span>
              </div>
              {selected.includes(dest.id) && (
                <div className="w-6 h-6 rounded-full bg-[#2C5F63] flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          </motion.button>
        ))}
      </motion.div>

      {selected.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            onClick={handleContinue}
            className="w-full bg-[#2C5F63] hover:bg-[#234B4E] text-white rounded-full px-6 py-3 font-medium transition-all shadow-lg hover:shadow-xl mt-4"
            data-testid="continue-destination"
          >
            Continue with {selected.length} destination{selected.length > 1 ? 's' : ''}
          </Button>
        </motion.div>
      )}
    </div>
  );
};
