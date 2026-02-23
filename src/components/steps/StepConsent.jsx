import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageBubble } from '../chat/MessageBubble';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Loader2, Shield } from 'lucide-react';

export const StepConsent = ({ onSubmit, loading }) => {
  const [consent, setConsent] = useState(false);
  const [channels, setChannels] = useState({
    email: false,
    whatsapp: false,
    phone: false,
  });
  const [preferredTime, setPreferredTime] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!consent) {
      setError('Please agree to be contacted by AfricaSights');
      return;
    }

    if (!channels.email && !channels.whatsapp && !channels.phone) {
      setError('Please select at least one contact method');
      return;
    }

    onSubmit({
      consent_given: true,
      contact_email: channels.email,
      contact_whatsapp: channels.whatsapp,
      contact_phone: channels.phone,
      preferred_contact_time: channels.phone ? preferredTime : '',
    });
  };

  const atLeastOneChannel = channels.email || channels.whatsapp || channels.phone;

  return (
    <div className="space-y-4">
      <MessageBubble
        message="Almost there! Just need your permission to get in touch with you."
        type="bot"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-6 space-y-5"
      >
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
          <Shield className="w-6 h-6 text-[#2C5F63]" />
          <h3 className="font-semibold text-gray-800">Your Consent</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="consent"
              checked={consent}
              onCheckedChange={(checked) => {
                setConsent(checked);
                setError('');
              }}
              data-testid="consent-checkbox"
            />
            <Label
              htmlFor="consent"
              className="text-sm text-gray-700 leading-relaxed cursor-pointer"
            >
              I agree to be contacted by AfricaSights travel experts regarding my trip inquiry *
            </Label>
          </div>

          <div className="pl-7 space-y-3 border-l-2 border-gray-100 ml-2">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Preferred contact method(s):
            </p>

            <div className="flex items-start space-x-3">
              <Checkbox
                id="email"
                checked={channels.email}
                onCheckedChange={(checked) => {
                  setChannels({ ...channels, email: checked });
                  setError('');
                }}
                data-testid="channel-email"
              />
              <Label htmlFor="email" className="text-sm text-gray-700 cursor-pointer">
                Email
              </Label>
            </div>

            <div className="flex items-start space-x-3">
              <Checkbox
                id="whatsapp"
                checked={channels.whatsapp}
                onCheckedChange={(checked) => {
                  setChannels({ ...channels, whatsapp: checked });
                  setError('');
                }}
                data-testid="channel-whatsapp"
              />
              <Label htmlFor="whatsapp" className="text-sm text-gray-700 cursor-pointer">
                WhatsApp
              </Label>
            </div>

            <div className="flex items-start space-x-3">
              <Checkbox
                id="phone"
                checked={channels.phone}
                onCheckedChange={(checked) => {
                  setChannels({ ...channels, phone: checked });
                  setError('');
                }}
                data-testid="channel-phone"
              />
              <Label htmlFor="phone" className="text-sm text-gray-700 cursor-pointer">
                Phone Call
              </Label>
            </div>

            {channels.phone && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="ml-6 mt-2"
              >
                <Label htmlFor="preferred_time" className="text-sm text-gray-600">
                  Preferred contact time (optional)
                </Label>
                <Input
                  id="preferred_time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  placeholder="e.g., Weekday mornings, 2-4 PM EST"
                  className="mt-1"
                  data-testid="preferred-time-input"
                />
              </motion.div>
            )}
          </div>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-500 text-sm"
            data-testid="consent-error"
          >
            {error}
          </motion.p>
        )}

        <Button
          onClick={handleSubmit}
          disabled={!consent || !atLeastOneChannel || loading}
          className="w-full bg-[#2C5F63] hover:bg-[#234B4E] text-white rounded-full px-6 py-3 font-medium transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
          data-testid="submit-consent"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            'Submit My Travel Inquiry'
          )}
        </Button>
      </motion.div>
    </div>
  );
};
