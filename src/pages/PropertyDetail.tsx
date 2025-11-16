
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import BitcoinPaymentModal from "@/components/BitcoinPaymentModal";
import { getPropertyById } from "@/lib/properties";
import { Bitcoin, Bed, Bath, SquareIcon, Share2 } from "lucide-react";

const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const property = getPropertyById(id || "");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  
  if (!property) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif text-luxury-navy mb-4">Property Not Found</h1>
            <p className="text-gray-600 mb-6">The property you are looking for does not exist or has been removed.</p>
            <Button asChild className="bg-luxury-navy hover:bg-luxury-gold hover:text-luxury-navy">
              <Link to="/properties">View All Properties</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  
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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Property Images Section */}
      <section className="pt-6 pb-12">
        <div className="container-luxury">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Main Image */}
            <div className="lg:w-3/4">
              <div className="aspect-[16/9] overflow-hidden rounded-lg">
                <img
                  src={property.imageUrls[activeImageIndex]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Thumbnails */}
            <div className="lg:w-1/4 flex lg:flex-col gap-3">
              {property.imageUrls.map((imageUrl, index) => (
                <div 
                  key={index}
                  className={`aspect-square overflow-hidden rounded-md cursor-pointer transition ${
                    index === activeImageIndex ? "ring-2 ring-luxury-gold" : "opacity-70 hover:opacity-100"
                  }`}
                  onClick={() => setActiveImageIndex(index)}
                >
                  <img
                    src={imageUrl}
                    alt={`${property.title} - View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Property Details Section */}
      <section className="py-12 bg-gray-50">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 rounded-md shadow-sm">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {property.featured && (
                        <Badge className="bg-luxury-gold text-luxury-navy">Featured</Badge>
                      )}
                      {property.exclusive && (
                        <Badge className="bg-luxury-navy text-white">Exclusive</Badge>
                      )}
                      <Badge variant="outline" className="border-luxury-navy/30 text-luxury-navy">
                        {property.propertyType}
                      </Badge>
                    </div>
                    <h1 className="text-3xl font-serif font-medium text-luxury-navy">{property.title}</h1>
                    <p className="text-gray-600 mt-1">{property.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Price</p>
                    <p className="text-2xl font-serif font-medium text-luxury-gold">
                      {formatPrice(property.price)}
                    </p>
                    <div className="flex items-center justify-end mt-2 text-sm text-gray-600">
                      <Bitcoin className="h-4 w-4 text-luxury-gold mr-1.5" />
                      <span>Bitcoin Accepted</span>
                    </div>
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                {/* Key Details */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="flex flex-col items-center p-4 bg-gray-50 rounded-md">
                    <Bed className="h-5 w-5 text-luxury-navy mb-2" />
                    <span className="text-lg font-semibold">{property.bedrooms}</span>
                    <span className="text-sm text-gray-500">Bedrooms</span>
                  </div>
                  <div className="flex flex-col items-center p-4 bg-gray-50 rounded-md">
                    <Bath className="h-5 w-5 text-luxury-navy mb-2" />
                    <span className="text-lg font-semibold">{property.bathrooms}</span>
                    <span className="text-sm text-gray-500">Bathrooms</span>
                  </div>
                  <div className="flex flex-col items-center p-4 bg-gray-50 rounded-md">
                    <SquareIcon className="h-5 w-5 text-luxury-navy mb-2" />
                    <span className="text-lg font-semibold">{property.squareMeters} m²</span>
                    <span className="text-sm text-gray-500">Area</span>
                  </div>
                </div>
                
                {/* Description */}
                <div className="mb-8">
                  <h2 className="text-xl font-serif font-medium text-luxury-navy mb-4">Description</h2>
                  <p className="text-gray-700 leading-relaxed">{property.description}</p>
                </div>
                
                {/* Property Features */}
                <div>
                  <h2 className="text-xl font-serif font-medium text-luxury-navy mb-4">Features & Amenities</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                    {property.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-luxury-gold mr-2"></span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Contact and Payment Card */}
              <div className="bg-white p-6 rounded-md shadow-sm mb-8">
                <h3 className="text-lg font-serif font-medium text-luxury-navy mb-4">Interested in this property?</h3>
                <div className="space-y-4">
                  <Button 
                    onClick={() => setIsPaymentModalOpen(true)}
                    className="w-full bg-luxury-gold text-luxury-navy hover:bg-luxury-navy hover:text-white flex items-center justify-center gap-2"
                  >
                    <Bitcoin className="h-4 w-4" />
                    Pay Deposit with Bitcoin
                  </Button>
                  <Button 
                    asChild 
                    variant="outline" 
                    className="w-full border-luxury-navy text-luxury-navy hover:bg-luxury-navy hover:text-white"
                  >
                    <Link to="/contact">Contact Our Agent</Link>
                  </Button>
                  <button className="w-full flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-luxury-gold">
                    <Share2 className="h-4 w-4" />
                    Share Property
                  </button>
                </div>
              </div>
              
              {/* Additional Property Details */}
              <div className="bg-white p-6 rounded-md shadow-sm">
                <h3 className="text-lg font-serif font-medium text-luxury-navy mb-4">Property Details</h3>
                <ul className="space-y-3">
                  <li className="flex justify-between">
                    <span className="text-gray-600">Property ID</span>
                    <span className="font-medium">{property.id}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Property Type</span>
                    <span className="font-medium">{property.propertyType}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Year Built</span>
                    <span className="font-medium">{property.yearBuilt}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Area</span>
                    <span className="font-medium">{property.squareMeters} m²</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Bedrooms</span>
                    <span className="font-medium">{property.bedrooms}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Bathrooms</span>
                    <span className="font-medium">{property.bathrooms}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Bitcoin Payment Modal */}
      <BitcoinPaymentModal
        open={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        propertyTitle={property.title}
        propertyPrice={property.price}
      />
      
      <Footer />
    </div>
  );
};

export default PropertyDetail;
