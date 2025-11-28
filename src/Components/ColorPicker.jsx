function ColorPicker({ color, id }) {
  return (
    <>
      <input type="radio" name="color-pic" value={color} id={id} />

      <label htmlFor={id} style={{ backgroundColor: color }}></label>
    </>
  );
}
export default ColorPicker;
