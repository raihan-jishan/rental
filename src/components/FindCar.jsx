import React from "react";
import { Location } from "../assets";
import Button from "./ui/button";
const FindCar = () => {
  return (
    <section className="section__container location__container" id="rent">
      <div className="location__image">
        <img src={Location} alt="location" />
      </div>
      <div className="location__content">
        <h2 className="section__header">FIND CAR IN YOUR LOCATIONS</h2>
        <p>
          Discover the perfect vehicle tailored to your needs, wherever you are.
          Our 'Find Car in Your Locations' feature allows you to effortlessly
          search and select from our premium fleet available near you. Whether
          you're looking for a luxury sedan, a spacious SUV, or a sporty
          convertible, our easy-to-use tool ensures you find the ideal car for
          your journey. Simply enter your location, and let us connect you with
          top-tier vehicles ready for rental.
        </p>
        <div className="location__btn">
          <Button className="btn" label={"Find a Location"} />
        </div>
      </div>
    </section>
  );
};

export default FindCar;
