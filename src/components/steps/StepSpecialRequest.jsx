import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageBubble } from '../chat/MessageBubble';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { MessageSquare } from 'lucide-react';

export const StepSpecialRequest = ({ onSubmit }) => {
  const [request, setRequest] = useState('');
  const maxChars = 1000;

  const handleSubmit = () => {
    onSubmit({ special_request: request });
  };

  const handleSkip = () => {
    onSubmit({ special_request: '' });
  };

  return (
    <div className="space-y-4">
      <MessageBubble
        message="Do you have any special requests or preferences for your trip? (Optional)"
        type="bot"
      />
      <MessageBubble
        message="This could be dietary requirements, celebration occasions, accessibility needs, or anything else we should know."
        type="bot"
        delay={0.2}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
      >
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare className="w-5 h-5 text-[#2C5F63]" />
          <label className="text-sm font-medium text-gray-700">
            Your special requests
          </label>
        </div>

        <Textarea
          value={request}
          onChange={(e) => setRequest(e.target.value.slice(0, maxChars))}
          placeholder="E.g., We're celebrating our anniversary, vegetarian meals preferred, need wheelchair access..."
          className="min-h-[120px] resize-none"
          data-testid="special-request-textarea"
        />

        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500">
            {request.length}/{maxChars} characters
          </span>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleSkip}
            variant="outline"
            className="flex-1 rounded-full"
            data-testid="skip-special-request"
          >
            Skip
          </Button>
          <Button
            onClick={handleSubmit}
            className="flex-1 bg-[#2C5F63] hover:bg-[#234B4E] text-white rounded-full"
            data-testid="submit-special-request"
          >
            Continue
          </Button>
        </div>
      </motion.div>
    </div>
  );
};
