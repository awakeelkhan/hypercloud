import React from 'react';
import { CheckCircleIcon } from './icons';
import Loader from './Loader';

interface ServiceCardProps {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  imageUrl: string | undefined;
  isLoading: boolean;
  imageSide: 'left' | 'right';
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  subtitle,
  description,
  features,
  imageUrl,
  isLoading,
  imageSide,
}) => {
  const imageContent = (
    <div className="w-full lg:w-5/12 aspect-[4/3] bg-gray-800 rounded-lg overflow-hidden shadow-2xl shadow-indigo-900/20">
      {isLoading ? (
        <Loader />
      ) : (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      )}
    </div>
  );

  const textContent = (
    <div className="w-full lg:w-6/12">
      <h3 className="text-sm font-bold uppercase tracking-wider text-green-400 mb-2">
        {subtitle}
      </h3>
      <h2 className="text-3xl font-bold text-white mb-4">{title}</h2>
      <p className="text-gray-300 mb-6">{description}</p>
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mr-3 mt-0.5" />
            <span className="text-gray-200">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div
      className={`flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 animate-fadeInUp ${
        imageSide === 'right' ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {imageContent}
      {textContent}
    </div>
  );
};

export default ServiceCard;
