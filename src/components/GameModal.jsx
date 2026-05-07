import "./GameModal.css";
import { X, Trophy, Users, Clock } from "lucide-react";

export function GameModal({ game, onClose }) {
    if (!game) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>
                    <X />
                </button>

                <img src={game.banner} alt={game.title} className="modal-banner" />

                <div className="modal-body">
                    <span className="modal-category">{game.category}</span>
                    <h2>{game.title}</h2>
                    <p className="description">
                        prepare-se para uma incrivel aventura em {game.title}.
                    </p>

                    <div className="game-stats">
                        <div className="stat">
                        <span>Preço: $4.00 por kilo</span>
                        </div>
                        <div className="stat">
                            <Clock size={18} /> <span>Horario: 12:00 até 14:00</span>
                        </div>
                        {/* <div className="stat">
                            <Clock size={18} /> <span></span>
                        </div> */}
                    </div>

                    <button className="start-game-btn"> AGENDAR</button>
                </div>
            </div>
        </div>
    )
}