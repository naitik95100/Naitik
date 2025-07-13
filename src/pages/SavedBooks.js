import React from 'react';
import { useNavigate } from 'react-router-dom';
import BookCard from '../components/BookCard';
import { BookOpen, Heart } from 'lucide-react';

const SavedBooks = ({ savedBooks, onToggleSave, onDownload }) => {
  const navigate = useNavigate();

  const isBookSaved = (book) => {
    return savedBooks.some(savedBook => savedBook.id === book.id);
  };

  if (savedBooks.length === 0) {
    return (
      <div className="saved-books-page">
        <div className="page-header">
          <h1 className="page-title">
            <Heart size={28} />
            Saved Books
          </h1>
        </div>
        
        <div className="empty-state">
          <BookOpen size={64} className="empty-icon" />
          <h2>No saved books yet</h2>
          <p>
            Books you save will appear here. Start exploring and save your favorite books 
            to read later!
          </p>
          <button 
            onClick={() => navigate('/')} 
            className="btn btn-primary"
          >
            Explore Books
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="saved-books-page">
      <div className="page-header">
        <h1 className="page-title">
          <Heart size={28} />
          Saved Books
        </h1>
        <p className="page-subtitle">
          You have {savedBooks.length} saved book{savedBooks.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="saved-books-grid">
        {savedBooks.map(book => (
          <BookCard
            key={book.id}
            book={book}
            isSaved={isBookSaved(book)}
            onToggleSave={onToggleSave}
            onDownload={onDownload}
          />
        ))}
      </div>
    </div>
  );
};

export default SavedBooks;