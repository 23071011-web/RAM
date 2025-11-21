import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BusinessCard from "@/components/BusinessCard";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import gokarnaImage from "@/assets/gokarna-hero.jpg";
import businessTwoImage from "@/assets/business-two.jpg";
import businessThreeImage from "@/assets/business-three.jpg";

const Index = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen text-white">
      <Navbar />
      <Hero />

      {/* Businesses Section */}
      <section id="businesses" className="py-32 bg-gradient-to-b from-background via-secondary/20 to-background relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-gold/3 border border-gold/2 rounded-full mb-9">
              <span className="text-black text-sm font-semibold tracking-wider uppercase">Our Services</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-gray-900 mb-6 tracking-tight">
              Excellence Across Industries
            </h2>
            
            <div className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-gold to-transparent mb-8" />
            
            <p className="text-xl text-black max-w-3xl mx-auto leading-relaxed">
              Hospitality, Finance, and Construction—three distinct sectors united by our commitment to quality and innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {/* Card 0 */}
            <div
              onMouseEnter={() => setHoveredIndex(0)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`cursor-pointer text-black transition-filter duration-300 ease-out ${hoveredIndex !== null && hoveredIndex !== 0 ? 'filter blur-sm' : 'filter blur-0'}`} 
            >
              <BusinessCard
                title={
                  <div className={`space-y-3 transform transition duration-300 ease-out ${hoveredIndex === 0 ? "scale-105" : "scale-100"}`}>
                    {/* Maitreya's — turns yellow when any card is hovered */}
                    <div className={
                      hoveredIndex !== null
                        ? "text-3xl md:text-4xl font-extrabold tracking-tight text-yellow-400"
                        : "text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gold to-accent"
                    }>
                      Maitreya's
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm md:text-base uppercase tracking-wide bg-white/10 px-3 py-1 rounded-full mb-2 font-semibold">Hostel and Kitchen</span>
                      <span className="text-sm text-gray-500">·</span>

                    </div>

                    <div className="text-base md:text-lg text-white-800 italic mt-2">Path to luxury stays at friendly prices</div>
                  </div>
                }
                description={
                  <div className={`text-sm text-white-800 transform transition duration-300 ease-out ${hoveredIndex === 0 ? "scale-105" : "scale-100"}`}>
                    <p className="mb-2">Boutique coastal hospitality on pristine Gokarna beaches — beachfront rooms, luxury AC stays, and authentic beach tents.</p>
                    <ul className="list-disc list-inside space-y-1 text-white-700">
                      <li>Seaside views & curated local experiences</li>
                      <li>Fresh coastal flavors from our kitchen</li>
                      <li>Affordable luxury with warm service</li>
                    </ul>
                  </div>
                }
                image={gokarnaImage}
                link="/gokarna-stay"
                gradient="gradient-coastal"
              />
            </div>

            {/* Card 1 */}
            <div
              onMouseEnter={() => setHoveredIndex(1)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`cursor-pointer text-black transition-filter duration-300 ease-out ${hoveredIndex !== null && hoveredIndex !== 1 ? 'filter blur-sm' : 'filter blur-0'}`}
            >
              <BusinessCard
                title={
                  <div className={`space-y-3 transform transition duration-300 ease-out ${hoveredIndex === 1 ? "scale-105" : "scale-100"}`}>
                    <div className={
                      hoveredIndex !== null
                        ? "text-3xl md:text-4xl font-extrabold tracking-tight text-yellow-400"
                        : "text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gold to-accent"
                    }>
                      Maitreya's
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm md:text-base uppercase tracking-wide bg-white/10 px-3 py-1 rounded-full font-semibold">Maitreya finance</span>
                    </div>

                    <div className="text-base md:text-lg text-white-800 italic mt-2">Way to upgrade your financial needs</div>
                  </div>
                }
                description={
                  <div className={`text-sm text-white-800 transform transition duration-300 ease-out ${hoveredIndex === 1 ? "scale-105" : "scale-100"}`}>
                    Assessment financial consulting and wealth management solutions. Expert guidance for personal investments, business finance, and strategic financial planning. · Maitreya's · Maitreya finance
                  </div>
                }
                image={businessTwoImage}
                link="/finance-services"
                gradient="gradient-luxury"
              />
            </div>

            {/* Card 2 */}
            <div
              onMouseEnter={() => setHoveredIndex(2)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`cursor-pointer text-black transition-filter duration-300 ease-out ${hoveredIndex !== null && hoveredIndex !== 2 ? 'filter blur-sm' : 'filter blur-0'}`}
            >
              <BusinessCard
                title={
                  <div className={`space-y-3 transform transition duration-300 ease-out ${hoveredIndex === 2 ? "scale-105" : "scale-100"}`}>
                    <div className={
                      hoveredIndex !== null
                        ? "text-3xl md:text-4xl font-extrabold tracking-tight text-yellow-400"
                        : "text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gold to-accent"
                    }>
                      Maitreya's
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm md:text-base uppercase tracking-wide bg-white/10 px-3 py-1 rounded-full mb-2 font-semibold">Realities and Equities</span>
                      <span className="text-sm text-gray-500">·</span>
                      
                    </div>

                    <div className="text-base md:text-lg text-white-800 italic mt-2">Needs for your luxury affordable dream homes</div>
                  </div>
                }
                description={
                  <div className={`text-sm text-white-800 transform transition duration-300 ease-out ${hoveredIndex === 2 ? "scale-105" : "scale-100"}`}>
                    Full-service construction and infrastructure development. From residential projects to commercial buildings, delivering quality craftsmanship and innovative design. · Maitreya's · Realities · Equities
                  </div>
                }
                image={businessThreeImage}
                link="/construction-services"
                gradient="gradient-platinum"
              />
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
