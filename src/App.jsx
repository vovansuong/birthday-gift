import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Envelope from "./components/Envelope";
import PhotoGallery from "./components/PhotoGallery";
import MessageCards from "./components/MessageCards";
import BirthdayLetter from "./components/BirthdayLetter";
import FinalPage from "./components/FinalPage";
import Navigation from "./components/Navigation";
import MusicPlayer from "./components/MusicPlayer";
function App() {
  return (
    <>

    <Navigation />
      <main className="birthday-page">
        <section className="welcome-card" id="home">
          
          <Envelope
            onContinue={() => {
              document.getElementById("memories")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          />
          <PhotoGallery />
          <MessageCards />
          <BirthdayLetter />
          <FinalPage />
        </section>
      </main>
      <MusicPlayer />
    </>
  );
}

export default App;
