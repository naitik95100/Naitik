import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import BookReader from './pages/BookReader';
import SavedBooks from './pages/SavedBooks';
import { booksData } from './data/booksData';
import './App.css';

function App() {
  const [books, setBooks] = useState(booksData);
  const [savedBooks, setSavedBooks] = useState([]);

  useEffect(() => {
    // Load saved books from localStorage
    const saved = localStorage.getItem('savedBooks');
    if (saved) {
      setSavedBooks(JSON.parse(saved));
    }
  }, []);

  const toggleSaveBook = (book) => {
    const isAlreadySaved = savedBooks.some(savedBook => savedBook.id === book.id);
    
    let newSavedBooks;
    if (isAlreadySaved) {
      newSavedBooks = savedBooks.filter(savedBook => savedBook.id !== book.id);
    } else {
      newSavedBooks = [...savedBooks, book];
    }
    
    setSavedBooks(newSavedBooks);
    localStorage.setItem('savedBooks', JSON.stringify(newSavedBooks));
  };

  const downloadBook = (book) => {
    // Create a mock download - in real app, this would download from server
    const link = document.createElement('a');
    link.href = book.pdfUrl;
    link.download = `${book.title}.pdf`;
    link.click();
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Routes>
          <Route 
            path="/" 
            element={
              <HomePage 
                books={books} 
                savedBooks={savedBooks}
                onToggleSave={toggleSaveBook}
                onDownload={downloadBook}
              />
            } 
          />
          <Route 
            path="/book/:id" 
            element={
              <BookReader 
                books={books}
                savedBooks={savedBooks}
                onToggleSave={toggleSaveBook}
                onDownload={downloadBook}
              />
            } 
          />
          <Route 
            path="/saved" 
            element={
              <SavedBooks 
                savedBooks={savedBooks}
                onToggleSave={toggleSaveBook}
                onDownload={downloadBook}
              />
            } 
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;