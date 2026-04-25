import Image from "next/image";
import React from "react";

export const Header = () => {
  return (
    <>
      {/* Mobile Header */}
      <div className="w-full lg:hidden h-[10vh]"></div>
      {/* Desktop Header */}
      <div className="w-full flex items-center justify-between max-w-7xl m-auto py-5 fixed h-[10vh] top-0 left-0 right-0">
        <div className="flex items-center justify-center gap-2">
          <Image
            src={"/transparent.png"}
            alt="wolzz icon"
            height={50}
            width={50}
          />
          <Image
            src={"/Logo-Black-Horizontal.png"}
            alt="wolzz logo"
            width={150}
            height={150}
          />
        </div>
        <div>
            
        </div>
      </div>
    </>
  );
};
