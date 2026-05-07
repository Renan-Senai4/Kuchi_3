import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { gamesData } from "./data/games.js";
import { GameCard } from "./components/GameCard";
import { GameModal } from "./components/GameModal.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("dash");
  const [favorites, setFavorites] = useState([]); //crue o state para armazenar os jogos favoritos

// 2. estado para o modal (null significa modal fechado)
const [selectedGame, setSelectedGame] = useState(null);

  const filteredGames = gamesData
    .filter((game) => activeTab === "dash" || favorites.includes(game.id)) //inclui o id no Favorites
    .filter((game) => game.title.toLowerCase().includes(search.toLowerCase()));

  const toggleFavorite = (id) => {

    setFavorites((prev) => prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    AOS.init({ duration: 800 
      
    });
  }, []);


  return (
    <div className="supernova-app">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="supernova-main">
        <Header search={search} setSearch={setSearch} />

        <div className="supernova-content">
          <h2 className="section-title">
            {activeTab === "dash" && "Dashboard"}
            {activeTab === "favorites" && "Favoritos"}
            {activeTab === "profile" && "Perfil"}
          </h2>

          <p>
            {search
              ? `Resultados para: ${search}`
              : "Jogos Recentes"}
          </p>

          <div className="supernova-grid">
            {filteredGames.length > 0 ? (
              filteredGames.map((game, index) => (
                <GameCard
                  key={game.id}
                  title={game.title}
                  category={game.category}
                  banner={game.banner}
                  index={index}
                  isFavorite={favorites.includes(game.id)} //verifica se o jogo é favorito
                  onFavorite={() => toggleFavorite(game.id)}


                  onPlay={() => setSelectedGame(game)}
                />
              ))
            ) : (
              <p
              style={{
                color: "#94a3b8",
                gridColumn: "1/-1",
                textAlign: "center",
                marginTop: "40px",
              }}
              >
                {activeTab === "favorites"
                ? "você ainda não favoritou nenhum jogo."
                : "Nenhum jogo encontrado."}
                </p>
            )}
          </div>
        </div>
      </main>

      <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </div>
  );
}

export default App;