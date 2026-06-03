import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState } from "react";
import { api } from "../service/api";
import "../styles/board.css";
import { useNavigate } from "react-router-dom";

type Character = {
    id: number;
    name: string;
};

function CharacterList() {
    const [characters, setCharacters] = useState<Character[]>([]);
    const navigate = useNavigate();

    const colors = [
        "#fff59d", // 黄
        "#ffcdd2", // 赤
        "#bbdefb", // 青
        "#d1c4e9", // 紫
        "#c8e6c9", // 緑
        "#ffccbc", // オレンジ
    ];

    useEffect(() => {
        const fetchCharacters = async () => {
            try {
                const response = await api.get("/characters");
                setCharacters(response.data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchCharacters();
    }, []);

    return (
        <div className="board-background">
            <h1 className="text-center mb-5">
                ST6 Matchup Board
            </h1>

            <div className="d-flex flex-wrap gap-5 justify-content-center">
                {characters.map((character) => (
                    <div
                        key={character.id}
                        className="shadow position-relative"
                        onClick={() =>
                            navigate(`/characters/${character.id}`)
                        }
                        style={{
                            width: "300px",
                            minHeight: "350px",
                            backgroundColor:
                                colors[
                                character.id % colors.length
                                ],
                            padding: "20px",
                            borderRadius: "8px",
                            cursor: "pointer",
                            transform:
                                character.id % 2 === 0
                                    ? "rotate(-3deg)"
                                    : "rotate(2deg)",
                            transition: "0.2s",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform +=
                                " scale(1.05)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform =
                                character.id % 2 === 0
                                    ? "rotate(-3deg)"
                                    : "rotate(2deg)";
                        }}
                    >
                        {/* 画鋲 */}
                        <div
                            style={{
                                width: "16px",
                                height: "16px",
                                borderRadius: "50%",
                                backgroundColor: "#f5e506",
                                margin: "0 auto 16px",
                                boxShadow:
                                    "0 3px 6px rgba(0,0,0,0.4)",
                                border: "2px solid #e8e802",
                            }}
                        />
                        {/* <img
                            src={character.image_url}
                            alt={character.name}
                            style={{
                                width: "100%",
                                height: "220px",
                                objectFit: "cover",
                                borderRadius: "4px",
                            }}
                        /> */}
                        <h4 className="text-center">
                            {character.name}
                        </h4>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CharacterList;