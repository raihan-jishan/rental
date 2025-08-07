import React from "react";
import { BannerImage } from "../constants/data";

const Banner = () => {
  return (
    <section className="banner__container">
      <div className="banner__wrapper">
        {BannerImage.map((item) => {
          return (
            <img
              key={item.id}
              src={item.imageUrl}
              alt="banner image was not found!"
            />
          );
        })}
      </div>
    </section>
  );
};

export default Banner;
