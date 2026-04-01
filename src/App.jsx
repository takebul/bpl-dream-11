import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./components/HomePage/Banner/Banner";
import Players from "./components/HomePage/Players/Players";
import Navbar from "./components/Navbar/Navbar";

const fetchPlayer = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  const playersPromise = fetchPlayer();
  const [coin, setCoin] = useState(50000);

  return (
    <>
      <Navbar coin={coin} />
      <Banner />
      <Suspense
        fallback={
          <p className="text-center">
            <span className="loading loading-dots loading-xl"></span>
          </p>
        }
      >
        <Players
          playersPromise={playersPromise}
          setCoin={setCoin}
          coin={coin}
        />
      </Suspense>
    </>
  );
}

export default App;
