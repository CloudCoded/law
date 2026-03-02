import React from "react";
import Navbar from "./Navbar";

export default function Review() {
  
  const reviews = [
    {
      name: "Ariel Knobbe",
      rating: 5,
      text: "Professional, knowledgeable, and highly skilled. Mr. Rothstein made the legal process seamless and stress-free. Thank you for your outstanding service!",
    },
    {
      name: "R.S.",
      rating: 5,
      text: "I highly recommend Rothstein for inheritance matters. Their expertise, professionalism, and dedication ensured a smooth process. They provided clear guidance and achieved the best outcome for my case. Truly exceptional service!",
    },
    {
      name: "J.D.",
      rating: 5,
      text: "I am extremely grateful for Mr. Rothstein’s dedication and expertise. He was always available to answer my questions and provided excellent legal guidance. I would highly recommend him!",
    },
    {
      name: "Michael T.",
      rating: 5,
      text: "I cannot recommend JRothstein law firm highly enough! From the very first consultation, they were professional, knowledgeable, and truly cared about my case. They walked me through every step of the legal process and fought tirelessly to get me the best outcome possible. Thanks to their expertise, I won my case with confidence. If you need dedicated and trustworthy legal representation, this is the firm to choose!",
    },
    {
      name: "Sarah L.",
      rating: 5,
      text: "They handled my case with precision, care, and deep legal expertise. Communication was excellent—I was always kept informed, and they were available to answer any questions I had. I felt heard, supported, and valued as a client. I wouldn’t hesitate to recommend them to anyone in need of top-tier legal assistance.",
    },
    {
      name: "David R.",
      rating: 5,
      text: "I had a complex legal issue, and JRothstein provided outstanding service. They were thorough, responsive, and extremely knowledgeable about the law. Their strategic approach helped me reach a favorable resolution much quicker than I expected. I am beyond grateful for their expertise and professionalism. If you need a skilled attorney who truly fights for their clients, look no further!",
    },
  ];

  return (
    <>
      <Navbar />
      <section className="flex flex-col md:flex-row max-w-6xl mx-auto px-4 py-10">
        {/* Left Side: Reviews */}
        <div className="md:w-2/3 pr-6">
          <h2 className="text-2xl font-bold text-[#1d3f80] mb-4">
            Testimonials
          </h2>
          {reviews.map((review, index) => (
            <div key={index} className="mb-6 pb-4 border-b border-gray-300">
              <div className="flex items-center mb-2">
                {Array(review.rating)
                  .fill()
                  .map((_, i) => (
                    <span key={i} className="text-yellow-500 text-xl">
                      ★
                    </span>
                  ))}
              </div>
              <p className="italic text-gray-700">"{review.text}"</p>
              <p className="font-semibold mt-2">- from {review.name}</p>
            </div>
          ))}
        </div>

        {/* Right Side: Contact Form (Fixed Height) */}
        <div className="md:w-1/3 flex-shrink-0 h-[600px] bg-white p-6 shadow-lg rounded-md">
          <h2 className="text-2xl font-bold text-[#1d3f80] text-center mb-4">
            Contact Us
          </h2>
          <p className="text-center text-sm text-gray-600 mb-4">
            Free Initial Consultation <br />
            Weekend & Evening Hours <br />
            Available by Appointment <br />
            {/* <span className="font-bold text-lg">(303) 862-9124</span> */}
          </p>
          <form
            className="space-y-4"
            action="https://formspree.io/f/mzzdlord"
            method="POST"
          >
            <input
              type="text"
              name="name"
              placeholder="Name (Required)"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d3f80]"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email (Required)"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d3f80]"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone (Required)"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d3f80]"
              required
            />
            <textarea
              placeholder="Message"
              name="message"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#1d3f80]"
              rows={4}
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 bg-[#8bc34a] text-white font-semibold rounded-md hover:bg-green-600 transition"
            >
              Contact Us Now
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-[#1d3f80] text-white text-sm text-center px-4 py-6">
        <p className="font-bold">
          Facing a legal challenge? You don’t have to go through it alone. Our
          experienced attorneys are here to provide the expert guidance and
          aggressive representation you need.
        </p>
        {/* <p className="mt-2">
          This site is protected by reCAPTCHA and the Google Privacy Policy and
          Terms of Service apply.
        </p> */}
        <p className="mt-2 max-w-3xl mx-auto">
          No Obligation. No Hidden Fees. Just Real Legal Help.
        </p>
        <p className="mt-4">&copy; 2024, Law Office of rothstein</p>
        {/* <p className="font-bold mt-1">
          <span className="text-black">JUSTIA</span> Elevate | Websites for
          Lawyers
        </p> */}
      </footer>
    </>
  );
}
