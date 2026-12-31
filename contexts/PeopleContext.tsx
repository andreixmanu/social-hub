import React, { createContext, ReactNode, useContext, useState } from 'react';

// Person type definition
export type Person = {
  name: string;
  sex: "male" | "female";
};

// Context type definition
type PeopleContextType = {
  people: Person[];
  addPerson: (person: Person) => void;
  removePerson: (personName: string) => void;
  clearAllPeople: () => void;
};

const PeopleContext = createContext<PeopleContextType | undefined>(undefined);

export const PeopleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [people, setPeople] = useState<Person[]>([]);

  const addPerson = (person: Person) => {
    setPeople(prevPeople => [...prevPeople, person]);
  };

  const removePerson = (personName: string) => {
    setPeople(prevPeople => prevPeople.filter(person => person.name !== personName));
  };

  const clearAllPeople = () => {
    setPeople([]);
  };

  const value = {
    people,
    addPerson,
    removePerson,
    clearAllPeople,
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