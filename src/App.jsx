import React from "react";  
import TopBar from "./components/ui/shared/topBar";
import "./css/main.css";
import "./css/widerange.css";
import "./css/responsibe.css";
import "./css/findcar.css";
import "./css/selectcar.css";
import "./css/storybehind.css";
import "./css/banner.css";
import "./css/download.css";
import "./css/news.css";
import "./css/footer.css";
import WideRange from "./components/WideRange";
import FindCar from "./components/FindCar";
import SelectCar from "./components/SelectCar";
import StoryBehind from "./components/StoryBehind";
import Banner from "./components/Banner"; 
import DownloadApp from "./components/DownloadApp";
import News from "./components/News";
import Footer from "./components/ui/shared/footer";
function App() {
  return (
    <div>
      <TopBar /> 
      <WideRange /> 
      <FindCar />
      <SelectCar />
       <StoryBehind />
       <Banner /> 
       <DownloadApp /> 
       <News />
       <Footer />
    </div>
  );
}

export default App;
