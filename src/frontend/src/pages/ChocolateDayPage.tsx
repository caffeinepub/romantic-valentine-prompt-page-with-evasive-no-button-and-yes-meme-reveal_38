import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, ArrowRight } from 'lucide-react';

export default function ChocolateDayPage() {
  const [slideIndex, setSlideIndex] = useState(0);

  const handleNext = () => {
    setSlideIndex((prev) => prev + 1);
  };

  // Slide 0: Welcome
  if (slideIndex === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-3xl w-full text-center space-y-12 animate-in fade-in duration-700">
          <div className="space-y-6">
            <div className="flex justify-center gap-2">
              <Heart className="w-12 h-12 md:w-16 md:h-16 text-romantic-primary fill-romantic-primary animate-pulse" />
              <Heart className="w-16 h-16 md:w-20 md:h-20 text-romantic-primary fill-romantic-primary animate-pulse delay-100" />
              <Heart className="w-12 h-12 md:w-16 md:h-16 text-romantic-primary fill-romantic-primary animate-pulse delay-200" />
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-romantic-dark leading-tight px-4">
              Happy Chocolate Day,
              <span className="block text-romantic-primary mt-2">my Madamji ❤️</span>
            </h1>
          </div>

          <Button
            onClick={handleNext}
            size="lg"
            className="bg-romantic-primary hover:bg-romantic-primary-dark text-white font-bold text-xl md:text-2xl px-12 py-8 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 border-4 border-white"
          >
            Start Surprise 💝
          </Button>
        </div>
      </div>
    );
  }

  // Slide 1: Lotte Choco Pie
  if (slideIndex === 1) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-3xl w-full flex flex-col items-center space-y-8 animate-in fade-in duration-700">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-romantic-dark text-center px-4">
            Hey my ❤️
          </h2>
          
          <div className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-primary/20 bg-white">
            <img
              src="/assets/generated/chocolate-lotte-choco-pie.dim_1024x768.png"
              alt="Lotte Choco Pie"
              className="w-full h-auto"
            />
          </div>

          <Button
            onClick={handleNext}
            size="lg"
            className="bg-romantic-primary hover:bg-romantic-primary-dark text-white font-semibold text-lg md:text-xl px-10 py-6 rounded-full shadow-xl hover:scale-105 transition-all duration-300"
          >
            Next <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  // Slide 2: KitKat
  if (slideIndex === 2) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-3xl w-full flex flex-col items-center space-y-8 animate-in fade-in duration-700">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-romantic-dark text-center px-4">
            You make my heart go
            <span className="block text-romantic-primary mt-2">(Skip a beat)</span>
          </h2>
          
          <div className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-primary/20 bg-white">
            <img
              src="/assets/generated/chocolate-kitkat.dim_1024x768.png"
              alt="KitKat"
              className="w-full h-auto"
            />
          </div>

          <Button
            onClick={handleNext}
            size="lg"
            className="bg-romantic-primary hover:bg-romantic-primary-dark text-white font-semibold text-lg md:text-xl px-10 py-6 rounded-full shadow-xl hover:scale-105 transition-all duration-300"
          >
            Next <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  // Slide 3: Cadbury Fuse
  if (slideIndex === 3) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-3xl w-full flex flex-col items-center space-y-8 animate-in fade-in duration-700">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-romantic-dark text-center px-4">
            My mind gets
            <span className="block text-romantic-primary mt-2">FUSE</span>
            <span className="block mt-2">when I see you</span>
          </h2>
          
          <div className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-primary/20 bg-white">
            <img
              src="/assets/generated/chocolate-cadbury-fuse.dim_1024x768.png"
              alt="Cadbury Fuse"
              className="w-full h-auto"
            />
          </div>

          <Button
            onClick={handleNext}
            size="lg"
            className="bg-romantic-primary hover:bg-romantic-primary-dark text-white font-semibold text-lg md:text-xl px-10 py-6 rounded-full shadow-xl hover:scale-105 transition-all duration-300"
          >
            Next <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  // Slide 4: Cadbury Gems
  if (slideIndex === 4) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-3xl w-full flex flex-col items-center space-y-8 animate-in fade-in duration-700">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-romantic-dark text-center px-4">
            You are true
            <span className="block text-romantic-primary mt-2">GEMS</span>
            <span className="block mt-2">of my life</span>
          </h2>
          
          <div className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-primary/20 bg-white">
            <img
              src="/assets/generated/chocolate-cadbury-gems.dim_1024x768.png"
              alt="Cadbury Gems"
              className="w-full h-auto"
            />
          </div>

          <Button
            onClick={handleNext}
            size="lg"
            className="bg-romantic-primary hover:bg-romantic-primary-dark text-white font-semibold text-lg md:text-xl px-10 py-6 rounded-full shadow-xl hover:scale-105 transition-all duration-300"
          >
            Next <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  // Slide 5: 5 Star
  if (slideIndex === 5) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-3xl w-full flex flex-col items-center space-y-8 animate-in fade-in duration-700">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-romantic-dark text-center px-4">
            I give you
            <span className="block text-romantic-primary mt-2">5 Star</span>
            <span className="block mt-2">for being there for me</span>
          </h2>
          
          <div className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-primary/20 bg-white">
            <img
              src="/assets/generated/chocolate-5-star.dim_1024x768.png"
              alt="5 Star"
              className="w-full h-auto"
            />
          </div>

          <Button
            onClick={handleNext}
            size="lg"
            className="bg-romantic-primary hover:bg-romantic-primary-dark text-white font-semibold text-lg md:text-xl px-10 py-6 rounded-full shadow-xl hover:scale-105 transition-all duration-300"
          >
            Next <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  // Slide 6: Cute bears eating chocolate
  if (slideIndex === 6) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-3xl w-full flex flex-col items-center space-y-8 animate-in fade-in duration-700">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-romantic-dark text-center px-4">
            I ate ur chocolate otw...
            <span className="block text-romantic-primary mt-2">Happy Chocolate Day!</span>
          </h2>
          
          <div className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-primary/20 bg-white">
            <img
              src="/assets/generated/cute-bears-eating-chocolate.dim_1024x768.png"
              alt="Cute bears eating chocolate"
              className="w-full h-auto"
            />
          </div>

          <Button
            onClick={handleNext}
            size="lg"
            className="bg-romantic-primary hover:bg-romantic-primary-dark text-white font-semibold text-lg md:text-xl px-10 py-6 rounded-full shadow-xl hover:scale-105 transition-all duration-300"
          >
            Next <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  // Slide 7: Final message
  if (slideIndex === 7) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-lighter to-white p-4">
        <div className="max-w-3xl w-full text-center space-y-12 animate-in fade-in duration-700">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-romantic-dark px-4">
              STAY TUNED,
              <span className="block text-romantic-primary mt-2">one more surprise</span>
            </h2>
            
            <div className="flex justify-center gap-3 flex-wrap px-4">
              <Heart className="w-12 h-12 md:w-16 md:h-16 text-romantic-primary fill-romantic-primary animate-pulse" />
              <Heart className="w-14 h-14 md:w-20 md:h-20 text-romantic-primary fill-romantic-primary animate-pulse delay-100" />
              <Heart className="w-10 h-10 md:w-14 md:h-14 text-romantic-primary fill-romantic-primary animate-pulse delay-200" />
              <Heart className="w-16 h-16 md:w-24 md:h-24 text-romantic-primary fill-romantic-primary animate-heartbeat" />
              <Heart className="w-10 h-10 md:w-14 md:h-14 text-romantic-primary fill-romantic-primary animate-pulse delay-100" />
              <Heart className="w-14 h-14 md:w-20 md:h-20 text-romantic-primary fill-romantic-primary animate-pulse delay-200" />
              <Heart className="w-12 h-12 md:w-16 md:h-16 text-romantic-primary fill-romantic-primary animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
