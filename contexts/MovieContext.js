import React, { createContext, useContext, useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import dayjs from 'dayjs';

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const today = dayjs().format('YYYY-MM-DD');
    const docRef = doc(db, 'movies', today);
    const unsub = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setMovie(snapshot.data());
        } else {
          setMovie(null);
        }
        setLoading(false);
      },
      (error) => {
        console.error('Failed to fetch movie:', error);
        setLoading(false);
      }
    );

    return () => unsub();
  }, []);

  return (
    <MovieContext.Provider value={{ movie, loading }}>
      {children}
    </MovieContext.Provider>
  );
};

export const useMovie = () => useContext(MovieContext);
