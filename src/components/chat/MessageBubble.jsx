import { motion } from 'framer-motion';

export const MessageBubble = ({ message, type, delay = 0 }) => {
  const isBot = type === 'bot';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4`}
      data-testid={`message-${type}`}
    >
      <div
        className={`${
          isBot
            ? 'bg-white text-gray-800 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100'
            : 'bg-[#8C6A4B] text-white rounded-2xl rounded-tr-sm shadow-md'
        } p-4 max-w-[85%]`}
      >
        <p className="text-base leading-relaxed">{message}</p>
      </div>
    </motion.div>
  );
};
