import React from 'react';
import Loader from './Loader';
import { CheckCircleIcon } from './icons';

interface HeroProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const Hero: React.FC<HeroProps> = ({ imageUrl, isLoading, error }) => {
  return (
    <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
      <div className="absolute inset-0 w-full h-full bg-black">
        {isLoading && <Loader />}
        {error && !isLoading && (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-800">
            <p className="text-red-400 text-lg mb-4">{error}</p>
            <p className="text-gray-400">Displaying a fallback image.</p>
          </div>
        )}
        {imageUrl && (
          <img
            src={imageUrl}
            alt="HyperCloud Hero"
            className="w-full h-full object-cover scale-105" // Slightly scaled up for effect
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/80 to-transparent"></div>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center lg:text-left">
        <div className="max-w-4xl animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            HYPERCLOUD: The Digital Foundation of Trust
          </h1>
          <p className="text-lg md:text-xl text-indigo-300 font-medium mb-8">
            Mission-Critical Cloud, AI, and Real-Time Systems
          </p>
          
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-8 mt-12">
            <div className="p-4 border border-green-500/30 rounded-lg bg-gray-800/50 backdrop-blur-sm shadow-lg shadow-green-500/10 whitespace-nowrap">
              <h2 className="text-lg font-semibold text-green-400">Empowering Industries with Intelligent Automation</h2>
            </div>
            <div className="text-left space-y-1">
                <p className="text-md font-semibold flex items-center"><CheckCircleIcon className="h-5 w-5 text-green-400 mr-2 flex-shrink-0"/>Automated Workflows & AI</p>
                <p className="text-md font-semibold flex items-center"><CheckCircleIcon className="h-5 w-5 text-green-400 mr-2 flex-shrink-0"/>Real-Time IoT Device Tracking</p>
                <p className="text-md font-semibold flex items-center"><CheckCircleIcon className="h-5 w-5 text-green-400 mr-2 flex-shrink-0"/>Predictive Analytics & Management</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;