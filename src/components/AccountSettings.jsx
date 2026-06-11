import { Camera } from "lucide-react";

const AccountSettings = () => {
  return (
    <div className="min-h-screen bg-[#F7F8F9] flex justify-center">
      <div className="w-full max-w-sm">
        <div className="bg-white px-6 py-5 shadow-sm">
          <h1 className="text-[28px] font-medium text-[#1D2226]">
            Account Settings
          </h1>
        </div>
        <div className="bg-[#F7F8F9] px-4 py-4">
          <div className="bg-[#F7F8F9] border-b border-dashed border-gray-300 pb-6">
            {/* Profile Section */}
            <div className="flex gap-4">
              <div className="relative">
                <img
                  src="https://www.w3schools.com/howto/img_avatar2.png"
                  alt="profile"
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="absolute bottom-0 right-0 w-7 h-7 bg-[#6C25FF] rounded-full flex items-center justify-center">
                  <Camera size={14} className="text-white" />
                </div>
              </div>

              <div>
                <h2 className="font-bold text-[20px] text-[#1D2226]">
                  Marry Doe
                </h2>
                <p className="text-[16px] text-[#1D2226]">
                  Marry@gmail.com
                </p>
              </div>
            </div>
            <p className="mt-6 text-[15px] leading-8 text-[#1D2226]">
              Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
              Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
              Magna Aliquyam Erat, Sed Diam
            </p>
          </div>
          <div className="h-[500 px] border-b border-dashed border-gray-300"></div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
