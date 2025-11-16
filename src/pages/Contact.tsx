import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Separator } from "@/components/ui/separator";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-luxury-navy py-12">
        <div className="container-luxury text-center">
          <h1 className="text-3xl md:text-5xl font-serif font-medium text-white mb-4">Contact Us</h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Our team of luxury property specialists is ready to assist you with any inquiries about our exclusive properties or Bitcoin payment options.
          </p>
        </div>
      </section>
      
      {/* Contact Form Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-md shadow-sm">
              <h2 className="text-2xl font-serif font-medium text-luxury-navy mb-4">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Complete the form below and one of our representatives will contact you shortly.
              </p>
              <ContactForm />
            </div>
            
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-md shadow-sm">
                <h2 className="text-2xl font-serif font-medium text-luxury-navy mb-6">Our Offices</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-medium text-luxury-navy mb-2">London (Head Office)</h3>
                    <p className="text-gray-600 mb-1">1 Grosvenor Place</p>
                    <p className="text-gray-600 mb-1">London, SW1X 7JH</p>
                    <p className="text-gray-600 mb-3">United Kingdom</p>
                    <p className="text-gray-700">+44 (0)20 7123 4567</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-luxury-navy mb-2">Edinburgh Office</h3>
                    <p className="text-gray-600 mb-1">25 Charlotte Square</p>
                    <p className="text-gray-600 mb-1">Edinburgh, EH2 4EZ</p>
                    <p className="text-gray-600 mb-3">United Kingdom</p>
                    <p className="text-gray-700">+44 (0)131 123 4567</p>
                  </div>
                </div>
                
                <Separator className="my-6" />
                
                <div className="text-center">
                  <p className="text-gray-600 mb-1">For general inquiries:</p>
                  <p className="text-luxury-navy font-medium">info@royalestate.com</p>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-md shadow-sm">
                <h2 className="text-2xl font-serif font-medium text-luxury-navy mb-4">Bitcoin Inquiries</h2>
                <p className="text-gray-600 mb-6">
                  For questions about our Bitcoin payment process or to discuss privacy options for your property transaction, please contact our specialized team.
                </p>
                <div className="bg-luxury-cream p-4 rounded-md">
                  <h3 className="font-medium text-luxury-navy mb-2">Bitcoin Transaction Specialists</h3>
                  <p className="text-gray-600 mb-1">crypto@royalestate.com</p>
                  <p className="text-gray-700">+1 (555) 123-4567 (Direct)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="py-12 bg-white">
        <div className="container-luxury">
          <h2 className="text-2xl font-serif font-medium text-luxury-navy mb-8 text-center">Visit Our Main Office</h2>
          <div className="aspect-[16/9] w-full bg-luxury-cream rounded-md overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1446630073969-c6861f4a825c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Map Location"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Contact;
