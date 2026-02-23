import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, RefreshCw } from 'lucide-react';
import { BotAvatar } from './chat/BotAvatar';
import { MessageBubble } from './chat/MessageBubble';
import { StepLeadForm } from './steps/StepLeadForm';
import { StepTripType } from './steps/StepTripType';
import { StepDestination } from './steps/StepDestination';
import { StepDates } from './steps/StepDates';
import { StepTravelers } from './steps/StepTravelers';
import { StepStyle } from './steps/StepStyle';
import { StepSpecialRequest } from './steps/StepSpecialRequest';
import { StepConsent } from './steps/StepConsent';
import { StepConfirmation } from './steps/StepConfirmation';
import { leadsAPI } from '../services/api';
import { toast } from './ui/sonner';

export const ChatContainer = () => {
  const [currentStep, setCurrentStep] = useState('lead');
  const [leadId, setLeadId] = useState(null);
  const [referenceId, setReferenceId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [formData, setFormData] = useState({
    trip_type: null,
    destinations: [],
    travel_start_date: null,
    travel_end_date: null,
    adults: null,
    children: null,
    style: null,
    special_request: '',
  });

  const chatContainerRef = useRef(null);

  const scrollToTop = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = 0;
    }
  };

  useEffect(() => {
    scrollToTop();
  }, [currentStep]);

  const stepSequence = [
    'lead',
    'trip_type',
    'destination',
    'dates',
    'adults',
    'children',
    'style',
    'special_request',
    'consent',
    'confirmation',
  ];

  const getStepIndex = () => stepSequence.indexOf(currentStep);
  const progress = ((getStepIndex() + 1) / stepSequence.length) * 100;

  const handleLeadSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await leadsAPI.init(data);
      setLeadId(response.lead_id);
      setReferenceId(response.reference_id);
      setUserName(data.full_name.split(' ')[0]);
      
      setChatHistory([
        { message: `Welcome, ${data.full_name.split(' ')[0]}!`, type: 'bot' },
      ]);
      toast.success('Thank You!');
      setCurrentStep('trip_type');
    } catch (error) {
      console.error('Lead init error:', error);
      toast.error('Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateLead = async (data) => {
    if (!leadId) return;
    setLoading(true);
    try {
      await leadsAPI.update(leadId, data);
      setFormData({ ...formData, ...data });
    } catch (error) {
      console.error('Lead update error:', error);
      toast.error('Failed to update. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleTripTypeSelect = async (tripType) => {
    await updateLead({ trip_type: tripType });
    if (tripType === 'safari') {
      setChatHistory([
        { message: 'Amazing choice!, Africa safaris are truly unforgettable.', type: 'bot' },
        // { message: 'Africa safaris are truly unforgettable.', type: 'bot' },
        { message: 'Which destination are you interested in? (You can choose one or more)', type: 'bot' }
      ]);
      setCurrentStep('destination');
    } else {
      setChatHistory([
        { message:
          tripType === 'beach' ? 'Beautiful choice! Beaches are pure paradise.' :
          tripType === 'adventure' ? 'Exciting choice! Adventure trips are full of thrills.' :
          tripType === 'honeymoon' ? 'How romantic! Your honeymoon will be magical.' :
          tripType === 'not_sure' ? 'No worries at all! Let’s find your perfect trip together.' : '',
          type: 'bot'
        }
      ]);
      setCurrentStep('dates');
    }
  };

  const handleDestinationSubmit = async (destinations) => {
    await updateLead({ destinations });
    if (destinations.includes('not_sure')) {
      setChatHistory([
        { message: 'No problem at all', type: 'bot' },
        { message: 'Let me ask you a quick question so I can suggest the best option.', type: 'bot' },
        { message: 'When are you planning to travel?', type: 'bot' }
      ]);
      setCurrentStep('dates');
    } else {
      setChatHistory([]);
      setCurrentStep('dates');
    }
  };

  const handleDatesSubmit = async (dates) => {
    await updateLead(dates);
    setChatHistory([
      { message: 'Perfect, Thanks for sharing!', type: 'bot' },
      // { message: 'Thanks for sharing!', type: 'bot' },
      { message: 'This helps me plan the best experience based on season and wildlife movement.', type: 'bot' },
      // { message: 'How many people will be travelling?', type: 'bot' }
    ]);
    setCurrentStep('adults');
  };

  const handleTravelersSubmit = async (data) => {
    const key = Object.keys(data)[0];
    await updateLead(data);
    if (key === 'adults') {
      setChatHistory([
        { message: 'Great! thank you', type: 'bot' },
        { message: 'How many children below 11 years will be travelling?', type: 'bot' }
      ]);
      setCurrentStep('children');
    } else if (key === 'children') {
      setChatHistory([
        { message: 'Lovely, thanks for letting me know.', type: 'bot' },
        { message: 'I’ll make sure the itinerary is comfortable and suitable for everyone.', type: 'bot' },
        { message: 'Which style suits you best?', type: 'bot' },
        { message: 'Luxury', type: 'bot' },
        { message: 'Mid- range', type: 'bot' },
        { message: 'safe/clean/comfortable/affordable', type: 'bot' }
      ]);
      setCurrentStep('style');
    }
  };

  const handleStyleSelect = async (style) => {
    await updateLead({ style });
    setChatHistory([
      { message: 'Excellent choice', type: 'bot' },
      { message: '✨', type: 'bot' },
      { message: 'I’ll design options that match your comfort level and experience expectations.', type: 'bot' },
      { message: 'Anything special you ‘d love to include in your trip (optional)', type: 'bot' }
    ]);
    setCurrentStep('special_request');
  };

  const handleSpecialRequestSubmit = async (data) => {
    await updateLead(data);
    setCurrentStep('consent');
  };

  const handleConsentSubmit = async (data) => {
    setLoading(true);
    try {
      await leadsAPI.submit(leadId, data);
      setChatHistory([
        { message: 'Thank you so much for sharing your plans with us. Our travel expert is personally reviewing your details and will soon get back to you with a thoughtfully crafted package designed just for your dream trip.', type: 'bot' }
      ]);
      setCurrentStep('confirmation');
      toast.success('Your inquiry has been submitted!');
    } catch (error) {
      console.error('Submit error:', error);
      toast.error('Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    const currentIndex = getStepIndex();
    if (currentIndex > 0) {
      const prevStep = stepSequence[currentIndex - 1];
      
      // Skip destination if trip type is not safari
      if (prevStep === 'destination' && formData.trip_type !== 'safari') {
        setCurrentStep('trip_type');
      } else {
        setCurrentStep(prevStep);
      }
    }
  };

  const handleStartOver = () => {
    setCurrentStep('lead');
    setLeadId(null);
    setReferenceId(null);
    setUserName('');
    setChatHistory([]);
    setFormData({
      trip_type: null,
      destinations: [],
      travel_start_date: null,
      travel_end_date: null,
      adults: null,
      children: null,
      style: null,
      special_request: '',
    });
  };

  const canGoBack = currentStep !== 'lead' && currentStep !== 'confirmation';

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative p-4 md:p-8 bg-cover bg-center" style={{
      backgroundImage: 'url("https://images.pexels.com/photos/6790680/pexels-photo-6790680.jpeg?auto=compress&cs=tinysrgb&w=1920")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}>
      <div className="max-w-2xl w-full mx-auto h-[85vh] md:h-[800px] relative flex flex-col shadow-2xl rounded-3xl overflow-hidden border border-white/20 backdrop-blur-sm bg-white/90">
        {/* Progress Bar */}
        <div className="h-1.5 bg-gray-100 w-full absolute top-0 left-0 z-20">
          <motion.div
            className="h-full bg-gradient-to-r from-[#8C6A4B] to-[#2C5F63]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Chat Content */}
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto p-6 md:p-8 pt-10" 
          data-testid="chat-container"
        >
          <BotAvatar />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentStep === 'lead' && (
                <StepLeadForm onSubmit={handleLeadSubmit} loading={loading} />
              )}
              {currentStep === 'trip_type' && (
                <StepTripType onSelect={handleTripTypeSelect} userName={userName} />
              )}
              {currentStep === 'destination' && (
                <>
                  {chatHistory.map((item, idx) => (
                    <MessageBubble key={idx} message={item.message} type={item.type} />
                  ))}
                  <StepDestination onSubmit={handleDestinationSubmit}/>
                </>
              )}
              {currentStep === 'dates' && (
                <>
                  {chatHistory.map((item, idx) => (
                    <MessageBubble key={idx} message={item.message} type={item.type} />
                  ))}
                  <StepDates onSubmit={handleDatesSubmit} />
                </>
              )}
              {currentStep === 'adults' && (
                <>
                  {chatHistory.map((item, idx) => (
                    <MessageBubble key={idx} message={item.message} type={item.type} />
                  ))}
                  <StepTravelers onSubmit={handleTravelersSubmit} currentStep="adults" />
                </>
              )}
              {currentStep === 'children' && (
                <>
                  {chatHistory.map((item, idx) => (
                    <MessageBubble key={idx} message={item.message} type={item.type} />
                  ))}
                  <StepTravelers onSubmit={handleTravelersSubmit} currentStep="children" />
                </>
              )}
              {currentStep === 'style' && (
                <>
                  {chatHistory.map((item, idx) => (
                    <MessageBubble key={idx} message={item.message} type={item.type} />
                  ))}
                  <StepStyle onSelect={handleStyleSelect} />
                </>
              )}
              {currentStep === 'special_request' && (
                <>
                  {chatHistory.map((item, idx) => (
                    <MessageBubble key={idx} message={item.message} type={item.type} />
                  ))}
                  <StepSpecialRequest onSubmit={handleSpecialRequestSubmit} />
                </>
              )}
              {currentStep === 'consent' && (
                <StepConsent onSubmit={handleConsentSubmit} loading={loading} />
              )}
              {currentStep === 'confirmation' && (
                <>
                  {chatHistory.map((item, idx) => (
                    <MessageBubble key={idx} message={item.message} type={item.type} />
                  ))}
                  <StepConfirmation referenceId={referenceId} onStartOver={handleStartOver} />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        {currentStep !== 'confirmation' && (
          <div className="p-4 bg-white/80 backdrop-blur-md border-t border-gray-100">
            <div className="flex gap-3 max-w-md mx-auto">
              {canGoBack && (
                <button
                  onClick={handleBack}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-gray-200 hover:border-[#2C5F63] text-gray-700 hover:text-[#2C5F63] transition-all"
                  data-testid="back-button"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
              )}
              <button
                onClick={handleStartOver}
                className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-gray-200 hover:border-[#E69F5C] text-gray-700 hover:text-[#E69F5C] transition-all ml-auto"
                data-testid="start-over-nav-button"
              >
                <RefreshCw className="w-4 h-4" />
                Start Over
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
