
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import FeaturedProperty from "@/components/FeaturedProperty";
import PropertyCard from "@/components/PropertyCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties, getFeaturedProperties } from "@/lib/properties";
import { Bitcoin } from "lucide-react";

const Index = () => {
  const featuredProperties = getFeaturedProperties();
  const featuredProperty = featuredProperties[0]; // Get the first featured property
  const recentProperties = properties.slice(0, 3); // Get the first 3 properties

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section with Featured Property */}
      {featuredProperty && (
        <FeaturedProperty
          id={featuredProperty.id}
          title={featuredProperty.title}
          description={featuredProperty.description}
          location={featuredProperty.location}
          price={featuredProperty.price}
          imageUrl={featuredProperty.imageUrls[0]}
        />
      )}

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title">Exclusive Properties, <br/>Exceptional Privacy</h2>
              <Separator className="w-24 h-1 bg-luxury-gold my-6" />
              <p className="text-gray-700 mb-6">
                At Royal Estate, we curate the world's most exceptional properties for discerning clients who value both luxury and privacy. Our bitcoin payment option ensures complete transaction confidentiality.
              </p>
              <p className="text-gray-700 mb-8">
                Each property in our collection meets rigorous standards for architectural excellence, premium locations, and extraordinary amenities. Our dedicated team provides personalized service throughout the entire acquisition process.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-luxury-navy hover:bg-luxury-gold hover:text-luxury-navy transition-colors">
                  <Link to="/properties">View All Properties</Link>
                </Button>
                <Button asChild variant="outline" className="border-luxury-navy text-luxury-navy hover:bg-luxury-navy hover:text-white">
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="aspect-[3/4] overflow-hidden rounded-md">
                <img 
                  src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="Luxury Interior" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-luxury-gold p-6 flex items-center justify-center">
                <div className="text-center text-luxury-navy">
                  <p className="font-serif text-3xl font-medium">15+</p>
                  <p className="text-sm font-medium mt-1">Years of<br/>Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Bitcoin Advantage Section */}
      <section className="py-16 bg-luxury-navy text-white">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block p-4 rounded-full bg-luxury-gold/20 mb-6">
              <Bitcoin className="h-8 w-8 text-luxury-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6">The Bitcoin Advantage</h2>
            <p className="text-white/80 mb-8">
              We offer Bitcoin payment options for clients who prioritize privacy, speed, and financial autonomy. 
              Experience seamless international transactions without the constraints of traditional banking systems.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center p-6">
                <h3 className="font-serif text-xl mb-3 text-luxury-gold">Privacy</h3>
                <p className="text-white/70 text-sm">
                  Conduct your property transactions with enhanced privacy and without unnecessary third-party involvement.
                </p>
              </div>
              
              <div className="text-center p-6">
                <h3 className="font-serif text-xl mb-3 text-luxury-gold">Efficiency</h3>
                <p className="text-white/70 text-sm">
                  Bypass lengthy international banking procedures and settle transactions in minutes rather than days.
                </p>
              </div>
              
              <div className="text-center p-6">
                <h3 className="font-serif text-xl mb-3 text-luxury-gold">Security</h3>
                <p className="text-white/70 text-sm">
                  Leverage blockchain technology for immutable transaction records and enhanced security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Properties Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-luxury">
          <h2 className="section-title">Recent Properties</h2>
          <div className="flex justify-between items-end mb-8">
            <p className="text-gray-600 max-w-2xl">
              Discover our latest exclusive properties from around the world, all available for purchase using Bitcoin.
            </p>
            <Button asChild variant="link" className="text-luxury-navy hover:text-luxury-gold">
              <Link to="/properties">View All Properties</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {recentProperties.map((property) => (
              <PropertyCard
                key={property.id}
                id={property.id}
                title={property.title}
                location={property.location}
                price={property.price}
                bedrooms={property.bedrooms}
                bathrooms={property.bathrooms}
                squareMeters={property.squareMeters}
                imageUrl={property.imageUrls[0]}
                featured={property.featured}
                exclusive={property.exclusive}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container-luxury">
          <div className="bg-luxury-navy text-white p-8 md:p-12 rounded-lg relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Luxury Home" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Find Your Perfect Luxury Property</h2>
              <p className="text-white/80 mb-8">
                Let us help you discover exceptional properties that meet your unique requirements. 
                Our experts are ready to assist with a personalized consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-luxury-gold text-luxury-navy hover:bg-white hover:text-luxury-navy">
                  <Link to="/contact">Schedule a Consultation</Link>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-luxury-navy">
                  <Link to="/properties">Browse Properties</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
