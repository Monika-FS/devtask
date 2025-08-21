import React from "react";

const Login = () => {
  return (
    <div className="flex justify-center items-center h-screen p-10">
      <div className=" w-100 h-screen border-2 border-[#D2D2D2] bg-[#F7F8F9] p-6 py-20 space-y-2 mt-6">
        <h1 className="text-[2rem] font-bold w-[70%]">
          Signin to your PopX account
        </h1>
        <p className="text-[#908f8f] text-xl font-medium">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit
        </p>
        <form className="flex flex-col space-y-4">
          <div className="flex flex-col">
            <label className="text-[#7330FF] font-medium">Email Address</label>
            <input
              className="border-2 border-[#D2D2D2] rounded-xl p-2"
              type="text"
              placeholder="Enter Email"
            />
          </div>

          <div className="flex flex-col ">
            <label className="text-[#7330FF] font-medium">Password</label>
            <input
              className="border-2 border-[#D2D2D2] rounded-xl p-2"
              type="text"
              placeholder="Enter password"
            />
          </div>

          <button
            onClick={() => navigate("/profile")}
            className="bg-[#acacac] py-2 px-4 rounded-lg text-black font-medium cursor-pointer mt-20"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
