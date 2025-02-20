import "../styles/ShortEssay.css";

const PreviewArea = ({ text, background }) => {
  return (
    <div
      className="preview-area"
      style={{
        backgroundImage: background,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <p className="preview-text">{text}</p>
    </div>
  );
};

export default PreviewArea;
