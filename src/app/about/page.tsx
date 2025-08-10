import React from "react";

const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto my-10 p-8 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">About Us</h1>
      <p className="mb-6 text-gray-700">
        Welcome to Espllo! We are passionate about delivering innovative
        solutions that empower businesses and individuals to achieve more.
      </p>
      <h2 className="text-2xl font-semibold mb-2 text-gray-800">Our Mission</h2>
      <p className="mb-6 text-gray-700">
        Our mission is to create high-quality products and services that make a
        positive impact on our clients and the world.
      </p>
      <h2 className="text-2xl font-semibold mb-2 text-gray-800">Our Team</h2>
      <ul className="mb-6 list-disc list-inside text-gray-700">
        <li>
          <strong>Jane Doe</strong> – CEO &amp; Founder
        </li>
        <li>
          <strong>John Smith</strong> – Lead Developer
        </li>
        <li>
          <strong>Emily Johnson</strong> – UX Designer
        </li>
      </ul>
      <h2 className="text-2xl font-semibold mb-2 text-gray-800">Contact Us</h2>
      <p className="text-gray-700">
        Have questions? Reach out at{" "}
        <a href="mailto:info@espllo.com" className="text-blue-600 underline">
          info@espllo.com
        </a>
        .
      </p>
    </div>
  );
};

export default About;
