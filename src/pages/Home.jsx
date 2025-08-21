import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="flex justify-center items-center h-screen p-10">
        <div className="flex flex-col w-80 h-[90%] justify-end border-2 border-[#D2D2D2] bg-[#F7F8F9] p-6 space-y-2">
          <h1 className="text-2xl font-bold">Welcome to PopX</h1>
          <p className="text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </p>
          <button
            onClick={() => navigate("/register")}
            className="bg-[#6C25FF] py-2 px-4 rounded-lg text-white font-medium cursor-pointer"
          >
            Create Account
          </button>
          <button
            onClick={() => navigate("/login")}
            className="bg-[#DCCEFA] py-2 px-4 rounded-lg text-black font-medium cursor-pointer"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
