import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../service/api";
import "../styles/board.css";

type Character = {
  id: number;
  name: string;
};

function CharacterDetail() {
  const { id } = useParams();

  const [character, setCharacter] =
    useState<Character | null>(null);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const response =
          await api.get(`/characters/${id}`);

        setCharacter(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCharacter();
  }, [id]);

  if (!character) {
    return <div>読み込み中...</div>;
  }

  return (
    <div className="board-background">
    <div>
      <h1>【{character.name}】</h1>
    </div>
    </div>
  );
}

export default CharacterDetail;