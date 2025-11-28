import { useState } from "react";
import ColorPicker from "./ColorPicker";

const COLORS = ["#F06292", "#BA68C8", "#FFD54F", "#4FC3F7", "#AED581"];

function Editor({ addNote }) {
  const [text, setText] = useState(" ");
  const [color, setColor] = useState(COLORS[0]);

  const handleonAdd = () => {
    if (text === " ") {
      return;
    }

    const newNote = {
      text,
      color,
      id: Date.now(),
    };
    addNote(newNote);
    setText(" ");
  };

  return (
    <>
      <div className="container">
        <textarea
          className="text-input"
          placeholder="Enter your note...."
          name="text"
          rows="5"
          onChange={(e) => {
            setText(e.target.value);
          }}
        />

        <div className="footer">
          <div
            className="color-picker"
            value={color}
            onChange={(e) => {
              setColor(e.target.value);
            }}
          >
            {COLORS.map((color, index) => (
              <ColorPicker key={index} color={color} id={index} />
            ))}
          </div>
          <button className="add-btn" onClick={handleonAdd}>
            Add
          </button>
        </div>
      </div>
    </>
  );
}
export default Editor;
