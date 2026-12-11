# Contact Management App

A React-based contact management application with reusable form components and form validation.

## Features

- Add new contacts
- Edit contacts
- Delete contacts
- Search contacts
- Select and delete multiple contacts
- Prevent duplicate email addresses
- Form validation with custom error messages
- Confirmation modal
- Reusable form components
- Persian RTL interface

## Technologies

- React
- Vite
- Context API
- useReducer
- React Hook Form
- Yup
- @hookform/resolvers
- CSS

## Project Structure

```text
src/
├── components/
│   ├── ContactForm.jsx
│   ├── ContactList.jsx
│   ├── ContactItem.jsx
│   └── FormInput.jsx
├── validation/
│   └── contactSchema.js
└── App.jsx
```

## Installation

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

## Form Validation

React Hook Form manages form state and Yup validates user input.

The validation schema is located in `src/validation/contactSchema.js`.

Reusable input fields are implemented in `src/components/FormInput.jsx`.
