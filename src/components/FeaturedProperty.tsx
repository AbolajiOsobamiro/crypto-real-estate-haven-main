
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface FeaturedPropertyProps {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  imageUrl: string;
}

const FeaturedProperty = ({
  id,
  title,
  description,
  location,
  price,
  imageUrl,
}: FeaturedPropertyProps) => {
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
    <div className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      </div>
      
      <div className="container-luxury relative z-10 h-full flex items-end pb-16">
        <div className="max-w-2xl bg-white/10 backdrop-blur-sm p-6 md:p-8 rounded-lg">
          <Badge className="bg-luxury-gold text-luxury-navy mb-4">Featured Property</Badge>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-white mb-2">{title}</h2>
          <p className="text-white/80 mb-1">{location}</p>
          <p className="text-luxury-gold text-2xl font-serif mb-4">{formatPrice(price)}</p>
          <p className="text-white/90 mb-6 line-clamp-3">{description}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="bg-white text-luxury-navy hover:bg-luxury-gold hover:text-luxury-navy">
              <Link to={`/property/${id}`}>View Details</Link>
            </Button>
            <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-luxury-navy">
              <Link to="/contact">Request Viewing</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProperty;
