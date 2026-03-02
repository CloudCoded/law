import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white text-[#1d3f80] text-sm text-center px-4 py-6">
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
  );
}
