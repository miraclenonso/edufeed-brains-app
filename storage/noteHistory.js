import { MMKV } from "react-native-mmkv";

// Create a storage instance
export const noteHistory = new MMKV();

export const addToNoteHistory = (noteItem) => {
  const existing = noteHistory.getString('note_history');
  let history = existing ? JSON.parse(existing) : [];

  // Find if the note already exists by title
  const existingIndex = history.findIndex(item => item.title === noteItem.title);

  if (existingIndex !== -1) {
    // Remove the old item
    history.splice(existingIndex, 1);
  }

  // Add the updated or new item to the beginning
  history.unshift(noteItem);

  // Save back to storage
  noteHistory.set('note_history', JSON.stringify(history));
};

export const getNoteHistory = () => {
  const data = noteHistory.getString('note_history');
  return data ? JSON.parse(data) : [];
};

export const clearNoteHistory = () => {
  noteHistory.delete('note_history');
};
