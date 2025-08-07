import React from "react";
import { AppleLogo, GoogleLogo, DownloadApp as SideImage } from "../assets";

const DownloadApp = () => {
  return (
    <section className="download">
      <div className="section__container download__container">
        <div className="download__content">
          <h2 className="section__header">PREMIUM CAR RENTAL</h2>
          <div className="download__links">
            <a href="#">
              <img src={AppleLogo} alt="apple" />
            </a>
            <a href="#">
              <img src={GoogleLogo} alt="google" />
            </a>
          </div>
        </div>
        <div className="download__image">
          <img src={SideImage} alt="download" />
        </div>
      </div>
    </section>
  );
};

export default DownloadApp;
