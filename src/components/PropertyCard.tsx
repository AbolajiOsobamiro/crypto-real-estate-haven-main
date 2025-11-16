
import { Link } from 'react-router-dom';
import { Badge } from "@/components/ui/badge";
import { Bitcoin } from "lucide-react";

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareMeters: number;
  imageUrl: string;
  featured?: boolean;
  exclusive?: boolean;
}

const PropertyCard = ({
  id,
  title,
  location,
  price,
  bedrooms,
  bathrooms,
  squareMeters,
  imageUrl,
  featured = false,
  exclusive = false
}: PropertyCardProps) => {
  // Format price
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link to={`/property/${id}`} className="group">
      <div className="bg-white rounded-md overflow-hidden transition-all duration-300 hover:shadow-lg">
        <div className="relative overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {featured && (
              <Badge className="bg-luxury-gold text-luxury-navy">Featured</Badge>
            )}
            {exclusive && (
              <Badge className="bg-luxury-navy text-white">Exclusive</Badge>
            )}
          </div>
          <div className="absolute bottom-3 left-3 flex items-center bg-black/70 px-3 py-1.5 rounded">
            <Bitcoin className="h-4 w-4 text-luxury-gold mr-1.5" />
            <span className="text-xs text-white font-medium">Bitcoin Accepted</span>
          </div>
        </div>
        
        <div className="p-5">
          <h3 className="font-serif text-xl font-medium text-luxury-navy truncate">{title}</h3>
          <p className="text-gray-600 text-sm mt-1 mb-3">{location}</p>
          
          <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-2">
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>{bedrooms} Beds</span>
              <span>{bathrooms} Baths</span>
              <span>{squareMeters} m²</span>
            </div>
            <p className="font-serif font-medium text-luxury-gold">
              {formatPrice(price)}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
