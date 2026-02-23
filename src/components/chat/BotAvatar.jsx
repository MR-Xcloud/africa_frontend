export const BotAvatar = () => {
  return (
    <div className="flex items-center gap-3 mb-6" data-testid="bot-avatar">
      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#E69F5C] shadow-md">
        <img
          src="https://images.unsplash.com/photo-1580684828750-34199f28ef2a?auto=compress&cs=tinysrgb&w=200"
          alt="Travel Guide"
          className="w-full h-full object-cover"
        />
      </div>
      <div>
        <h3 className="font-semibold text-gray-800">Your Travel Guide</h3>
        <p className="text-sm text-gray-500">AfricaSights Expert</p>
      </div>
    </div>
  );
};
