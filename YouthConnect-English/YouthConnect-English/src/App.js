import React, { useState, useEffect } from "react";
import BottomNav from "./components/BottomNav";
import Feed from "./components/Feed";
import Podcasts from "./components/Podcasts";
import Communities from "./components/Communities";
import Search from "./components/Search";
import Causes from "./components/Causes";
import Profile from "./components/Profile";

const APP_NAME = "YouthConnect";

const SCREENS = {
  inicio: Feed,
  podcasts: Podcasts,
  comunidades: Communities,
  buscar: Search,
  causas: Causes,
  perfil: Profile,
};

export default function App() {
  const [tab, setTab] = useState("inicio");
  const Pantalla = SCREENS[tab];

  useEffect(() => {
    document.title = APP_NAME;
  }, []);

  return (
    <div className="min-h-screen bg-gray-200 sm:flex sm:items-center sm:justify-center">
      <div className="phone-frame">
        <Pantalla />
        <BottomNav active={tab} onChange={setTab} />
      </div>
    </div>
  );
}
