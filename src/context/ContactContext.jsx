import { createContext, useReducer, useState, useEffect } from "react";

import contactReducer from "../reducers/contactReducer";
export const ContactContext = createContext();

export function ContactProvider({ children }) {
 const [contacts, dispatch] = useReducer(
    contactReducer,
    JSON.parse(localStorage.getItem("contacts")) || []
);
useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}, [contacts]);
const [editingContact, setEditingContact] = useState(null);
  return (
    <ContactContext.Provider value={{
  contacts,
  dispatch,
  editingContact,
  setEditingContact,
}}>
      {children}
    </ContactContext.Provider>
  );
}