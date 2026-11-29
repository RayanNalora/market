import Benefits from "../../components/home/Benefits/Benefits"
import Hero from "../../components/home/Hero/Hero"
import NewArrivals from "../../components/home/NewArrivals/NewArrivals"
import PromotionalBanners from "../../components/home/PromotionalBanners/PromotionalBanners"
import PromotionalFeatures from "../../components/home/PromotionalFeatures/PromotionalFeatures"
import features from "../../data/features"
import { products } from "../../data/product"

function Home() {
  return (
    <div>
      <Hero/>
      <Benefits/>
      <NewArrivals products={products.slice(0,5)}/>
      <PromotionalBanners/>
      <PromotionalFeatures features={features}/>
    </div>
  )
}

export default Home