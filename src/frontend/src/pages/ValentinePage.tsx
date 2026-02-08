import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

export default function ValentinePage() {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isNoButtonRepositioned, setIsNoButtonRepositioned] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Calculate safe position for No button that doesn't overlap with Yes button or text
  const calculateSafePosition = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Define safe zones (padding from edges and center area for Yes button)
    const padding = 20;
    const centerExclusionWidth = 200;
    const centerExclusionHeight = 200;

    // Calculate available space
    const maxX = container.width - button.width - padding;
    const maxY = container.height - button.height - padding;

    let newX, newY;
    let attempts = 0;
    const maxAttempts = 50;

    do {
      // Generate random position
      newX = Math.random() * maxX + padding;
      newY = Math.random() * maxY + padding;

      // Check if position is outside center exclusion zone
      const centerX = container.width / 2;
      const centerY = container.height / 2;

      const isOutsideCenter =
        newX < centerX - centerExclusionWidth / 2 ||
        newX > centerX + centerExclusionWidth / 2 ||
        newY < centerY - centerExclusionHeight / 2 ||
        newY > centerY + centerExclusionHeight / 2;

      if (isOutsideCenter) {
        break;
      }

      attempts++;
    } while (attempts < maxAttempts);

    setNoButtonPosition({ x: newX, y: newY });
    setIsNoButtonRepositioned(true);
  };

  const handleNoButtonInteraction = (e: React.PointerEvent | React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    calculateSafePosition();
  };

  useEffect(() => {
    // Set initial position after mount
    if (containerRef.current && noButtonRef.current && !isNoButtonRepositioned) {
      const container = containerRef.current.getBoundingClientRect();
      const button = noButtonRef.current.getBoundingClientRect();
      
      // Initial position: right side of the buttons container
      setNoButtonPosition({
        x: container.width / 2 + 80,
        y: container.height / 2 - button.height / 2
      });
    }
  }, [isNoButtonRepositioned]);

  if (accepted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-700">
          <div className="space-y-4">
            <div className="flex justify-center gap-2">
              <Heart className="w-8 h-8 text-romantic-primary fill-romantic-primary animate-pulse" />
              <Heart className="w-10 h-10 text-romantic-primary fill-romantic-primary animate-pulse delay-100" />
              <Heart className="w-8 h-8 text-romantic-primary fill-romantic-primary animate-pulse delay-200" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-romantic-dark">
              Yay! 💕
            </h1>
            <p className="text-xl md:text-2xl text-romantic-medium font-medium">
              I knew it you choose me
            </p>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-primary/20 bg-white">
            <img
              src="/assets/generated/valentine-i-knew-it-you-choose-me-meme.dim_1024x1024.png"
              alt="I knew it you choose me"
              className="w-full h-auto"
            />
          </div>

          <p className="text-lg md:text-xl text-romantic-medium italic">
            Can't wait to celebrate Valentine's Day with you! ❤️
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4 relative overflow-hidden"
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Heart className="absolute top-[10%] left-[10%] w-12 h-12 text-romantic-primary/10 fill-romantic-primary/10 animate-float" />
        <Heart className="absolute top-[20%] right-[15%] w-8 h-8 text-romantic-primary/10 fill-romantic-primary/10 animate-float-delayed" />
        <Heart className="absolute bottom-[15%] left-[20%] w-10 h-10 text-romantic-primary/10 fill-romantic-primary/10 animate-float" />
        <Heart className="absolute bottom-[25%] right-[10%] w-14 h-14 text-romantic-primary/10 fill-romantic-primary/10 animate-float-delayed" />
        <Heart className="absolute top-[50%] left-[5%] w-6 h-6 text-romantic-primary/10 fill-romantic-primary/10 animate-float" />
        <Heart className="absolute top-[60%] right-[5%] w-8 h-8 text-romantic-primary/10 fill-romantic-primary/10 animate-float-delayed" />
      </div>

      <div className="max-w-2xl w-full text-center space-y-12 relative z-10">
        <div className="space-y-6">
          <div className="flex justify-center">
            <Heart className="w-20 h-20 md:w-24 md:h-24 text-romantic-primary fill-romantic-primary animate-heartbeat" />
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-romantic-dark leading-tight">
            Will you be my
            <span className="block text-romantic-primary mt-2">Valentine?</span>
          </h1>
          
          <p className="text-lg md:text-xl text-romantic-medium max-w-md mx-auto">
            I promise to make this Valentine's Day unforgettable! 💝
          </p>
        </div>

        <div className="relative h-32 md:h-40">
          {/* Yes button - always centered */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              onClick={() => setAccepted(true)}
              size="lg"
              className="bg-romantic-primary hover:bg-romantic-primary-dark text-white font-bold text-xl md:text-2xl px-12 py-8 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 border-4 border-white"
            >
              Yes! 💕
            </Button>
          </div>

          {/* No button - moves away on interaction */}
          <button
            ref={noButtonRef}
            onPointerEnter={handleNoButtonInteraction}
            onPointerDown={handleNoButtonInteraction}
            onTouchStart={handleNoButtonInteraction}
            onMouseEnter={handleNoButtonInteraction}
            style={{
              position: 'absolute',
              left: `${noButtonPosition.x}px`,
              top: `${noButtonPosition.y}px`,
              transition: isNoButtonRepositioned ? 'all 0.3s ease-out' : 'none',
            }}
            className="bg-romantic-muted hover:bg-romantic-muted text-romantic-medium font-semibold text-lg md:text-xl px-8 py-4 rounded-full shadow-lg border-2 border-romantic-border cursor-pointer touch-none"
          >
            No
          </button>
        </div>

        <p className="text-sm md:text-base text-romantic-medium/70 italic">
          (Hint: There's only one right answer 😉)
        </p>
      </div>
    </div>
  );
}
