import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useReducer,
  } from 'react';
  
  const STORAGE_KEY = 'openshelf-reading-list';
  
  const ReadingListContext = createContext(null);
  
  function readInitialList() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      );
  
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }
  
  export function readingListReducer(state, action) {
    switch (action.type) {
      case 'ADD_BOOK': {
        const book = action.payload;
  
        if (!book?.id || state.some(
          (item) => item.id === book.id
        )) {
          return state;
        }
  
        return [...state, book];
      }
  
      case 'REMOVE_BOOK':
        return state.filter(
          (book) => book.id !== action.payload
        );
  
      case 'CLEAR_LIST':
        return [];
  
      default:
        return state;
    }
  }
  
  export function ReadingListProvider({ children }) {
    const [books, dispatch] = useReducer(
      readingListReducer,
      undefined,
      readInitialList
    );
  
    useEffect(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(books)
        );
      } catch (error) {
        console.error(
          'Could not persist reading list:',
          error
        );
      }
    }, [books]);
  
    const value = useMemo(() => ({
      books,
      count: books.length,
  
      addBook: (book) =>
        dispatch({
          type: 'ADD_BOOK',
          payload: book,
        }),
  
      removeBook: (bookId) =>
        dispatch({
          type: 'REMOVE_BOOK',
          payload: bookId,
        }),
  
      clearList: () =>
        dispatch({ type: 'CLEAR_LIST' }),
  
      dispatch,
    }), [books]);
  
    return (
      <ReadingListContext.Provider value={value}>
        {children}
      </ReadingListContext.Provider>
    );
  }
  
  export function useReadingList() {
    const context = useContext(ReadingListContext);
  
    if (!context) {
      throw new Error(
        'useReadingList must be used within ReadingListProvider'
      );
    }
  
    return context;
  }