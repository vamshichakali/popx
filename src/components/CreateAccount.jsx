import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateAccount = () => {
  const [agency, setAgency] = useState("yes");
  const navigate=useNavigate();


  return (
    <div className=" bg-[#F7F8F9] flex justify-center">
      <div className="w-full max-w-sm px-6 py-10 flex flex-col min-h-screen">
        <h1 className="text-[34px] font-bold text-[#1D2226] leading-tight">
          Create your <br /> PopX account
        </h1>

        <div className="mt-8 flex flex-col gap-6">
          <div className="relative">
            <label className="absolute -top-3 left-3 bg-[#F7F8F9] px-1 text-sm text-[#6C25FF]">
              Full Name*
            </label>
            <input
              type="text"
              placeholder="Enter your Full Name"
              className="w-full border border-gray-300 rounded-md px-4 py-4 outline-none"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-3 left-3 bg-[#F7F8F9] px-1 text-sm text-[#6C25FF]">
              Phone number*
            </label>
            <input
              type="text"
              placeholder="Enter your Phone Number"
              className="w-full border border-gray-300 rounded-md px-4 py-4 outline-none"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-3 left-3 bg-[#F7F8F9] px-1 text-sm text-[#6C25FF]">
              Email address*
            </label>
            <input
              type="email"
              placeholder="Enter your Email"
              className="w-full border border-gray-300 rounded-md px-4 py-4 outline-none"
            />
          </div>

          <div className="relative">
            <label className="absolute -top-3 left-3 bg-[#F7F8F9] px-1 text-sm text-[#6C25FF]">
              Password*
            </label>
            <input
              type="password"
              placeholder="Type your Password"
              className="w-full border border-gray-300 rounded-md px-4 py-4 outline-none"
            />
          </div>
          <div className="relative">
            <label className="absolute -top-3 left-3 bg-[#F7F8F9] px-1 text-sm text-[#6C25FF]">
              Company name
            </label>
            <input
              type="text"
              placeholder="Marry Doe"
              className="w-full border border-gray-300 rounded-md px-4 py-4 outline-none"
            />
          </div>
          <div>
            <p className="text-[#1D2226] font-medium mb-4">
              Are you an Agency? <span className="text-red-500">*</span>
            </p>

            <div className="flex gap-8">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  checked={agency === "yes"}
                  onChange={(e) => setAgency(e.target.value)}
                  className="w-5 h-5 accent-[#6C25FF]"
                />
                <span className="text-lg">Yes</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  checked={agency === "no"}
                  onChange={(e) => setAgency(e.target.value)}
                  className="w-5 h-5 accent-[#6C25FF]"
                />
                <span className="text-lg">No</span>
              </label>
            </div>
          </div>
        </div>

        <button onClick={()=>navigate("/account")} className="mt-6 bg-[#6C25FF] text-white font-semibold py-4 rounded-md text-lg">
          Create Account
        </button>
      </div>
    </div>
  );
};

export default CreateAccount;
