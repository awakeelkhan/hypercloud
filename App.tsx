import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Advantage from './components/Advantage';
import CaseStudies from './components/CaseStudies';
import DetailedServices from './components/DetailedServices';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { generateHeroImage } from './services/geminiService';

const App: React.FC = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const generatedImageUrl = await generateHeroImage();
        setImageUrl(generatedImageUrl);
      } catch (err) {
        console.error("Error generating image:", err);
        setError("Failed to generate the hero image. Please try refreshing the page.");
        // Fallback to a placeholder image on error
        setImageUrl('https://picsum.photos/1920/1080'); 
      } finally {
        setIsLoading(false);
      }
    };

    fetchImage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 overflow-x-hidden">
      <Header />
      <main>
        <Hero imageUrl={imageUrl} isLoading={isLoading} error={error} />
        <Advantage />
        <CaseStudies />
        <DetailedServices />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;