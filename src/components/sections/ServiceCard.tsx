import type { LucideIcon } from 'lucide-react';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
}

export function ServiceCard({ icon: Icon, title, description, items }: ServiceCardProps) {
  const { ref, isInView } = useInView(0.2);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="h-full">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center">
            <Icon className="w-8 h-8 text-accent" />
          </div>
        </div>
        <h3 className="text-2xl font-bold text-primary mb-4">{title}</h3>
        <p className="text-gray-600 mb-6">{description}</p>
        <div className="space-y-2">
          {items.map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
