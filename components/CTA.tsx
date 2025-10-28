import React from 'react';
import { WhatsAppIcon } from './icons';

const CTA: React.FC = () => {
  const phoneNumber = '971526234877'; // No '+' or spaces for the URL
  const message = encodeURIComponent(
    `Hello hypercloud team,\n\nI would like to book a 30-minute session to discuss our digital transformation needs.\n\nPlease let me know your availability.`
  );
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <section className="py-24 bg-indigo-800 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="container mx-auto px-6 text-center animate-fadeInUp">
        <h2 className="text-4xl font-extrabold text-white mb-4">
          Ready to Build the Impossible?
        </h2>
        <p className="text-indigo-200 max-w-3xl mx-auto mb-10 text-lg">
          Let us show you how the same team trusted to manage millions of pilgrims and optimize global energy can engineer your next competitive advantage.
        </p>
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 bg-green-500 text-gray-900 font-bold py-4 px-8 rounded-lg text-lg hover:bg-green-400 transform hover:scale-105 transition-all duration-300 animate-pulse-glow"
        >
          Book Your Blueprint Session via WhatsApp
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>
    </section>
  );
};

export default CTA;
