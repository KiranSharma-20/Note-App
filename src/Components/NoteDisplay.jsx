import Note from "./Note";

function NoteDisplay({ notes, handleOnDelete }) {
  return (
    <>
      <div className="notes-grid">
        {notes.map((note) => (
          <Note
            key={note.id}
            id={note.id}
            handleOnDelete={handleOnDelete}
            color={note.color}
          >
            {" "}
            {note.text}{" "}
          </Note>
        ))}
      </div>
    </>
  );
}
export default NoteDisplay;
