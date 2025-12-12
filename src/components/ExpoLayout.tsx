export default function ExpoLayout() {
  return (
    <section id="expo-layout" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Expo Layout
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the comprehensive layout of the Academic Excellence & Tech Expo 2026 at Maharaja Ground, Mysore
          </p>
        </div>

        {/* Expo Layout Image */}
        <div className="flex justify-center">
          <div className="w-full max-w-5xl">
            <img
              src="https://firebasestorage.googleapis.com/v0/b/blink-451505.firebasestorage.app/o/user-uploads%2FL5VtTIPiBJcg5JRBxlzOHQI9wAK2%2FEXPO202621__a020d4f8.jpg?alt=media&token=aa7d320e-adba-447b-a4b3-141e1f65696b"
              alt="AE Tech Expo 2026 Layout - Maharaja Ground Mysore"
              className="w-full h-auto rounded-lg shadow-lg border border-border hover:shadow-xl transition-shadow duration-300"
              loading="lazy"
            />
          </div>
        </div>

        {/* Layout Information */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Main Areas</h3>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li className="flex items-start space-x-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <span><strong>Open Stage:</strong> Central venue for presentations and demonstrations</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <span><strong>Sponsor's Display Area:</strong> Premium showcasing space</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <span><strong>Premium Stalls:</strong> High-visibility vendor locations</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <span><strong>Standard Stalls:</strong> Exhibition booths for exhibitors</span>
              </li>
            </ul>
          </div>

          <div className="bg-card border border-border rounded-lg p-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Special Zones</h3>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li className="flex items-start space-x-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <span><strong>Kids Play Area:</strong> Entertainment for young visitors</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <span><strong>Food Stalls:</strong> Refreshment and dining options</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <span><strong>Car Display Area:</strong> Automotive showcase zone</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="inline-block w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                <span><strong>Parking:</strong> Convenient parking facilities available</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 mt-12">
          <h3 className="text-xl font-semibold text-foreground mb-4">Event Details</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-muted-foreground text-sm mb-2">Location</p>
              <p className="text-foreground font-medium">Maharaja Ground, Mysore</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-2">Dates</p>
              <p className="text-foreground font-medium">January 9-11, 2026</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-2">Venue Size</p>
              <p className="text-foreground font-medium">Large-scale exhibition ground</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
