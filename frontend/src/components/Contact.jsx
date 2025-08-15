import React, { useEffect, useState } from "react";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const Contact = () => {
  const [infoText, setInfoText] = useState("");

  useEffect(() => {
    const loadDescription = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/contact-description"
        );
        const result = await response.json();
        setInfoText(result.description || "");
      } catch (error) {
        console.error("Failed to fetch contact description:", error);
      }
    };

    loadDescription();
  }, []);

  const contactItems = [
    {
      icon: <PhoneIcon className="h-6 w-6 text-black mb-3" />,
      title: "Phone",
      detail:
        "Call us during working hours for quick assistance from our team.",
    },
    {
      icon: <EnvelopeIcon className="h-6 w-6 text-black mb-3" />,
      title: "Email",
      detail:
        "Drop us an email and expect a reply within one business day.",
    },
    {
      icon: <MapPinIcon className="h-6 w-6 text-black mb-3" />,
      title: "Address",
      detail:
        "Our office is centrally located for easy access. Come visit us.",
    },
  ];

  return (
    <section className="bg-gray-50 w-full py-10 px-6 flex justify-center">
      <div className="max-w-5xl w-full">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          How to Reach Us
        </h2>
        <p className="text-black mb-8 max-w-3xl">{infoText}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {contactItems.map((item, index) => (
            <div
              key={index}
              className="border rounded-lg p-5 flex flex-col"
            >
              {item.icon}
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-blue-600 text-sm">{item.detail}</p>
            </div>
          ))}
        </div>

        <p className="text-black text-lg">
          Want to know more? Fill out the form below to request a demo
          or get details about our services.
        </p>
      </div>
    </section>
  );
};

export default Contact;
