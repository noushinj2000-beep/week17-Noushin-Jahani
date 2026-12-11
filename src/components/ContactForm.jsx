import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import contactSchema from "../validation/contactSchema";
import useContacts from "../hooks/useContacts";
import FormInput from "./FormInput";
function ContactForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: yupResolver(contactSchema),
    });

   
    const { contacts, dispatch, editingContact, setEditingContact } = useContacts();
    const editingId = editingContact?.id ?? null;
    const [pendingData, setPendingData] = useState(null);
    useEffect(() => {
        if (editingContact) {
            reset({
                name: editingContact.name,
                lastName: editingContact.lastName,
                email: editingContact.email,
            });

          
            
        }
    }, [editingContact,  reset]);
    const [showSubmitModal, setShowSubmitModal] = useState(false);

    function isDuplicateEmail(email) {
        return contacts.some(contact =>
            contact.email.toLowerCase() === email.trim().toLowerCase() &&
            contact.id !== editingId
        );
    }

    function handleFormSubmit(data) {
        if (isDuplicateEmail(data.email)) {
            alert("این ایمیل قبلاً ثبت شده است.");
            return;
        }

        setPendingData(data);
        setShowSubmitModal(true);
    }

    function confirmSubmit() {
        const cleanFormData = {
            ...pendingData,
            email: pendingData.email.trim().toLowerCase(),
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
setEditingContact(null);
        reset({
            name: "",
            lastName: "",
            email: "",
        });

        setPendingData(null);
       
        setShowSubmitModal(false);
    }
    return (
        <div className="contact-form-card">
            <form onSubmit={handleSubmit(handleFormSubmit)}>
                <h2>{editingId !== null ? "Edit Contact" : "Add Contact"}</h2>

                <FormInput
                    type="text"
                    placeholder="نام"
                    register={register("name")}
                    error={errors.name?.message}
                />
                <FormInput
                    type="text"
                    placeholder="نام خانوادگی"
                    register={register("lastName")}
                    error={errors.lastName?.message}
                />
                <FormInput
                    type="email"
                    placeholder="Email"
                    register={register("email")}
                    error={errors.email?.message}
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