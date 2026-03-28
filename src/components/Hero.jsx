import React from "react";
import Button from "@/components/common/Button";
import Heading from "@/components/common/Heading";
import Image from "next/image";
import Slider from "./Slider";
import { SQUARE_DATA } from "@/utils/helper";

const Hero = () => {
  return (
    <div className="relative max-w-360 w-full mx-auto lg:mb-30.25 md:mt-0 mt-15">
      <Image
        src="/Images/webp/Home.webp"
        width={1440}
        height={1628}
        style={{ maxWidth: "100%", objectFit: "contain" }}
        alt="logo"
        className="w-full h-auto md:h-250 lg:h-auto"
      />

      <div
        className="absolute top-[2%]
        sm:top-[5%] md:top-[12%] lg:top-[8%] xl:top-39.25
        left-1/2 -translate-x-1/2
        w-[60%] xl:w-full xl:max-w-182
        flex flex-col items-center
        gap-1 sm:gap-3 xl:gap-6.25
        text-center lg:px-0 px-2
      "
      >
        <Heading
          title={"A wonderful way to Transform your walls."}
          className={
            "leading-120 md:text-4xl text-xl sm:text-2xl xl:w-190 w-full"
          }
        />
        <p
          className={`
          w-full font-medium leading-140
          text-[clamp(10px,1.5vw,100%)]
          xl:text-xl
           px-0 xl:px-0 md:px-20
          `}
        >
          No matter your decorating style, we've got the tricks that can give
          life to your walls and bring out your true personality.
        </p>
        <Button
          text={"Square Your Photos"}
          className="
            bg-primary w-fit text-white font-semibold
            leading-100 rounded-full border
            duration-300 ease-in border-transparent
            hover:text-primary hover:bg-white hover:border hover:border-primary
            shadow-[0px_12px_43.8px_-10px_rgba(237,28,37,1)]
            text-[clamp(8px,1.2vw,100%)] xl:text-xl
            px-2 md:px-3 lg:px-6
            py-2 md:py-3 lg:py-3.75
          "
        />
      </div>

      <div className="absolute lg:-bottom-[6%] md:-bottom-[4%] sm:bottom-[6%] bottom-[8%] right-[5%] w-[35%] sm:w-[40%] md:w-[45%] xl:w-[49%]">
        <Slider />
      </div>
      <div
        className="absolute left-[5%] md:left-[7%]
        lg:left-[5%] xl:left-[5%] bottom-[16%]
         sm:bottom-[14%] md:bottom-[4%] 
        lg:-bottom-[10%] xl:bottom-0 flex flex-col
        w-[40%] xl:w-auto xl:max-w-139.5
        gap-2 xl:gap-6.75
      "
      >
        <Heading
          title={"It's so simple, even a child can do it."}
          className={"leading-120 text-base sm:text-xl md:text-3xl "}
        />
        <div className=" hidden sm:block">
          {SQUARE_DATA.map((item, index) => (
            <div
              key={index}
              className="flex  gap-2 xl:gap-4.25 items-center py-1 xl:py-4"
            >
              <span
                className="shrink-0 rounded-full flex items-center justify-center
                bg-primary text-white font-semibold leading-100
                h-[clamp(12px,1.5vw,24px)] w-[clamp(12px,1.5vw,24px)]
                xl:h-6 xl:w-6
                text-[clamp(6px,0.8vw,10px)] xl:text-[10px]
              "
              >
                {index + 1}
              </span>
              <span
                className="
                font-medium leading-140
                text-[10px] md:text-lg xl:text-xl
              "
              >
                {item}
              </span>
            </div>
          ))}
        </div>
        <Button
          text={"Square Your Photos"}
          className="
            bg-primary w-fit text-white font-semibold
            leading-100 rounded-full border
            duration-300 ease-in border-transparent
            hover:text-primary hover:bg-white hover:border hover:border-primary
            text-[clamp(8px,1.2vw,100%)] xl:text-xl
             shadow-[0px_12px_43.8px_-10px_rgba(237,28,37,1)]
            px-2 md:px-3 lg:px-6
            py-2 md:py-3  lg:py-3.75
          "
        />
      </div>
    </div>
  );
};

export default Hero;
