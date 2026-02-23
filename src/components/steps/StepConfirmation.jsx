import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { CheckCircle2, RefreshCw } from 'lucide-react';

export const StepConfirmation = ({ referenceId, onStartOver }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center text-center space-y-6 py-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center"
      >
        <CheckCircle2 className="w-12 h-12 text-green-600" />
      </motion.div>

      <div className="space-y-3">
        <h2 className="text-3xl font-bold text-gray-800" style={{ fontFamily: 'Playfair Display, serif' }}>
          Thank You!
        </h2>
        <p className="text-lg text-gray-600 max-w-md">
          Our travel expert is reviewing your request and will be in touch shortly.
        </p>
      </div>

      {/* <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md border border-[#E69F5C]/20">
        <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">Your Reference ID</p>
        <p
          className="text-2xl font-bold text-[#2C5F63] font-mono"
          data-testid="reference-id"
        >
          {referenceId}
        </p>
        <p className="text-sm text-gray-500 mt-3">
          Please save this ID for your records. You can use it to track your inquiry.
        </p>
      </div> */}

      <div className="pt-6">
        <Button
          onClick={onStartOver}
          variant="outline"
          className="rounded-full px-8 py-3 border-2 border-[#2C5F63] text-[#2C5F63] hover:bg-[#2C5F63] hover:text-white transition-all"
          data-testid="start-over-button"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Plan Another Trip
        </Button>
      </div>
    </motion.div>
  );
};
