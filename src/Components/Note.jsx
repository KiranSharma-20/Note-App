function Note({ id, color, handleOnDelete, children }) {
  return (
    <>
      <div className="note" style={{ backgroundColor: color }}>
        <span className="delete-note" onClick={() => handleOnDelete(id)}>
          x
        </span>
        {children}
      </div>
    </>
  );
}
export default Note;
