import React, { useState } from "react";

const Form = () => {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [mail, setMail] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          contact: phone,
          email: mail,
        }),
      });

      const result = await response.json();
      console.log("Server Response:", result);
      setFullName("");
      setMail("");
      setPhone("");
    } catch (error) {
      console.error("Form submission failed:", error);
    }
  };

  const inputClasses =
    "bg-gray-100 text-gray-700 placeholder-blue-500 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 py-10  px-120 flex flex-wrap items-end gap-15"
    >
      <div className="flex flex-col">
        <label className="mb-3 font-medium">Name</label>
        <input
          type="text"
          placeholder="Your Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-3 font-medium">Contact Number</label>
        <input
          type="text"
          placeholder="Your Contact Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col">
        <label className="mb-3 font-medium">Email Address</label>
        <input
          type="email"
          placeholder="Your Email Address"
          value={mail}
          onChange={(e) => setMail(e.target.value)}
          className={inputClasses}
        />
      </div>

      <button
        type="submit"
        className="bg-blue-700 text-white font-semibold rounded px-6 py-2 hover:bg-blue-900"
      >
        Submit
      </button>
    </form>
  );
};

export default Form;
