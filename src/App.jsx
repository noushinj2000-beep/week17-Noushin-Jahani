import "./App.css";
import useContacts from "./hooks/useContacts";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
function App() {
  const { contacts } = useContacts();

  return (
  <div>
    <h1>لیست مخاطبین</h1>

    <ContactForm />

    
    <ContactList />
  </div>
);
}

export default App;
