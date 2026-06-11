import { useNavigate } from "react-router-dom";


const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7F8F9] flex flex-col justify-end px-6 pb-10">
      <div>
        <h1 className="text-[32px] font-bold text-[#1D2226] leading-tight">
          Welcome to PopX
        </h1>

        <p className="mt-3 text-[#919191] text-xl leading-8">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div className="mt-8 space-y-4 flex flex-col">
          <button
            className="w-full bg-[#6C25FF] text-white py-3 rounded-md font-medium"
            onClick={() => navigate("/register")}
          > Create Account</button>

          <button className="w-full bg-[#6C25FF] text-white py-3 rounded-md font-medium"
            onClick={() => navigate("/login")}
          >Already Registered? Login</button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;