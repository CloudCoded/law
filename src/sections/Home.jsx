import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import Middle from "./Middle";
import Footer from "./Footer";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Home() {
  const navigate = useNavigate();
  const contactSectionRef = useRef(null);

  // Scroll Function
  const scrollToContact = () => {
    contactSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const reviews = [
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
      name: "A.K.",
      rating: 5,
      text: "Professional, knowledgeable, and highly skilled. Mr. Rothstein made the legal process seamless and stress-free. Thank you for your outstanding service!",
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
  };

  return (
    <>
      {/* Navbar Section */}

      <section className="w-full h-auto bg-[#1d3f80] p-5 sticky">
        <div className="flex flex-col md:flex-row justify-around items-center text-white text-[18px] leading-[22px] gap-4">
          <p className="text-center">JRothstein.LawFirm</p>
          <div
            className="w-full md:w-[120px] h-[50px] flex justify-center items-center bg-white cursor-pointer rounded-md"
            onClick={scrollToContact}
          >
            <p className="text-[#1d3f80]">Contact us</p>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <Middle scrollToContact={scrollToContact} />

      {/* Client Reviews Section */}
      <section className="w-full p-20 bg-white flex flex-col items-center">
        <h2 className="text-2xl font-bold text-[#1d3f80]">Client Reviews</h2>

        <div className="w-[100%] max-w-lg mt-6">
          <Slider {...settings}>
            {reviews.map((review, index) => (
              <div key={index} className="text-center px-4">
                <div className="flex justify-center mb-2">
                  {Array(review.rating)
                    .fill(0)
                    .map((_, i) => (
                      <span key={i} className="text-yellow-500 text-2xl">
                        ★
                      </span>
                    ))}
                </div>
                <p className="italic text-gray-700">{review.text}</p>
                <p className="mt-4 font-bold">{review.name}</p>
              </div>
            ))}
          </Slider>
        </div>

        <button
          className="mt-10 px-5 p-2 border border-[#1d3f80] text-[#1d3f80] font-semibold rounded-md hover:bg-[#1d3f80] hover:text-white transition"
          onClick={() => navigate("/review")}
        >
          View More
        </button>
      </section>

      {/* Contact Us Section */}
      <section
        className="w-full py-16 bg-[#1d3f80] flex justify-center"
        ref={contactSectionRef}
      >
        <div className="w-[80%] max-w-5xl flex flex-col md:flex-row items-center md:items-start">
          {/* Left Side - Contact Info */}
          <div className="w-full md:w-1/2 text-white p-6">
            <h2 className="text-3xl font-bold">Contact Us</h2>
            <ul className="mt-4 space-y-4">
              <li className="flex items-center">
                <span className="w-8 h-8 flex items-center justify-center border-2 border-white rounded-full text-lg font-bold">
                  1
                </span>
                <span className="ml-3">Free Initial Consultation</span>
              </li>
              <li className="flex items-center">
                <span className="w-8 h-8 flex items-center justify-center border-2 border-white rounded-full text-lg font-bold">
                  2
                </span>
                <span className="ml-3">Over 20 Years of Experience</span>
              </li>
              <li className="flex items-center">
                <span className="w-8 h-8 flex items-center justify-center border-2 border-white rounded-full text-lg font-bold">
                  3
                </span>
                <span className="ml-3">Master's Degree in Taxation</span>
              </li>
            </ul>
            <p className="mt-6 text-sm">
              Fill out the contact form to schedule your free initial
              consultation.
            </p>
          </div>

          {/* Right Side - Contact Form */}
          <div className="w-full md:w-1/2 bg-white p-6 shadow-lg rounded-md">
            <h2 className="text-2xl font-bold text-[#1d3f80] text-center">
              Leave Us a Message
            </h2>
            <form
              className="mt-4 space-y-4"
              action="https://formspree.io/f/mzzdlord"
              method="POST"
            >
              <input
                type="text"
                name="name"
                placeholder="Name (Required)"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1d3f80]"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email (Required)"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1d3f80]"
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone (Required)"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1d3f80]"
                required
              />
              <textarea
                name="message"
                placeholder="Message"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1d3f80]"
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
        </div>
      </section>
      <Footer />
    </>
  );
}
