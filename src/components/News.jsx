import React from "react";

const News = () => {
  return (
    <section className="news" id="contact">
      <div className="section__container news__container">
        <h2 className="section__header">Stay up to date on all the latest news.</h2>
        <form action="/">
          <input type="text" placeholder="Your email" />
          <button className="btn">
            <i className="ri-send-plane-fill"></i>
          </button>
        </form>
      </div>
    </section>
  );
};

export default News;
