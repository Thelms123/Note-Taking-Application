import NotesItem from './NotesItem';

const NotesList = ({notes, onDeleteNote, onEditNote}) => {
    if(notes.length === 0){
        return <p className = "no-notes">No notes yet. Add one above!</p>;
    }
    return (
    <div className = "notes-list">
        {notes.map(note => (
            <NotesItem
            key = {note.id}
            note = {note}
            onDeleteNote = {onDeleteNote}
            onEditNote = {onEditNote}
            />
        ))}
    </div>
    );
};

export default NotesList;
