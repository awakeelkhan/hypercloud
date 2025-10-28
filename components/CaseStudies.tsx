import React from 'react';
import { CheckCircleIcon } from './icons';

const CaseStudyCard: React.FC<{
  title: string;
  project: string;
  clients: string;
  challenge: string;
  solution: string;
  impacts: string[];
}> = ({ title, project, clients, challenge, solution, impacts }) => {
  return (
    <div className="bg-gray-900 p-8 rounded-lg border border-gray-700/50 h-full flex flex-col group hover:border-indigo-500/50 transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex-grow">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-green-400 mb-2">{title}</h3>
        <h4 className="text-2xl font-bold text-white mb-1">{project}</h4>
        <p className="text-xs text-indigo-400 mb-6 font-mono">{clients}</p>
        
        <p className="font-semibold text-gray-200 text-sm">The Challenge:</p>
        <p className="text-gray-400 text-sm mb-4">{challenge}</p>
        
        <p className="font-semibold text-gray-200 text-sm">HyperCloud Solution:</p>
        <p className="text-gray-400 text-sm mb-6">{solution}</p>
      </div>

      <div>
        <h5 className="font-semibold text-gray-200 mb-3">Impact Highlights:</h5>
        <ul className="space-y-2">
          {impacts.map((impact, index) => (
            <li key={index} className="flex items-start">
              <CheckCircleIcon className="h-5 w-5 text-green-500 flex-shrink-0 mr-2 mt-0.5" />
              <span className="text-gray-300 text-sm">{impact}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};


const CaseStudies: React.FC = () => {
  const studies = [
    {
      title: "Prestige & Scale",
      project: "The Digital Core of the Harmain",
      clients: "Almajal Alarabi Group, Masjid Nabawi, Harmain Project",
      challenge: "Managing safety and flow for millions of pilgrims in a massive, sacred, and constantly crowded environment.",
      solution: "Engineered and implemented a foundational Real-Time Location System (RTLS), integrating thousands of IoT devices for critical facility and crowd management.",
      impacts: ["Unprecedented Operational Control", "Enhanced Visitor Experience", "High-Trust Partner for Kingdom’s most sensitive projects"],
    },
    {
      title: "High-Value Tech & Industry",
      project: "Predictive Intelligence for Global Energy",
      clients: "Major players in the Global Oil & Gas AI Sector",
      challenge: "Reducing millions in unexpected downtime, increasing safety, and accurately predicting reservoir performance.",
      solution: "Deployed a bespoke AI & Machine Learning (ML) platform that automates workflows for predictive maintenance by ingesting real-time data from thousands of IIoT sensors.",
      impacts: ["Eliminated costly downtime with predictive maintenance", "Improved worker safety", "Significant operational cost reduction & increased yield"],
    },
    {
      title: "Global Reach & Innovation",
      project: "Future of Global Enterprise and Education",
      clients: "Global Technology Expo (GITEX, Dubai), Education Sector in Taiwan",
      challenge: "Rapidly expanding into new international markets and demonstrating thought leadership in cutting-edge areas.",
      solution: "Managed technology for a major presence at GITEX and deployed transformative digital learning systems in Taiwan.",
      impacts: ["Proven delivery in complex Asian & Middle Eastern markets", "Sector Agility across events and long-term infrastructure"],
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950 to-gray-900">
      <div className="container mx-auto px-6 animate-fadeInUp">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Our Proven Impact: Scale, Security, and Strategic Insight
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-indigo-500 rounded"></div>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          {studies.map((study, index) => (
            <CaseStudyCard key={index} {...study} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;