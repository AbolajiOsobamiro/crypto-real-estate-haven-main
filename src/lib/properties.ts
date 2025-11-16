
// Sample property data
export interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  squareMeters: number;
  features: string[];
  imageUrls: string[];
  featured?: boolean;
  exclusive?: boolean;
  yearBuilt: number;
  propertyType: string;
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Mayfair Manor",
    description: "Set in London's most prestigious district, this Grade II listed mansion exemplifies British architectural grandeur with contemporary luxury. Features include a private garden, wine cellar, and state-of-the-art home automation. The property's original period features have been meticulously preserved while incorporating modern amenities.",
    location: "Mayfair, London",
    price: 28500000,
    bedrooms: 7,
    bathrooms: 9,
    squareMeters: 1450,
    features: ["Private Garden", "Wine Cellar", "Home Cinema", "Staff Quarters", "Lift", "Smart Home Technology", "Security System", "Period Features"],
    imageUrls: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2075&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2053&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    ],
    featured: true,
    exclusive: true,
    yearBuilt: 1890,
    propertyType: "Manor House"
  },
  {
    id: "2",
    title: "Kensington Penthouse",
    description: "Stunning penthouse apartment overlooking Hyde Park, offering unparalleled views of London's skyline. This contemporary residence features bespoke Italian furnishings, a wraparound terrace, and 24-hour concierge service. The floor-to-ceiling windows flood the space with natural light.",
    location: "Kensington, London",
    price: 15900000,
    bedrooms: 4,
    bathrooms: 5,
    squareMeters: 420,
    features: ["360° City Views", "Private Terrace", "24/7 Concierge", "Designer Furnishings", "Wine Room", "Home Spa", "Park Views"],
    imageUrls: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    ],
    exclusive: true,
    yearBuilt: 2019,
    propertyType: "Penthouse"
  },
  {
    id: "3",
    title: "Cornish Coastal Estate",
    description: "A magnificent coastal estate with direct beach access in Cornwall's most sought-after location. This waterfront masterpiece offers panoramic sea views, private beach access, and extensive grounds. Perfect for those seeking absolute privacy and natural beauty.",
    location: "St. Mawes, Cornwall",
    price: 8500000,
    bedrooms: 6,
    bathrooms: 7,
    squareMeters: 850,
    features: ["Private Beach Access", "Boat House", "Infinity Pool", "Guest Cottage", "Landscaped Gardens", "Helicopter Pad", "Wine Cellar"],
    imageUrls: [
      "https://images.unsplash.com/photo-1455587734955-081b22074882?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
      "https://images.unsplash.com/photo-1628133287836-40bd5453bed1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1606046604972-77cc76aee944?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1935&q=80"
    ],
    featured: true,
    yearBuilt: 2015,
    propertyType: "Coastal Estate"
  },
  {
    id: "4",
    title: "Scottish Highland Lodge",
    description: "An exceptional Highland estate offering complete privacy and breathtaking mountain views. This traditional Scottish lodge has been expertly renovated to provide modern luxury while maintaining its historic character. Includes extensive hunting and fishing rights.",
    location: "Highlands, Scotland",
    price: 4800000,
    bedrooms: 8,
    bathrooms: 6,
    squareMeters: 920,
    features: ["Hunting Rights", "Fishing Rights", "Mountain Views", "Guest Lodge", "Wine Cellar", "Traditional Features", "50 Acres of Land"],
    imageUrls: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2065&q=80",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
      "https://images.unsplash.com/photo-1519643381401-22c77e60520e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80"
    ],
    yearBuilt: 1850,
    propertyType: "Lodge"
  },
  {
    id: "5",
    title: "Belgravia Townhouse",
    description: "An impeccably restored Georgian townhouse in London's exclusive Belgravia district. This residence combines period elegance with contemporary luxury, featuring high ceilings, original fireplaces, and a south-facing garden. Complete with staff quarters and wine cellar.",
    location: "Belgravia, London",
    price: 22500000,
    bedrooms: 6,
    bathrooms: 7,
    squareMeters: 780,
    features: ["Period Features", "Staff Quarters", "Wine Cellar", "Garden", "Home Automation", "Security System", "Drawing Room"],
    imageUrls: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80",
      "https://images.unsplash.com/photo-1604014237800-1c9102c219da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    ],
    exclusive: true,
    yearBuilt: 1820,
    propertyType: "Townhouse"
  },
  {
    id: "6",
    title: "Cotswolds Country Estate",
    description: "A quintessential English country estate set in the heart of the Cotswolds. This Grade II* listed manor house sits within 35 acres of formal gardens and parkland. The property includes a separate coach house, stables, and a picturesque lake.",
    location: "Gloucestershire, Cotswolds",
    price: 12500000,
    bedrooms: 9,
    bathrooms: 8,
    squareMeters: 1200,
    features: ["35 Acre Estate", "Lake", "Stables", "Coach House", "Formal Gardens", "Tennis Court", "Indoor Pool"],
    imageUrls: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    ],
    featured: true,
    yearBuilt: 1750,
    propertyType: "Country Estate"
  }
];

// Helper function to get a property by ID
export const getPropertyById = (id: string): Property | undefined => {
  return properties.find(property => property.id === id);
};

// Helper function to get featured properties
export const getFeaturedProperties = (): Property[] => {
  return properties.filter(property => property.featured);
};

// Helper function to get exclusive properties
export const getExclusiveProperties = (): Property[] => {
  return properties.filter(property => property.exclusive);
};
