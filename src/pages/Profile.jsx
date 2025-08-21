import React from "react";

const Profile = () => {
  return (
    <div className="flex justify-center items-center h-screen p-6 m-6">
      <div className="w-110 border-2 border-[#D2D2D2] bg-[rgb(247,248,249)]">
        <h1 className="p-10 bg-white font-bold text-xl">Account Setting</h1>
        <div className="flex justify-start gap-3 p-6 h-full">
          <div>
            <img
              src="https://tse4.mm.bing.net/th/id/OIP.7FsDgas0kcH0W1ajb1rZEgHaHa?pid=Api&P=0&h=180"
              alt="img"
              width={100}
              height={100}
            />
          </div>

          <div>
            <h1 className="font-bold">Marry Doe</h1>
            <p className="text-[#616161] font-medium">Marry@Gmail.com</p>
          </div>
        </div>
        <p className="text-[#3C4043] font-medium border-b-2 border-dashed border-[#868585] p-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam.
        </p>
        <div className="border-b-2 border-dashed border-[#868585] h-80 mb-10 "></div>
      </div>
    </div>
  );
};

export default Profile;
