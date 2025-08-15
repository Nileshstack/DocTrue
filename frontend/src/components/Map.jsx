import React from "react";

const Map = () => {
  return (
    <div className="bg-gray-50">
      <div className="flex justify-center py-8">
        <div className="w-full max-w-4xl rounded-lg overflow-hidden shadow-md">
          <iframe
            title="Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086394408258!2d-122.41941508468162!3d37.77492927975988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5c6b4b6d%3A0x9b8d2d84a2f1e0d4!2sSan%20Francisco!5e0!3m2!1sen!2sus!4v1702398888888!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      <footer className="py-6">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center text-lg text-blue-700">
          <a href="#" className="hover:underline">
            Privacy Policy
          </a>

          <p className="text-center mt-25">
            © 2025 Acme Co. — All rights reserved.
          </p>

          <a href="#" className="hover:underline">
            Terms of Service
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Map;
