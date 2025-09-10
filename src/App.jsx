import Home from "./components/Home.jsx";
import FeatureProperties from "./components/FeatureProperties";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useState } from "react";
import PropertyModal from "./components/PropertyModal";

function App() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  return (
    <div className="min-h-screen w-full bg-gray-50">
      <Home />
      <FeatureProperties setSelectedProperty={setSelectedProperty} />
      <Contact />
      <Footer />

      {selectedProperty && (
        <PropertyModal
          properties={[selectedProperty]}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}

export default App;
