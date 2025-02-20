import React, { useState, useCallback,useRef  } from 'react';
import PreviewArea from '../components/PreviewArea';
import BackgroundCarousel from '../components/BackgroundCarousel';
import TextEditor from '../components/TextEditor';
import { backgrounds } from '../constants/backgrounds';
import "../styles/ShortEssay.css"
import PlaceholderText from '../components/PlaceholderEditText';
const ShortEssayWritingPage = () => {
  const [text, setText] = useState('');
  const [previewText, setPreviewText] = useState('');
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedBackground, setGeneratedBackground] = useState(null);
  const previewRef = useRef(null);

  const handleTextChange = useCallback((newText) => {
    setText(newText);
  }, []);

  const handleGenerateBackground = async (inputText) => {
    setIsLoading(true);
    try {
      const accessToken = localStorage.getItem('access_token');
      const response = await fetch('https://i12b206.p.ssafy.io/api/v1/short-essays/create-cover', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          prompt: inputText
        })
      });

      const data = await response.json();
      console.log(data)
      console.log(data.data.uploadUrl)
      if (data.success) {
        setGeneratedBackground(data.data.uploadUrl);
        setCurrentBgIndex(-1); // 캐러셀 선택 해제
      }
    } catch (error) {
      console.error('Background generation failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const currentBackground = generatedBackground
  ? `linear-gradient(rgba(255, 255, 255,0.3), rgba(255, 255, 255, 0.3)), url(${generatedBackground})`
  : backgrounds[currentBgIndex];
  
  // 캐러셀에서 배경 선택 시
  const handleBgIndexChange = (newIndex) => {
    setCurrentBgIndex(newIndex);
    setGeneratedBackground(null); // AI 생성 배경 초기화
  };
  const MAX_CHARS = 50;

  return (
    <div className="container" style={{background:"#FAF6ED"}}>
      <div className="left-panel">
      <div ref={previewRef} style={{width:"100%"}}>
        <PreviewArea 
          text={previewText} 
          background={currentBackground}
        />
      </div>
      <PlaceholderText
        onTextChange={handleTextChange}
        maxLength={30}
        isLoading={isLoading}
        onGenerate={handleGenerateBackground}
      />
      <BackgroundCarousel 
        currentBgIndex={currentBgIndex} 
        setCurrentBgIndex={handleBgIndexChange}
      />
      </div>
      <div className="right-panel">
        <TextEditor text={previewText} setText={setPreviewText} MAX_CHARS={MAX_CHARS} previewRef={previewRef}/>
      </div>
    </div>
  );
};

export default ShortEssayWritingPage;
