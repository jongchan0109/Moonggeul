import { useState, useEffect } from 'react';

import {SEARCH_CONSTANTS } from '../constants/search';
const STORAGE_KEY = SEARCH_CONSTANTS.LOCAL_STORAGE_KEY;
const MAX_SEARCHES = SEARCH_CONSTANTS.MAX_RECENT_SEARCHES;

export const useRecentSearches = (maxRecentSearches: number) => {
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recentSearches));
  }, [recentSearches]);

  const addSearch = (search: string) => {
    setRecentSearches(prev =>
      [search, ...prev.filter(term => term !== search)].slice(0, MAX_SEARCHES)
    );
  };

  return {
    recentSearches,
    addSearch
  };
};