import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

const ScrollTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () =>
      window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10 pointer-events-none"
      }`}
    >
      <div className="w-12 h-12 rounded-full bg-[#6B8E23] hover:bg-[#56721d] text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110">
        <ChevronUp size={22} />
      </div>
    </button>
  );
};

export default ScrollTop;