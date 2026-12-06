function contactReducer(state, action) {
  switch (action.type) {
    case "ADD_CONTACT":
      return [...state, action.payload];
case "DELETE_CONTACT":
  return state.filter(
    contact => contact.id !== action.payload
  );
  case "EDIT_CONTACT":
  return state.map(contact =>
    contact.id === action.payload.id
      ? action.payload
      : contact
  );
  case "DELETE_SELECTED":
  return state.filter(
    contact => !action.payload.includes(contact.id)
  );
    default:
      return state;
  }
}

export default contactReducer;