// src/MyContext.jsx
import { createContext } from 'react';


export const MyContext = createContext({
  user: null,
  setUser: () => {} 
});