import React, { useEffect, useRef } from "react";
import Swiper from "swiper";
import "swiper/css";
import "swiper/css/effect-coverflow";
import Button from "../components/ui/button";
import { Select1, Select2, Select3, Select4, Select5 } from "../assets";

const SelectCar = () => {
  const priceList = ["225", "455", "275", "625", "395"];
  const priceRef = useRef(null);
  const swiperRef = useRef(null);
  const swiperContainerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current[0]?.classList.add("show__info");

    swiperRef.current = new Swiper(swiperContainerRef.current, {
      loop: true,
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      speed: 600, // Smooth transition speed
      coverflowEffect: {
        rotate: 0,
        depth: 100, // Reduced for better performance
        modifier: 1,
        scale: 0.85, // Smoother scaling
        slideShadows: false,
        stretch: 0,
      },
      on: {
        slideChangeTransitionStart: function () {
          const index = this.realIndex;
          if (priceRef.current) {
            priceRef.current.innerText = priceList[index];
          }
          cardsRef.current.forEach((card) => {
            card?.classList.remove("show__info");
          });
          cardsRef.current[index]?.classList.add("show__info");
        },
      },
    });
  }, []);

  const cars = [
    {
      img: Select1,
      speed: "200",
      milage: "15",
    },
    {
      img: Select2,
      speed: "215",
      milage: "16",
    },
    {
      img: Select3,
      speed: "306",
      milage: "12",
    },
    {
      img: Select4,
      speed: "350",
      milage: "08",
      seats: "2",
    },
    {
      img: Select5,
      speed: "254",
      milage: "10",
    },
  ];

  return (
    <section className="select__container" id="ride">
      <h2 className="section__header">PICK YOUR DREAM CAR TODAY</h2>
      <div className="swiper" ref={swiperContainerRef}>
        <div className="swiper-wrapper">
          {cars.map((car, index) => (
            <div className="swiper-slide" key={index}>
              <div
                className="select__card"
                ref={(el) => (cardsRef.current[index] = el)}
              >
                <img src={car.img} alt={`select-${index}`} />
                <div className="select__info">
                  <div className="select__info__card">
                    <span>
                      <i className="ri-speed-up-line"></i>
                    </span>
                    <h4>
                      {car.speed} <span>km/h</span>
                    </h4>
                  </div>
                  <div className="select__info__card">
                    <span>
                      <i className="ri-settings-5-line"></i>
                    </span>
                    <h4>
                      6 <span>speed</span>
                    </h4>
                  </div>
                  <div className="select__info__card">
                    <span>
                      <i className="ri-roadster-line"></i>
                    </span>
                    <h4>
                      {car.seats || "5"} <span>seats</span>
                    </h4>
                  </div>
                  <div className="select__info__card">
                    <span>
                      <i className="ri-signpost-line"></i>
                    </span>
                    <h4>
                      {car.milage} <span>milage</span>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form action="/" className="select__form">
        <div className="select__price">
          <span>
            <i className="ri-price-tag-3-line"></i>
          </span>
          <div>
            <span id="select-price" ref={priceRef}>
              225
            </span>{" "}
            /day
          </div>
        </div>
        <div className="select__btns">
          <Button className={"btn"} label={"View Details"} />
          <Button className={"btn"} label={"Rent Now"} />
        </div>
      </form>
    </section>
  );
};

export default SelectCar;
