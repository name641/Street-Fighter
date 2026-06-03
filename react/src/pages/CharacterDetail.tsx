// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { api } from "../service/api";
// import "../styles/board.css";

// type Character = {
//   id: number;
//   name: string;
// };

// type Note = {
//   id: number;
//   title: string;
//   content: string;
//   gif_url: string | null;
// };

// function CharacterDetail() {
//   const { id } = useParams();
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [character, setCharacter] =
//     useState<Character | null>(null);
//   const [notes, setNotes] =
//     useState<Note[]>([]);

//   const fetchNotes = async () => {
//     try {
//       const response = await api.get(
//         "/notes",
//         {
//           params: {
//             character_id: id,
//           },
//         }
//       );

//       setNotes(response.data);
//     } catch (error) {
//       console.error(error);
//     }
//   };
//   fetchNotes();

//   const createNote = async () => {
//     await api.post("/notes", {
//       character_id: id,
//       title,
//       content,
//       gif_url: null,
//     });
//     fetchNotes();
//   };

//   useEffect(() => {
//     const fetchCharacter = async () => {
//       try {
//         const response =
//           await api.get(`/characters/${id}`);

//         setCharacter(response.data);
//       } catch (error) {
//         console.error(error);
//       }
//     };
//     fetchCharacter();
//   }, [id]);

//   if (!character) {
//     return <div>読み込み中...</div>;
//   }

//   return (
//     <div className="board-background">
//       <div>
//         <h1>【{character.name}】</h1>
//         <div className="mb-4">
//           <input
//             type="text"
//             placeholder="タイトル"
//             value={title}
//             onChange={(e) =>
//               setTitle(e.target.value)
//             }
//           />

//           <br />

//           <textarea
//             placeholder="内容"
//             value={content}
//             onChange={(e) =>
//               setContent(e.target.value)
//             }
//           />

//           <br />

//           <button onClick={createNote}>
//             ＋付箋を貼る
//           </button>
//         </div>

//         <div className="mt-4">
//           {notes.map((note) => (
//             <div
//               key={note.id}
//               className="bg-white shadow p-3 mb-3 rounded"
//             >
//               <h3>{note.title}</h3>

//               <p>{note.content}</p>

//               {note.gif_url && (
//                 <img
//                   src={note.gif_url}
//                   alt={note.title}
//                   style={{
//                     maxWidth: "300px",
//                   }}
//                 />
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CharacterDetail;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../service/api";
import "../styles/board.css";

type Character = {
  id: number;
  name: string;
};

type Note = {
  id: number;
  title: string;
  content: string;
  gif_url: string | null;
};

function CharacterDetail() {
  const { id } = useParams();

  const [character, setCharacter] =
    useState<Character | null>(null);

  const [notes, setNotes] =
    useState<Note[]>([]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [showModal, setShowModal] =
    useState(false);

  const colors = [
    "#fff59d",
    "#ffcdd2",
    "#bbdefb",
    "#d1c4e9",
    "#c8e6c9",
    "#ffccbc",
  ];

  const fetchNotes = async () => {
    try {
      const response = await api.get(
        "/notes",
        {
          params: {
            character_id: id,
          },
        }
      );

      setNotes(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const createNote = async () => {
    try {
      await api.post("/notes", {
        character_id: id,
        title,
        content,
        gif_url: null,
      });

      setTitle("");
      setContent("");

      setShowModal(false);

      fetchNotes();
    } catch (error) {
      console.error(error);
    }
  };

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
    fetchNotes();
  }, [id]);

  if (!character) {
    return <div>読み込み中...</div>;
  }

  return (
    <div className="board-background">
      <h1 className="text-center mb-5">
        【{character.name}】
      </h1>

      {/* 新規作成ボタン */}
      <div className="text-center mb-5">
        <button
          className="btn btn-dark"
          onClick={() =>
            setShowModal(true)
          }
        >
          ＋付箋を貼る
        </button>
      </div>

      {/* モーダル */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor:
              "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="shadow"
            style={{
              width: "500px",
              backgroundColor: "#fff59d",
              padding: "24px",
              borderRadius: "8px",
              transform: "rotate(-1deg)",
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
                border:
                  "2px solid #e8e802",
              }}
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="タイトル"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

            <textarea
              className="form-control mb-3"
              rows={5}
              placeholder="内容"
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
            />

            <div className="d-flex gap-2">
              <button
                className="btn btn-dark flex-fill"
                onClick={createNote}
              >
                保存
              </button>

              <button
                className="btn btn-secondary flex-fill"
                onClick={() =>
                  setShowModal(false)
                }
              >
                キャンセル
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ノート一覧 */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "40px",
          justifyContent: "center",
        }}
      >
        {notes.map((note) => (
          <div
            key={note.id}
            className="shadow"
            style={{
              width: "280px",
              minHeight: "220px",
              backgroundColor:
                colors[
                note.id %
                colors.length
                ],
              padding: "20px",
              borderRadius: "8px",
              transform:
                note.id % 2 === 0
                  ? "rotate(-2deg)"
                  : "rotate(2deg)",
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
                border:
                  "2px solid #e8e802",
              }}
            />

            <h4 className="text-center">
              {note.title}
            </h4>

            <p>{note.content}</p>

            {note.gif_url && (
              <img
                src={note.gif_url}
                alt={note.title}
                style={{
                  width: "100%",
                  borderRadius: "4px",
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CharacterDetail;