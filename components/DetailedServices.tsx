import React, { useState, useEffect } from 'react';
import { generateServiceImages } from '../services/geminiService';
import ServiceCard from './ServiceCard';

const servicesData = [
  {
    id: 'rtls',
    title: 'Real-Time Location Systems (RTLS)',
    subtitle: 'Precision Tracking with UWB & BLE',
    description: 'We engineer high-precision RTLS solutions using both Ultra-Wideband (UWB) for asset tracking with centimeter-level accuracy and Bluetooth Low Energy (BLE) for cost-effective zone-based monitoring. Our systems provide real-time visibility for operational control in complex environments like holy sites, hospitals, and industrial facilities.',
    features: [
      'Centimeter-level accuracy with UWB',
      'Scalable BLE beacon infrastructure',
      'Live asset and personnel tracking dashboards',
      'Geofencing, alerts, and historical data analysis',
    ],
  },
  {
    id: 'oilgas',
    title: 'AI in Oil and Gas',
    subtitle: 'Predictive Intelligence for Global Energy',
    description: 'Our bespoke AI & Machine Learning platforms are designed for the capital-intensive energy sector. By ingesting data from thousands of IIoT sensors, our solutions predict equipment failure weeks in advance, automate safety compliance workflows, and optimize reservoir performance to prevent downtime and increase yield.',
    features: [
      'AI-driven predictive maintenance alerts',
      'Reservoir performance modeling and optimization',
      'Automated safety and compliance monitoring',
      'Reduction in operational costs and downtime',
    ],
  },
   {
    id: 'mobileapps',
    title: 'Enterprise Mobile Applications',
    subtitle: 'Custom Solutions for a Mobile Workforce',
    description: 'We develop secure, scalable, and intuitive mobile applications that empower your workforce. From field service management to executive dashboards, our apps provide the right information at the right time, fully integrated with your existing enterprise systems to ensure seamless data flow and operational efficiency.',
    features: [
      'Cross-platform (iOS & Android) development',
      'Secure integration with backend systems',
      'Offline functionality and data synchronization',
      'User-centric UI/UX design for high adoption',
    ],
  },
  {
    id: 'water',
    title: 'IoT for Water Management',
    subtitle: 'Smart Solutions for a Vital Resource',
    description: 'HyperCloud provides end-to-end IoT solutions for intelligent water management. Our systems utilize smart sensors and meters to monitor consumption, detect leaks in real-time, and ensure water quality. The collected data is visualized on a central dashboard, empowering municipalities and industries to conserve water and reduce operational costs.',
    features: [
        'Real-time leak detection alerts',
        'Automated consumption monitoring and billing',
        'Water quality and pressure sensing',
        'Predictive analytics for demand forecasting',
    ],
  },
  {
    id: 'tools',
    title: 'Industrial Tool & Asset Tracking',
    subtitle: 'Automating Asset Management & Security',
    description: 'Eliminate lost tools and equipment with our robust IoT tracking solutions. We attach durable tags to your high-value assets, providing a real-time view of their location and status. Automate check-in/check-out processes, set up alerts for unauthorized movement, and optimize inventory management to save time and money.',
    features: [
        'Real-time location of every tagged asset',
        'Automated inventory and audit reports',
        'Geofencing alerts for theft prevention',
        'Integration with existing management systems',
    ],
  },
  {
    id: 'education',
    title: 'Digital Education Platforms',
    subtitle: 'Building the Future of Learning',
    description: 'We partner with educational institutions to build transformative digital learning systems. From interactive mobile apps for students to comprehensive management platforms for administrators, our solutions are designed to enhance the educational experience, streamline operations, and provide access to learning anytime, anywhere.',
    features: [
        'Interactive e-learning apps and content',
        'Student information and management systems',
        'Data analytics for educational outcomes',
        'Scalable platforms for entire districts',
    ],
  },
];

const DetailedServices: React.FC = () => {
    const [images, setImages] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const generatedImages = await generateServiceImages();
                setImages(generatedImages);
            } catch (error) {
                console.error("Failed to generate service images:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchImages();
    }, []);

    return (
        <section className="py-24 bg-gray-900">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20 animate-fadeInUp">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Our Solutions: Technology in Action
                    </h2>
                    <p className="text-lg text-indigo-400 mt-4 max-w-3xl mx-auto">
                        We deploy cutting-edge technology to solve real-world challenges across industries.
                    </p>
                    <div className="mt-6 mx-auto w-24 h-1 bg-green-500 rounded"></div>
                </div>

                <div className="space-y-28">
                    {servicesData.map((service, index) => (
                         <ServiceCard 
                            key={service.id}
                            {...service}
                            imageUrl={images[service.id]}
                            isLoading={isLoading || !images[service.id]}
                            imageSide={index % 2 === 0 ? 'left' : 'right'}
                         />
                    ))}
                     {/* Others Section */}
                    <div className="text-center animate-fadeInUp p-8 border border-dashed border-gray-700 rounded-lg">
                        <h3 className="text-2xl font-bold text-white mb-3">And Much More...</h3>
                        <p className="text-indigo-300 max-w-2xl mx-auto">
                            Our expertise extends to custom software development, cloud infrastructure management, system integration, and expert consulting. If you have a complex digital challenge, we have the team to build the solution.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DetailedServices;
