import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <section className="w-full h-auto bg-[#1d3f80] p-5 sticky">
    <div className="flex flex-col md:flex-row justify-around items-center text-white text-[18px] leading-[22px] gap-4">
      <p className="text-center">JRothstein.LawFirm</p>
        <div
          className="w-full md:w-[120px] h-[50px] flex justify-center items-center bg-white cursor-pointer rounded-md"
          onClick={() => navigate("/")}
        >
          <p className="text-[#1d3f80]">Back</p>
        </div>
      </div>
    </section>
  );
}
