import { useState, useEffect } from "react";
import useContacts from "../hooks/useContacts";

function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        lastName: "",
        email: "",
    });
    const [editingId, setEditingId] = useState(null);
    const { contacts, dispatch, editingContact, setEditingContact } = useContacts();
    useEffect(() => {
        if (editingContact) {
            setFormData({
                name: editingContact.name,
                lastName: editingContact.lastName,
                email: editingContact.email,
            });

            setEditingId(editingContact.id);
            setEditingContact(null);
        }
    }, [editingContact, setEditingContact]);
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    }
    function isDuplicateEmail() {
    return contacts.some(contact =>
        contact.email.toLowerCase() === formData.email.trim().toLowerCase() &&
        contact.id !== editingId
    );
}

    function handleSubmit(event) {
    event.preventDefault();

    if (isDuplicateEmail()) {
        alert("این ایمیل قبلاً ثبت شده است.");
        return;
    }

    setShowSubmitModal(true);
}

    function confirmSubmit() {
       
            const cleanFormData = {
    ...formData,
    email: formData.email.trim().toLowerCase(),
};
 if (editingId !== null) {
            dispatch({
                type: "EDIT_CONTACT",
                payload: {
                    ...cleanFormData,
                    id: editingId,
                },
            });
        } else {
            dispatch({
                type: "ADD_CONTACT",
                payload: {
                    ...cleanFormData,
                    id: Date.now(),
                },
            });
        }

        setFormData({
            name: "",
            lastName: "",
            email: "",
        });

        setEditingId(null);
        setShowSubmitModal(false);
    }
    return (
        <div className="contact-form-card">
            <form onSubmit={handleSubmit}>
                <h2>{editingId !== null ? "Edit Contact" : "Add Contact"}</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="نام"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="lastName"
                    placeholder="نام خانوادگی"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editingId !== null ? "به روز رسانی مخاطب" : "اضافه کردن مخاطب"}
                </button>
            </form>
            {showSubmitModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <p>
                            {editingId !== null
                                ? "برای به روز رسانی مخاطب اطمینان دارید"
                                : "برای اضافه کردن مخاطب اطمینان دارید"}
                        </p>

                        <button onClick={confirmSubmit}>
                            تایید
                        </button>

                        <button onClick={() => setShowSubmitModal(false)}>
                            لغو
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ContactForm;