import "./App.css";

import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
function App() {
 

  return (
  <div>
    <h1>لیست مخاطبین</h1>

    <ContactForm />

    
    <ContactList />
  </div>
);
}

export default App;
