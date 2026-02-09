function RightPanel({ displayValue }) {
  return (
    <div style={{ border: '1px solid green', padding: '10px' }}>
      <h3>Sağ Panel</h3>
      <p>Sayı: {displayValue}</p>
    </div>
  );
}

export default RightPanel;