export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

export const saveUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("currentUser")) || null;
};

export const saveCurrentUser = (user) => {
  localStorage.setItem("currentUser", JSON.stringify(user));
};

export const removeCurrentUser = () => {
  localStorage.removeItem("currentUser");
};

export const getNotes = (email) => {
  const notes = JSON.parse(
    localStorage.getItem(`notes_${email}`) || "[]"
  );

  return notes;
};

export const saveNotes = (email, notes) => {
  localStorage.setItem(
    `notes_${email}`,
    JSON.stringify(notes)
  );
};