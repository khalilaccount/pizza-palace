import { ReactNode } from 'react';
import { Plus, Star } from 'lucide-react';

interface MenuItemCardProps {
    title: string;
    description: string;
    price: number;
    imageUrl?: string;
    rating?: number;
    popular?: boolean;
    className?: string;
    onAddToCart?: () => void;
    variant?: 'light' | 'dark'; // New prop for different backgrounds
}

const MenuItemCard = ({
    title,
    description,
    price,
    imageUrl,
    rating,
    popular = false,
    className = '',
    onAddToCart,
    variant = 'dark' // Default to dark
}: MenuItemCardProps) => {
    const handleAddToCart = () => {
        if (onAddToCart) {
            onAddToCart();
        }
    };

    const cardBgColor = variant === 'dark' ? '#1B1212' : '#FFFFFF';
    const textColor = variant === 'dark' ? 'text-white' : 'text-gray-900';
    const descriptionColor = variant === 'dark' ? 'text-gray-400' : 'text-gray-600';
    const popularBg = variant === 'dark' ? 'bg-orange-500' : 'bg-orange-100';
    const popularText = variant === 'dark' ? 'text-white' : 'text-orange-800';

    return (
        <div
            className={`group relative overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${className}`}
            style={{ backgroundColor: cardBgColor }}
        >

            {/* Popular Badge */}
            {popular && (
                <div className="absolute top-4 left-4 z-10">
                    <div className={`flex items-center gap-1 px-3 py-1 ${popularBg} ${popularText} rounded-full text-xs font-bold`}>
                        <Star className="w-3 h-3 fill-current" />
                        <span>Popular</span>
                    </div>
                </div>
            )}

            {/* Image Section */}
            <div className="h-48 overflow-hidden">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                ) : (
                    <div className={`w-full h-full ${variant === 'dark'
                        ? 'bg-gradient-to-br from-orange-900/20 to-orange-800/10'
                        : 'bg-gradient-to-br from-orange-50 to-orange-100'
                        } flex items-center justify-center`}>
                        <div className="text-4xl">🍕</div>
                    </div>
                )}

                {/* Image Overlay */}
                <div className={`absolute inset-0 ${variant === 'dark' ? 'bg-gradient-to-t from-black/60' : 'bg-gradient-to-t from-white/20'
                    } to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            </div>

            {/* Content Section */}
            <div className="p-6">
                {/* Title and Rating */}
                <div className="flex justify-between items-start mb-3">
                    <h3 className={`text-xl font-bold ${textColor}`}>
                        {title}
                    </h3>

                    {rating && (
                        <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-orange-500 fill-current" />
                            <span className={textColor + " text-sm"}>{rating}</span>
                        </div>
                    )}
                </div>

                {/* Description */}
                <p className={`text-sm mb-6 line-clamp-2 ${descriptionColor}`}>
                    {description}
                </p>

                {/* Price and Add Button */}
                <div className="flex items-center justify-between">
                    <div>
                        <span className="text-2xl font-bold text-orange-500">${price.toFixed(2)}</span>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all duration-300 font-semibold text-sm group/button "
                    >
                        <Plus className="w-4 h-4 group-hover/button:rotate-90 transition-transform duration-300 " />
                        <span>Add</span>
                    </button>
                </div>
            </div>

            {/* Hover Effect Border */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500/30 rounded-2xl transition-colors duration-300 pointer-events-none" />
        </div>
    );
};

export default MenuItemCard;