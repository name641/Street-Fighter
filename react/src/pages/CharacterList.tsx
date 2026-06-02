
import { useEffect, useState } from "react";
import { api } from "../service/api"

type Character = {
  id: number;
  name: string;
};

function CharacterList() {
  const [characters, setCharacters] =
    useState<Character[]>([]);
  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response =
          await api.get("/characters");
        setCharacters(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCharacters();
  }, []);


  return (
    <div>
      <h1>キャラクター一覧</h1>

      {characters.map((character) => (
        <div key={character.id}>
          {character.name}
        </div>
      ))}
    </div>
  );
}

export default CharacterList;