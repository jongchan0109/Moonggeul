import "../styles/ShortEssay.css";

const PreviewArea = ({ text, background, textColor }) => {
  return (
    <div
      className="preview-area"
      style={{
        backgroundImage: background,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: textColor,
      }}
    >
      <p className="preview-text" style={{ color: textColor }}>
        {text}
      </p>
    </div>
  );
};

export default PreviewArea;
