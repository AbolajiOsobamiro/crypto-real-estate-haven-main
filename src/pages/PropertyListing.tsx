
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { properties, Property } from "@/lib/properties";
import { Search } from "lucide-react";

const PropertyListing = () => {
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(properties);
  const [filters, setFilters] = useState({
    location: "",
    priceRange: [0, 15000000],
    bedrooms: "",
    propertyType: "",
    searchTerm: "",
  });
  
  // Format price
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };
  
  // Handle filter changes
  const handleFilterChange = (filterName: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
    
    applyFilters({
      ...filters,
      [filterName]: value
    });
  };
  
  // Apply all filters
  const applyFilters = (currentFilters = filters) => {
    let result = properties;
    
    // Apply search term filter
    if (currentFilters.searchTerm) {
      const searchLower = currentFilters.searchTerm.toLowerCase();
      result = result.filter(
        property =>
          property.title.toLowerCase().includes(searchLower) ||
          property.location.toLowerCase().includes(searchLower) ||
          property.description.toLowerCase().includes(searchLower)
      );
    }
    
    // Apply location filter
    if (currentFilters.location) {
      result = result.filter(property => 
        property.location.includes(currentFilters.location)
      );
    }
    
    // Apply price range filter
    result = result.filter(
      property =>
        property.price >= currentFilters.priceRange[0] &&
        property.price <= currentFilters.priceRange[1]
    );
    
    // Apply bedrooms filter
    if (currentFilters.bedrooms) {
      const bedroomCount = parseInt(currentFilters.bedrooms);
      if (currentFilters.bedrooms === "5+") {
        result = result.filter(property => property.bedrooms >= 5);
      } else {
        result = result.filter(property => property.bedrooms === bedroomCount);
      }
    }
    
    // Apply property type filter
    if (currentFilters.propertyType) {
      result = result.filter(
        property => property.propertyType === currentFilters.propertyType
      );
    }
    
    setFilteredProperties(result);
  };
  
  // Reset all filters
  const resetFilters = () => {
    setFilters({
      location: "",
      priceRange: [0, 15000000],
      bedrooms: "",
      propertyType: "",
      searchTerm: "",
    });
    setFilteredProperties(properties);
  };
  
  // Get unique locations for filter
  const locations = [...new Set(properties.map(property => property.location))];
  
  // Get unique property types for filter
  const propertyTypes = [...new Set(properties.map(property => property.propertyType))];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-luxury-navy py-12 md:py-24">
        <div className="container-luxury">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-serif font-medium text-white mb-4">Exceptional Properties</h1>
            <p className="text-white/80 mb-8">
              Discover our curated collection of the world's most exclusive real estate, available for purchase with complete privacy using Bitcoin.
            </p>
            
            {/* Search Bar */}
            <div className="relative mt-8">
              <Input
                type="text"
                placeholder="Search by location, property name, or features..."
                className="pl-10 py-6 bg-white/10 backdrop-blur-sm text-white placeholder:text-white/60 border-white/20 focus:border-luxury-gold"
                value={filters.searchTerm}
                onChange={(e) => handleFilterChange("searchTerm", e.target.value)}
              />
              <Search className="absolute left-3 top-3 h-5 w-5 text-white/60" />
            </div>
          </div>
        </div>
      </section>
      
      {/* Listings Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-md shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-serif text-luxury-navy">Filters</h2>
                  <Button 
                    variant="link" 
                    onClick={resetFilters}
                    className="text-sm text-luxury-gold hover:text-luxury-navy p-0"
                  >
                    Reset All
                  </Button>
                </div>
                
                {/* Price Range Filter */}
                <div className="mb-8">
                  <h3 className="text-sm font-medium mb-3">Price Range</h3>
                  <div className="mb-2">
                    <Slider 
                      defaultValue={[0, 15000000]}
                      min={0}
                      max={15000000}
                      step={500000}
                      value={filters.priceRange}
                      onValueChange={(value) => handleFilterChange("priceRange", value)}
                      className="my-4"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{formatPrice(filters.priceRange[0])}</span>
                    <span>{formatPrice(filters.priceRange[1])}</span>
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                {/* Location Filter */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium mb-3">Location</h3>
                  <Select 
                    value={filters.location} 
                    onValueChange={(value) => handleFilterChange("location", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Locations</SelectItem>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Bedrooms Filter */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium mb-3">Bedrooms</h3>
                  <Select 
                    value={filters.bedrooms} 
                    onValueChange={(value) => handleFilterChange("bedrooms", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Any</SelectItem>
                      <SelectItem value="1">1</SelectItem>
                      <SelectItem value="2">2</SelectItem>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="4">4</SelectItem>
                      <SelectItem value="5+">5+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Property Type Filter */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium mb-3">Property Type</h3>
                  <Select 
                    value={filters.propertyType} 
                    onValueChange={(value) => handleFilterChange("propertyType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Types</SelectItem>
                      {propertyTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            
            {/* Property Listings */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-serif text-luxury-navy">{filteredProperties.length} Properties</h2>
                <Select defaultValue="default">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Featured</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {filteredProperties.length === 0 ? (
                <div className="bg-white p-8 rounded-md text-center">
                  <h3 className="text-lg font-medium mb-2">No properties found</h3>
                  <p className="text-gray-500">Try adjusting your filters to find more properties</p>
                  <Button 
                    onClick={resetFilters} 
                    className="mt-4 bg-luxury-gold text-luxury-navy hover:bg-luxury-navy hover:text-white"
                  >
                    Reset Filters
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProperties.map((property) => (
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
              )}
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default PropertyListing;
