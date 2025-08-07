import React, { useState } from "react";
import { HeaderImage } from "../../../assets";
import { navLink } from "../../../constants";
import NavLink from "../navLink";
import Logo from "../logo";
import Button from "../button";
const TopBar = () => {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <header>
      <nav>
        <div className="nav__header">
          <Logo />
          <div
            className="nav__menu__btn"
            id="menu-btn"
            onClick={() => setNavOpen(!navOpen)}
          >
            <i className="ri-menu-line"></i>
          </div>
        </div>
        <ul className={`nav__links ${navOpen ? "open" : ""}`} id="nav-links">
          {navLink.map((item) => {
            return (
              <NavLink key={item.id} label={item.label} path={item.path} />
            );
          })}
        </ul>
        <div className="nav__btn">
          <Button label={"Get Started"} />
        </div>
      </nav>

      <div className="header__container" id="home">
        <h1>PREMIUM CAR RENTAL</h1>
        <form>
          <div className="input__group">
            <label htmlFor="location">Pick up & Return location</label>
            <input type="text" id="location" placeholder="Dallas, Texas" />
          </div>
          <div className="input__group">
            <label htmlFor="start">Start</label>
            <input type="text" id="start" placeholder="Aug 16, 10:00 AM" />
          </div>
          <div className="input__group">
            <label htmlFor="stop">Stop</label>
            <input type="text" id="stop" placeholder="Aug 18, 10:00 PM" />
          </div>
          <button type="submit" className="btn">
            <i className="ri-search-line"></i>
          </button>
        </form>
        <img src={HeaderImage} alt="header" />
      </div>

      <a href="#about" className="scroll__down">
        <i className="ri-arrow-down-line"></i>
      </a>
    </header>
  );
};

export default TopBar;
