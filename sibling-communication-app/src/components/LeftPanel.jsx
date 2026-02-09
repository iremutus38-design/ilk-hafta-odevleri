function LeftPanel({ onButtonClick }) {
  return (
    <div style={{ border: '1px solid blue', padding: '10px' }}>
      <h3>Sol Panel</h3>
      <button onClick={onButtonClick}>Arttır (+)</button>
    </div>
  );
}

export default LeftPanel;