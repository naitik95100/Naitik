import React from 'react';
import BookCard from '../components/BookCard';
import { categories, getBooksByCategory } from '../data/booksData';

const HomePage = ({ books, savedBooks, onToggleSave, onDownload }) => {
  const isBookSaved = (book) => {
    return savedBooks.some(savedBook => savedBook.id === book.id);
  };

  return (
    <div className="home-page">
      <section className="hero-section">
        <h1>Welcome to E-Book Reader</h1>
        <p>
          Discover thousands of books across all genres. Read online, save your favorites, 
          and download PDFs for offline reading.
        </p>
      </section>

      <section className="categories-section">
        {categories.map(category => {
          const categoryBooks = getBooksByCategory(category);
          
          return (
            <div key={category} className="category-section">
              <h2 className="category-title">{category}</h2>
              <div className="books-grid">
                {categoryBooks.map(book => (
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
        })}
      </section>
    </div>
  );
};

export default HomePage;