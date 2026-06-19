import HeroSlider from "../components/heroSlider.jsx";
import { Navbaar } from "../components/Navbar.jsx";
import Features from "../components/Features.jsx";
import { ProductCards } from "../components/HomeProducts.jsx";
import { Footers } from "../components/Footer.jsx";

function Home() {
  return (
    <div>
      <Navbaar />
      <HeroSlider />
      <Features />
      <ProductCards gridCols="grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 p-2" />
      <Footers />
    </div>
  );
}

export default Home;
