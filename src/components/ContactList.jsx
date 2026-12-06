import useContacts from "../hooks/useContacts";
import ContactItem from "./ContactItem";
import { useState } from "react";
function ContactList() {
  const { contacts, dispatch } = useContacts();
const [searchTerm, setSearchTerm] = useState("");
const [selectedIds, setSelectedIds] = useState([]);
const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .trim();

const normalizedSearch = normalize(searchTerm);

const filteredContacts = contacts.filter((contact) =>
  normalize(contact.name).includes(normalizedSearch) ||
  normalize(contact.lastName).includes(normalizedSearch) ||
  normalize(contact.email).includes(normalizedSearch)
);
const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false);
function handleBulkDelete() {
  dispatch({
    type: "DELETE_SELECTED",
    payload: selectedIds,
  });

  setSelectedIds([]);
  setShowBulkDeleteModal(false);
}

  return (
  <div className="contact-list-card">

    <h2>مخاطبین</h2>

    <p>تعداد مخاطبین: {contacts.length}</p>

    <input
      className="search-bar"
      type="text"
      placeholder="جستجوی مخاطب..."
      value={searchTerm}
      onChange={(event) => setSearchTerm(event.target.value)}
    />

    <button
      onClick={() => setShowBulkDeleteModal(true)}
      disabled={selectedIds.length === 0}
    >
      حذف مخاطبین انتخاب شده ({selectedIds.length})
    </button>

    {showBulkDeleteModal && (
       <div className="modal-overlay">
      <div className="modal">
        <p>
          آیا برای حذف {selectedIds.length} مورد اطمینان دارید؟
        </p>

        <button onClick={handleBulkDelete}>بله</button>

        <button onClick={() => setShowBulkDeleteModal(false)}>
          لغو
        </button>
      </div>
      </div>

    )}

    <div className="contact-list">
      {filteredContacts.length === 0 ? (
        <p>مخاطبی پیدا نشد</p>
      ) : (
        filteredContacts.map(contact => (
          <ContactItem
            key={contact.id}
            contact={contact}
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
          />
        ))
      )}
    </div>

  </div>
);
}

export default ContactList;