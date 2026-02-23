import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageBubble } from '../chat/MessageBubble';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Loader2 } from 'lucide-react';

export const StepLeadForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    return /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/.test(phone);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Invalid phone format';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  const isValid = formData.full_name && formData.email && formData.phone;

  return (
    <div className="space-y-4">
      <MessageBubble
        message={
          <span>
            Hi <span role="img" aria-label="wave">👋</span> <br/>
            <b>Welcome to Africasights!</b> <span role="img" aria-label="binoculars">🦍</span><span role="img" aria-label="mountain">⛰️</span>
          </span>
        }
        type="bot"
      />
      <MessageBubble
        message={
          <span>
            I’m your personal travel assistant.<br/>
            We specialise in <b>Uganda safaris</b>, <b>Gorilla trekking</b>, and <b>East Africa combined tours</b>.<br/>
          </span>
        }
        type="bot"
        delay={0.15}
      />
      <MessageBubble
        message={
          <span>
          You're in safe hands.
          </span>
        }
        type="bot"
        delay={0.15}
      />
      <MessageBubble
        message={
          <span>
          Our local travel experts personally design every trip to make your Uganda and East 
Africa experience unforgettable.
          </span>
        }
        type="bot"
        delay={0.15}
      />
      {/* <MessageBubble
        // message={
        //   // <span>
        //   //   <span role="img" aria-label="check">✅</span> <b>Lead Capture (Soft but Direct)</b><br/>
        //   //   Before we start, may I have your details so I can send your custom itinerary and quote?
        //   // </span>
        // }
        type="bot"
        delay={0.3}
      /> */}

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
        data-testid="lead-form"
      >
        <div>
          <Label htmlFor="full_name" className="text-gray-700 font-medium">
            Full Name *
          </Label>
          <Input
            id="full_name"
            data-testid="input-full-name"
            value={formData.full_name}
            onChange={(e) => {
              setFormData({ ...formData, full_name: e.target.value });
              setErrors({ ...errors, full_name: '' });
            }}
            placeholder="John Doe"
            className="mt-1"
          />
          {errors.full_name && (
            <p className="text-red-500 text-sm mt-1">{errors.full_name}</p>
          )}
        </div>

        <div>
          <Label htmlFor="email" className="text-gray-700 font-medium">
            Email Address *
          </Label>
          <Input
            id="email"
            data-testid="input-email"
            type="email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              setErrors({ ...errors, email: '' });
            }}
            placeholder="john@example.com"
            className="mt-1"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <Label htmlFor="phone" className="text-gray-700 font-medium">
            WhatsApp / Phone *
          </Label>
          <Input
            id="phone"
            data-testid="input-phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => {
              setFormData({ ...formData, phone: e.target.value });
              setErrors({ ...errors, phone: '' });
            }}
            placeholder="+1 234 567 8900"
            className="mt-1"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={!isValid || loading}
          className="w-full bg-[#2C5F63] hover:bg-[#234B4E] text-white rounded-full px-6 py-3 font-medium transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
          data-testid="submit-lead-form"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please wait...
            </>
          ) : (
            <span><span role="img" aria-label="check"></span> Submit and Continue</span>
          )}
        </Button>
      </motion.form>
    </div>
  );
};
