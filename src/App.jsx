import Editor from "./Components/Editor";
import Heading from "./Components/Heading";
import "./App.css";
import { useState } from "react";
import NoteDisplay from "./Components/NoteDisplay";

function App() {
  const [note, setNote] = useState([]);

  const addNote = (newNote) => {
    note.unshift(newNote);
    setNote([...note]);
  };

  const removeNote = (id) => {
    let newNotes = note.filter((note) => note.id !== id);
    setNote(newNotes);
  };

  return (
    <>
      <Heading></Heading>
      <Editor addNote={addNote}></Editor>
      <NoteDisplay notes={note} handleOnDelete={removeNote}></NoteDisplay>
    </>
  );
}

export default App;
