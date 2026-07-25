import { useInView } from '../../hooks/useInView';
import * as Icons from 'lucide-react';

interface ProcessStepProps {
  numero: number;
  titulo: string;
  descricao: string;
  icon: string;
  isLast?: boolean;
}

export function ProcessStep({ numero, titulo, descricao, icon, isLast }: ProcessStepProps) {
  const { ref, isInView } = useInView(0.3);

  // Map string icon names to Lucide components
  const iconMap: { [key: string]: React.ElementType } = {
    Phone: Icons.Phone,
    ClipboardList: Icons.ClipboardList,
    FileText: Icons.FileText,
    Hammer: Icons.Hammer,
    CheckCircle: Icons.CheckCircle,
  };

  const IconComponent = iconMap[icon] || Icons.Circle;

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-600 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
    >
      {/* Timeline line (hidden on mobile) */}
      {!isLast && (
        <div className="hidden lg:block absolute left-1/2 top-32 w-1 h-20 bg-accent/30 -translate-x-1/2" />
      )}

      <div className="flex flex-col lg:flex-row lg:items-center gap-6">
        {/* Icon Circle */}
        <div className="flex-shrink-0">
          <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center border-2 border-accent">
            <IconComponent className="w-10 h-10 text-accent" />
          </div>
          <div className="absolute -left-2 top-8 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold text-sm lg:hidden">
            {numero}
          </div>
        </div>

        {/* Content */}
        <div className="flex-grow lg:pl-8 relative">
          <div className="hidden lg:block absolute -left-4 top-10 w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
            {numero}
          </div>
          <h3 className="text-2xl font-bold text-primary mb-2">{titulo}</h3>
          <p className="text-gray-600 leading-relaxed">{descricao}</p>
        </div>
      </div>
    </div>
  );
}
