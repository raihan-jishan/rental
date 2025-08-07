import { StoryBehindData } from "../constants/data";
import { StoryCard } from "./ui/card";

const StoryBehind = () => {
  return (
    <section className="section__container story__container">
      <h2 className="section__header">STORIES BEHIND THE WHEEL</h2>
      <div className="story__grid">
        {StoryBehindData.map((item) => {
          return <StoryCard key={item.id} item={item} />;
        })}
      </div>
    </section>
  );
};

export default StoryBehind;
