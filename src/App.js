import {useState, useEffect}  from 'react';
import NoteForm from './NoteForm';
import NotesList from './NotesList';
import './index.css';

const App = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    if(savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  useEffect(() =>{
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (title, content) => {
    const newNote = {id: Date.now(), title, content};
    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  }

  const editNote = (id, updatedTitle, updatedContent) => {
    setNotes(
      notes.map(note => note.id === id ? {...note, title: updatedTitle, content: updatedContent} : note)
    );
  };

  return(
    <div className = "app-container">
      <h1 className = "app-title"> My Notes</h1>
      <NoteForm onAddNote={addNote}/>
      <NotesList notes={notes} onDeleteNote={deleteNote} onEditNote={editNote}/>
    </div>
  );

};

export default App;
