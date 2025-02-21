import React, { useState, useRef, useEffect } from 'react';
import { Search, Clock } from 'lucide-react';
import { searchStyles } from '../styles/search';
import { useRecentSearches } from '../hooks/useRecentSearches';
import { SEARCH_CONSTANTS } from '../constants/search';

interface ExpandableSearchProps {
  expandedWidth?: string;
  collapsedWidth?: string;
  placeholder_collapsed?: string;
  placeholder_expanded?: string;
  maxRecentSearches?: number;
  enableRecentSearches?: boolean;
  focusDelay?: number;
  autoCollapseOnEmpty?: boolean;
  onSearch?: (searchTerm: string) => void;
  onExpand?: () => void;
  onCollapse?: () => void;
}

export const ExpandableSearch: React.FC<ExpandableSearchProps> = ({
    expandedWidth = '300px',         // 검색창이 확장될 때의 너비
    collapsedWidth = '200px',        // 검색창이 축소될 때의 너비
    placeholder_expanded = 'Search', // 검색 입력 필드 확장 되었을 때 플레이스홀더 텍스트
    placeholder_collapsed = 'Search',// 검색 입력 필드 축소 되었을 때 플레이스홀더 텍스트
    maxRecentSearches = 5,           // 저장할 최대 최근 검색어 개수
    enableRecentSearches = true,     // 최근 검색 기능 활성화 여부
    focusDelay = SEARCH_CONSTANTS.FOCUS_DELAY, // 검색창 포커스 지연 시간 (밀리초 단위)
    autoCollapseOnEmpty = true,      // 입력이 비어 있을 때 자동 축소 여부
    onSearch,                        // 검색 실행 시 호출되는 콜백 함수
    onExpand,                        // 검색창이 확장될 때 호출되는 콜백 함수
    onCollapse                       // 검색창이 축소될 때 호출되는 콜백 함수
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [showRecent, setShowRecent] = useState(false);
  const { recentSearches, addSearch } = useRecentSearches(maxRecentSearches);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isExpanded) {
      const timeoutId = setTimeout(() => {
        inputRef.current?.focus();
      }, focusDelay);
      return () => clearTimeout(timeoutId);
    }
  }, [isExpanded, focusDelay]);

  const handleContainerClick = () => {
    if (!isExpanded) {
      setIsExpanded(true);
      onExpand?.();
    }
  };

  const handleFocus = () => {
    setIsExpanded(true);
    onExpand?.();
    if (enableRecentSearches) {
      setShowRecent(true);
    }
  };

  const handleBlur = (e?: React.FocusEvent<HTMLElement>) => {
    setTimeout(() => {
      if (!containerRef.current?.contains(document.activeElement)) {
        setIsExpanded(false);
        setShowRecent(false);
        onCollapse?.();
      }
    }, 0);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        handleBlur();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);



  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();

      if (searchValue.trim()) {
        if (enableRecentSearches) {
          addSearch(searchValue);
        }
        onSearch?.(searchValue);
        setSearchValue('');
        setIsExpanded(false);
        setShowRecent(false);
        onCollapse?.();
      }
    }
  };

  const selectRecentSearch = (term: string) => {
    setSearchValue(term);
    setShowRecent(false);
    inputRef.current?.focus();
  };

  const customStyles = {
    searchBox: {
      ...searchStyles.searchBox(isExpanded),
      width: isExpanded ? expandedWidth : collapsedWidth,
      transition: 'width 0.3s ease'
    }
  };

  return (
    <div style={searchStyles.container} ref={containerRef}>
      <div style={searchStyles.searchContainer}>
        <div
          onClick={handleContainerClick}
          style={customStyles.searchBox}
        >
          <Search style={searchStyles.searchIcon} size={20} />
          <div style={{ flex: 1 }}>
            {!isExpanded ? (
              <span style={searchStyles.searchText}>{placeholder_collapsed}</span>
            ) : (
              <input
                ref={inputRef}
                type="text"
                placeholder={placeholder_expanded}
                value={searchValue}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onFocus={handleFocus}

                onBlur={handleBlur}
                style={searchStyles.input}
              />
            )}
          </div>
        </div>
      </div>
      {enableRecentSearches && showRecent && recentSearches.length > 0 && (
        <div style={searchStyles.recentSearches}>
          <div style={searchStyles.recentHeader}>Recent Searches</div>
          {recentSearches.slice(0, maxRecentSearches).map((term, index) => (
            <button
              key={index}
              style={searchStyles.recentButton}
              onMouseDown={() => selectRecentSearch(term)}
            >
              <Clock style={searchStyles.clockIcon} />
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExpandableSearch;