import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

 
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [agency, setAgency] = useState("yes");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !phone || !email || !password || !company) {
      alert("Please fill in all the fields!");
      return;
    }
    navigate("/profile");
  };

  return (
    <div className="flex justify-center items-center h-screen p-10 ">
      <div className=" w-100 h-fit border-2 border-[#D2D2D2] bg-[#F7F8F9] p-6 mt-8 space-y-2">
        <h1 className="text-[2rem] font-bold w-[60%] ">
          Create your PopX account
        </h1>

        <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
          <div className="flex flex-col">
            <label className="text-[#7330FF] font-medium">
              Full Name<span className="text-[#E26B60]">*</span>
            </label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="border-2 border-[#D2D2D2] rounded-xl p-2"
              type="text"
              placeholder="Marry Doe"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-[#7330FF] font-medium">
              Phone Number<span className="text-[#E26B60]">*</span>
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border-2 border-[#D2D2D2] rounded-xl p-2"
              type="text"
              placeholder="1234567890"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-[#7330FF] font-medium">
              Email<span className="text-[#E26B60]">*</span>
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-2 border-[#D2D2D2] rounded-xl p-2"
              type="email"
              placeholder="marrydoe@gmail.com"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-[#7330FF] font-medium">
              Password<span className="text-[#E26B60]">*</span>
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-2 border-[#D2D2D2] rounded-xl p-2"
              type="password"
              placeholder="********"
            />
          </div>

          <div className="flex flex-col">
            <label className="text-[#7330FF] font-medium">
              Company Name<span className="text-[#E26B60]">*</span>
            </label>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="border-2 border-[#D2D2D2] rounded-xl p-2"
              type="text"
              placeholder="Educase India"
            />
          </div>

          <div>
            <p className="text-[#7330FF] font-medium">
              Are you an Agency?<span className="text-[#E26B60]">*</span>
            </p>
            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={agency === "yes"}
                  onChange={(e) => setAgency(e.target.value)}
                />
                <span>Yes</span>
              </label>

              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={agency === "no"}
                  onChange={(e) => setAgency(e.target.value)}
                />
                <span>No</span>
              </label>
            </div>
          </div>

          <button className="bg-[#6C25FF] py-2 px-4 rounded-lg text-white font-medium cursor-pointer mt-20">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
