import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageBubble } from '../chat/MessageBubble';
import { Button } from '../ui/button';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

export const StepDates = ({ onSubmit }) => {
  const [dateRange, setDateRange] = useState({
    from: null,
    to: null,
  });
  const [error, setError] = useState('');

  const handleDateChange = (range) => {
    setDateRange(range || { from: null, to: null });
    setError('');
  };

  const handleSubmit = () => {
    if (!dateRange.from || !dateRange.to) {
      setError('Please select both start and end dates');
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (dateRange.from < today) {
      setError('Start date cannot be in the past');
      return;
    }

    if (dateRange.to <= dateRange.from) {
      setError('End date must be after start date');
      return;
    }

    onSubmit({
      travel_start_date: format(dateRange.from, 'yyyy-MM-dd'),
      travel_end_date: format(dateRange.to, 'yyyy-MM-dd'),
    });
  };

  const isValidRange = dateRange.from && dateRange.to;
  const formattedFrom = dateRange.from ? format(dateRange.from, 'LLL dd, y') : null;
  const formattedTo = dateRange.to ? format(dateRange.to, 'LLL dd, y') : null;

  return (
    <div className="space-y-4">
      <MessageBubble
        message="Perfect! When are you planning to travel?"
        type="bot"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
      >
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Select Travel Dates</label>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full justify-start text-left font-normal h-auto py-3',
                  !dateRange.from && 'text-muted-foreground',
                  isValidRange && 'border-[#2C5F63] border-2 bg-[#2C5F63]/5'
                )}
                data-testid="date-picker-trigger"
              >
                <CalendarIcon className="mr-2 h-4 w-4 flex-shrink-0" />
                <div className="flex-1">
                  {dateRange.from ? (
                    <div className="space-y-1">
                      <div className="font-semibold text-[#2C5F63]">
                        From: {formattedFrom}
                      </div>
                      <div className="text-sm text-[#2C5F63]">
                        To: {formattedTo || 'Select end date'}
                      </div>
                      {dateRange.to && (
                        <div className="text-xs text-gray-500">
                          {Math.ceil((dateRange.to - dateRange.from) / (1000 * 60 * 60 * 24))} days
                        </div>
                      )}
                    </div>
                  ) : (
                    <span>Pick your travel dates</span>
                  )}
                </div>
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto p-4 bg-white rounded-2xl shadow-xl border border-gray-200"
              align="start"
            >
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-2 text-sm">
                    <span className="block text-xs text-gray-500">From</span>
                    <span className="font-medium text-gray-800">{formattedFrom || 'Not selected'}</span>
                  </div>
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-2 text-sm">
                    <span className="block text-xs text-gray-500">To</span>
                    <span className="font-medium text-gray-800">{formattedTo || 'Not selected'}</span>
                  </div>
                </div>
                <div className="flex justify-center">
                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={handleDateChange}
                  numberOfMonths={2}
                  disabled={(date) => date < new Date()}
                  data-testid="date-calendar"
                  className="rounded-xl bg-white"
                />
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {error && (
            <p className="text-red-500 text-sm" data-testid="date-error">{error}</p>
          )}
          
          {isValidRange && !error && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-[#2C5F63] font-medium"
            >
              ✓ Dates selected! Click Continue below.
            </motion.p>
          )}
        </div>

        <Button
          onClick={handleSubmit}
          disabled={!isValidRange}
          className={cn(
            "w-full rounded-full px-6 py-3 font-medium transition-all shadow-lg",
            isValidRange 
              ? "bg-[#2C5F63] hover:bg-[#234B4E] text-white hover:shadow-xl hover:-translate-y-0.5" 
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          )}
          data-testid="continue-dates"
        >
          {isValidRange ? 'Continue to Travelers' : 'Select dates to continue'}
        </Button>
      </motion.div>
    </div>
  );
};
