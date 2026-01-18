import { ReactNode } from 'react';

interface SectionSeparatorProps {
    title: string;
    subtitle?: string;
    description?: string;
    center?: boolean;
    className?: string;
}

const SectionSeparator = ({
    title,
    subtitle,
    description,
    center = false,
    className = ''
}: SectionSeparatorProps) => {
    return (
        <div className={`${className} ${center ? 'text-center' : ''} pt-16 pb-12`}>
            {/* Subtitle (Optional) */}
            {subtitle && (
                <p className=" text-orange-500 font-semibold text-sm uppercase tracking-wider mb-2">
                    {subtitle}
                </p>
            )}

            {/* Main Title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {title}
            </h2>

            {/* Separator Line */}
            <div className={`flex items-center ${center ? 'justify-center' : ''} mb-6`}>
                <div className="w-16 h-1 bg-orange-500 rounded-full"></div>
            </div>

            {/* Description (Optional) */}
            {description && (
                <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionSeparator;