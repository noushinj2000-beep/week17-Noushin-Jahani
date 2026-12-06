import useContacts from "../hooks/useContacts";
import { useState } from "react";
function ContactItem({ contact,
    selectedIds,
    setSelectedIds, }) {
    const { dispatch, setEditingContact } = useContacts();
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    function handleDelete() {
        setShowDeleteModal(true);
    }

    return (
  <div className="contact-item-wrapper">

    <div className="contact-row">
      <input
        type="checkbox"
        checked={selectedIds.includes(contact.id)}
        onChange={() => {
          if (selectedIds.includes(contact.id)) {
            setSelectedIds(
              selectedIds.filter(id => id !== contact.id)
            );
          } else {
            setSelectedIds([...selectedIds, contact.id]);
          }
        }}
      />

      <div className="contact-info">
        <p>{contact.name}</p>
        <p>{contact.lastName}</p>
        <p>{contact.email}</p>
      </div>

      <div className="contact-actions">
        <button onClick={handleDelete}>حذف</button>
        <button onClick={() => setEditingContact(contact)}>
          اصلاح
        </button>
      </div>
    </div>

    {showDeleteModal && (
      <div className="modal-overlay">   
      <div className="modal">
        <p>آیا برای حذف مخاطب اطمینان دارید؟</p>

        <button
          onClick={() => {
            dispatch({
              type: "DELETE_CONTACT",
              payload: contact.id,
            });

            setSelectedIds(prev =>
              prev.filter(id => id !== contact.id)
            );

            setShowDeleteModal(false);
          }}
        >
          بله
        </button>

        <button onClick={() => setShowDeleteModal(false)}>
          لغو
        </button>
      </div>
       </div>
    )}

  </div>
);
}

export default ContactItem;