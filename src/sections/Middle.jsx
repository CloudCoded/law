import React from "react";
import lawbook from "../assets/lawbook.jpg";
import lawyers from "../assets/lawyers.jpg";

export default function Middle({ scrollToContact }) {
  return (
    <section
      className="relative bg-cover bg-center text-white text-center px-4 py-6 min-h-[500px] flex items-center justify-center"
      style={{ backgroundImage: `url(${lawyers})` }}
    >
      {/* Background Overlay for better text contrast */}
      <div className="absolute inset-0 bg-blue-900/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl text-center">
        <h2 className="text-4xl font-bold mb-4">Experience You Can Trust</h2>
        <button className="bg-green-500 hover:bg-green-600 text-black font-bold py-2 px-6 rounded cursor-pointer" onClick={scrollToContact}>
          Contact Us Now
        </button>
        <p className="mt-4 text-lg">For a Free Initial Consultation</p>
      </div>

      {/* Lawyers Image Positioned Over Background */}
      {/* <img
        src={lawyers}
        alt="Lawyers"
        className="absolute right-10 bottom-0 max-h-[400px] object-cover shadow-lg"
      /> */}
    </section>
  );
}
