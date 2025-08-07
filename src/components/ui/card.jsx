export const StoryCard = ({ item }) => {
  return (
    <div className="story__card">
      <div className="story__date">
        <span>{item.day}</span>
        <div>
          <p>{item.month}</p>
          <p>{item.year}</p>
        </div>
      </div>
      <h4>{item.title}</h4>
      <p>{item.description}</p>
      <img src={item.image} alt="story" />
    </div>
  );
};

export const RangeCard = ({ image, label }) => {
  return (
    <div className="range__card">
      <img src={image} alt="range" />
      <div className="range__details">
        <h4>{label}</h4>
        <a href="#">
          <i className="ri-arrow-right-line"></i>
        </a>
      </div>
    </div>
  );
};
