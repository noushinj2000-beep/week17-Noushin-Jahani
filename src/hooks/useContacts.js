import { useContext } from "react";
import { ContactContext } from "../context/contactContextValue";

function useContacts() {
  return useContext(ContactContext);
}

export default useContacts;