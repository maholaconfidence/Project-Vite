import "./App.css";
import Hero from "./components/Hero";
import Heading from "./components/Heading";

import Navbar from "./components/Navbar";
import Search from "./components/Search";
function App() {
  return (
    <section >
      <div>
        <Navbar/>
        <Heading />
        <Search />
       <Hero />
      </div>
    </section>
  );
}

export default App;
