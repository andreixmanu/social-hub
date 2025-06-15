import React, { createContext, ReactNode, useContext, useState } from 'react';

// Person type definition
export type Person = {
  name: string;
  sex: "male" | "female";
};

// Context type definition
type PeopleContextType = {
  people: Person[];
  setPeople: React.Dispatch<React.SetStateAction<Person[]>>;
  addPerson: (person: Person) => void;
  removePerson: (personName: string) => void;
  clearAllPeople: () => void;
  currentPlayer: Person | null;
  setCurrentPlayer: React.Dispatch<React.SetStateAction<Person | null>>;
};

// Create the context
const PeopleContext = createContext<PeopleContextType | undefined>(undefined);

// Provider component
export const PeopleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [people, setPeople] = useState<Person[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<Person | null>(null);

  const addPerson = (person: Person) => {
    setPeople(prevPeople => [...prevPeople, person]);
  };

  const removePerson = (personName: string) => {
    setPeople(prevPeople => prevPeople.filter(person => person.name !== personName));
    // If the removed person was the current player, reset current player
    if (currentPlayer?.name === personName) {
      setCurrentPlayer(null);
    }
  };

  const clearAllPeople = () => {
    setPeople([]);
    setCurrentPlayer(null);
  };

  const value = {
    people,
    setPeople,
    addPerson,
    removePerson,
    clearAllPeople,
    currentPlayer,
    setCurrentPlayer,
  };

  return (
    <PeopleContext.Provider value={value}>
      {children}
    </PeopleContext.Provider>
  );
};

// Custom hook to use the context
export const usePeople = () => {
  const context = useContext(PeopleContext);
  if (context === undefined) {
    throw new Error('usePeople must be used within a PeopleProvider');
  }
  return context;
}; 