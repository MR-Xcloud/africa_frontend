import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ChevronRight } from 'lucide-react';

export const StepTravelers = ({ onSubmit, currentStep }) => {
  const [adults, setAdults] = useState(null);
  const [children, setChildren] = useState(null);
  const [customAdults, setCustomAdults] = useState('');
  const [customChildren, setCustomChildren] = useState('');
  const [error, setError] = useState('');

  const isAdultsStep = currentStep === 'adults';
  const counts = isAdultsStep ? [1, 2, 3, 4] : [0, 1, 2, 3, 4];

  const handleSelect = (value) => {
    setError('');
    if (isAdultsStep) {
      setAdults(value);
    } else {
      setChildren(value);
    }
  };

  const handleContinue = () => {
    const selectedValue = isAdultsStep ? adults : children;

    if (!selectedValue) {
      setError('Please select a number of travelers');
      return;
    }

    if (selectedValue === '5+') {
      const value = isAdultsStep ? customAdults : customChildren;
      const num = parseInt(value, 10);

      if (!value || Number.isNaN(num) || num < 1) {
        setError(isAdultsStep ? 'Please enter at least 1 adult' : 'Please enter a valid number');
        return;
      }

      onSubmit(isAdultsStep ? { adults: num } : { children: num });
      return;
    }

    onSubmit(isAdultsStep ? { adults: parseInt(selectedValue, 10) } : { children: parseInt(selectedValue, 10) });
  };

  const message = isAdultsStep
    ? 'How many people will be traveling?'
    : 'How many children below 11 years will be joining?';

  const selected = isAdultsStep ? adults : children;

  return (
    <div className="rounded-2xl border border-[#9FB8E6]/60 bg-gradient-to-br from-[#EEF4FF]/95 via-[#E7F0FF]/90 to-[#DCEAFF]/95 shadow-xl p-4 sm:p-5">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h3 className="text-[30px] leading-tight font-semibold text-[#27385B]">{message}</h3>

        <div className="grid grid-cols-2 gap-3">
          {counts.map((count, index) => (
            <motion.button
              key={count}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              onClick={() => handleSelect(count.toString())}
              className={`rounded-lg border-2 transition-all cursor-pointer ${
                selected === count.toString()
                  ? 'border-[#2F6EDB] bg-[#DDE9FF]'
                  : 'border-[#ABC1E9] bg-[#F3F7FF] hover:border-[#2F6EDB]'
              } h-16 flex items-center justify-center`}
              data-testid={`count-${count}`}
            >
              <span className="text-4xl font-semibold text-[#2A3D60]">{count}</span>
            </motion.button>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            onClick={() => handleSelect('5+')}
            className={`${isAdultsStep ? 'col-span-2 sm:justify-start' : 'col-span-1 justify-center'} rounded-lg border-2 transition-all cursor-pointer ${
              selected === '5+'
                ? 'border-[#2F6EDB] bg-[#DDE9FF]'
                : 'border-[#ABC1E9] bg-[#F3F7FF] hover:border-[#2F6EDB]'
            } h-16 px-5 flex items-center`}
            data-testid="count-5-plus"
          >
            <span className="text-4xl font-semibold text-[#2A3D60]">5+</span>
            <span className={`ml-3 text-[#5D79A6] ${isAdultsStep ? 'text-2xl' : 'text-lg'}`}>(Enter number)</span>
          </motion.button>
        </div>

        {selected === '5+' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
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
              className="h-12 bg-white border-[#ABC1E9] text-lg"
              data-testid="custom-count-input"
            />
          </motion.div>
        )}

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <Button
          onClick={handleContinue}
          className="w-full h-12 bg-gradient-to-r from-[#2F6EDB] to-[#1D63D5] hover:from-[#285FC0] hover:to-[#1758C2] text-white rounded-lg text-[30px] font-semibold"
          data-testid="submit-travelers"
        >
          Next <ChevronRight className="w-7 h-7 ml-1" />
        </Button>
      </motion.div>
    </div>
  );
};
