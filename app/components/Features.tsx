'use client';

import { motion } from 'framer-motion';
import { 
  Shield, 
  Zap, 
  Globe, 
  BarChart, 
  Lock, 
  Cloud 
} from 'lucide-react';
import Card from './UI/Card';
import GradientText from './UI/GradientText';

const Features = () => {
  const features = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Lightning Fast',
      description: 'Optimized for speed with edge computing and smart caching.',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Enterprise Security',
      description: 'Bank-level security with end-to-end encryption and compliance.',
      color: 'from-green-400 to-blue-500',
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Global Scale',
      description: 'Deploy anywhere with our worldwide network of data centers.',
      color: 'from-blue-400 to-purple-500',
    },
    {
      icon: <BarChart className="h-8 w-8" />,
      title: 'Real-time Analytics',
      description: 'Gain insights with powerful analytics and reporting tools.',
      color: 'from-purple-400 to-pink-500',
    },
    {
      icon: <Lock className="h-8 w-8" />,
      title: 'Privacy First',
      description: 'Your data stays yours. We never sell or share your information.',
      color: 'from-red-400 to-pink-500',
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: 'Cloud Native',
      description: 'Built for the cloud with automatic scaling and failover.',
      color: 'from-cyan-400 to-blue-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Powerful <GradientText>Features</GradientText>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Everything you need to build, launch, and scale your applications
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${feature.color} w-fit mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;