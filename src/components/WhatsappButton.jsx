import { MessageCircle } from "lucide-react";

const WhatsappButton = () => {
  const phoneNumber = "919876543210";

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 group"
      aria-label="WhatsApp"
    >
      {/* Pulse Ring */}

      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />

      {/* Main Button */}

      <div className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] shadow-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110">
        <MessageCircle
          size={28}
          className="text-white"
        />
      </div>
    </a>
  );
};

export default WhatsappButton;