
function WetherCard({ title, text }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      width: "200px",
      backgroundColor: "aqua",
      color: "blue"
    }}>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}



export default WetherCard;