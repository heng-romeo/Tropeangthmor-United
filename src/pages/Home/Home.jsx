
import Hero from "../../components/Hero/Hero";
import Statistics from "../../components/Statistics/Statistics";
import About from "../../components/About/About";
import Players from "../../components/Players/Players";
import Matches from "../../components/Matches/Matches";
import News from "../../components/News/News";
import Gallery from "../../components/Gallery/Gallery";

function Home() {
  return (
    <main className="home-page">
      <Hero />
      <Statistics />
      <About />
      <Players />
      <Matches />
      <News />
      <Gallery />
    </main>
  );
}

export default Home;
