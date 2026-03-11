// src/context/AuthContext.js
// Manages login state. isNew flag controls whether account starts empty or with demo data.
export const createUser = ({ name, email, isNew }) => ({ name, email, isNew });
