import React from "react";
import { RangeCardData } from "../constants/data";
import { RangeCard } from "./ui/card";

const WideRange = () => {
  return (
    <section className="section__container range__container" id="about">
      <h2 className="section__header">WIDE RANGE OF VEHICLES</h2>
      <div className="range__grid">
         {RangeCardData.map((item) => {
          return (
            <RangeCard 
            key={item.id}
            image={item.image}
            label={item.label}
            />
          )
         })}
      </div>
    </section>
  );
};

export default WideRange;
