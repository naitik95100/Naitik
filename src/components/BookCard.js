import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Download, Heart, HeartOff } from 'lucide-react';

const BookCard = ({ book, isSaved, onToggleSave, onDownload }) => {
  const navigate = useNavigate();

  const handleReadClick = () => {
    navigate(`/book/${book.id}`);
  };

  const handleSaveClick = (e) => {
    e.stopPropagation();
    onToggleSave(book);
  };

  const handleDownloadClick = (e) => {
    e.stopPropagation();
    onDownload(book);
  };

  return (
    <div className="book-card" onClick={handleReadClick}>
      <div className="book-cover">
        {book.title}
      </div>
      
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-description">{book.description}</p>
        
        <div className="book-actions">
          <button className="btn btn-primary" onClick={handleReadClick}>
            <BookOpen size={16} />
            Read
          </button>
          
          <button 
            className={`btn ${isSaved ? 'btn-saved' : 'btn-secondary'}`}
            onClick={handleSaveClick}
          >
            {isSaved ? <Heart size={16} /> : <HeartOff size={16} />}
            {isSaved ? 'Saved' : 'Save'}
          </button>
          
          <button className="btn btn-secondary" onClick={handleDownloadClick}>
            <Download size={16} />
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;