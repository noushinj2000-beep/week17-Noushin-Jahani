import { useContext } from "react";
import { ContactContext } from "../context/ContactContext";

function useContacts() {
  return useContext(ContactContext);
}

export default useContacts;