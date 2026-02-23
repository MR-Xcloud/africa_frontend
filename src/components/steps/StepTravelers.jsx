import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageBubble } from '../chat/MessageBubble';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Users } from 'lucide-react';

export const StepTravelers = ({ onSubmit, currentStep }) => {
  const [adults, setAdults] = useState(null);
  const [children, setChildren] = useState(null);
  const [customAdults, setCustomAdults] = useState('');
  const [customChildren, setCustomChildren] = useState('');
  const [error, setError] = useState('');

  const isAdultsStep = currentStep === 'adults';
  const counts = [1, 2, 3, 4, 5];

  const handleSelect = (value) => {
    setError('');
    if (isAdultsStep) {
      setAdults(value);
      if (value !== '5+') {
        setTimeout(() => onSubmit({ adults: parseInt(value) }), 300);
      }
    } else {
      setChildren(value);
      if (value !== '5+') {
        setTimeout(() => onSubmit({ children: parseInt(value) }), 300);
      }
    }
  };

  const handleCustomSubmit = () => {
    const value = isAdultsStep ? customAdults : customChildren;
    const num = parseInt(value);

    if (!value || num < 1) {
      setError(isAdultsStep ? 'Please enter at least 1 adult' : 'Please enter a valid number');
      return;
    }

    if (isAdultsStep && num < 1) {
      setError('At least 1 adult is required');
      return;
    }

    onSubmit(isAdultsStep ? { adults: num } : { children: num });
  };

  const message = isAdultsStep
    ? 'How many adults will be traveling?'
    : 'How many children below 11 years will be joining?';

  const selected = isAdultsStep ? adults : children;

  return (
    <div className="space-y-4">
      <MessageBubble message={message} type="bot" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {counts.map((count, index) => (
            <motion.button
              key={count}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              onClick={() => handleSelect(count.toString())}
              className={`relative overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                selected === count.toString()
                  ? 'border-[#2C5F63] bg-[#2C5F63]/10'
                  : 'border-gray-200 hover:border-[#2C5F63] bg-white'
              } shadow-md hover:shadow-lg p-4 aspect-square flex items-center justify-center`}
              data-testid={`count-${count}`}
            >
              <span className="text-2xl font-bold text-gray-800">{count}</span>
            </motion.button>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + 5 * 0.05 }}
            onClick={() => handleSelect('5+')}
            className={`relative overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
              selected === '5+'
                ? 'border-[#2C5F63] bg-[#2C5F63]/10'
                : 'border-gray-200 hover:border-[#2C5F63] bg-white'
            } shadow-md hover:shadow-lg p-4 aspect-square flex items-center justify-center`}
            data-testid="count-5-plus"
          >
            <span className="text-2xl font-bold text-gray-800">5+</span>
          </motion.button>
        </div>

        {selected === '5+' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-4 space-y-3"
          >
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#2C5F63]" />
              <label className="text-sm font-medium text-gray-700">
                Enter exact number
              </label>
            </div>
            <Input
              type="number"
              min={isAdultsStep ? "1" : "0"}
              placeholder={isAdultsStep ? "e.g., 6" : "e.g., 6"}
              value={isAdultsStep ? customAdults : customChildren}
              onChange={(e) =>
                isAdultsStep
                  ? setCustomAdults(e.target.value)
                  : setCustomChildren(e.target.value)
              }
              data-testid="custom-count-input"
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <Button
              onClick={handleCustomSubmit}
              className="w-full bg-[#2C5F63] hover:bg-[#234B4E] text-white rounded-full"
              data-testid="submit-custom-count"
            >
              Continue
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
