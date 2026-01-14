import {useState} from 'react';

const NoteForm = ({onAddNote}) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if(title.trim() && content.trim()){
            onAddNote(title, content);
            setTitle('');
            setContent('');
        }
    };

    return(
        <form onSubmit = {handleSubmit} className = 'note-form'>
            <input
            type = "text"
            value = {title}
            onChange = {(e) => setTitle(e.target.value)}
            placeholder = "Note Title"
            />
            <textarea
            value = {content}
            onChange = {(e) => setContent(e.target.value)}
            placeholder = "Write your note here..."
            rows = "4"
            />
            <button type = "submit">Add Note</button>
        </form>
    );
};

export default NoteForm;