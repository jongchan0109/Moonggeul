
import '../styles/ShortEssay.css';

const PreviewArea = ({ text, background }) => {
  return (
      <div className="preview-area" style={{ background }}>
        <p className="preview-text">{text}</p>
      </div>
  );
};

export default PreviewArea;
