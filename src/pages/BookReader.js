import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import { ChevronLeft, ChevronRight, Download, Heart, HeartOff, ArrowLeft, ZoomIn, ZoomOut } from 'lucide-react';
import { getBookById } from '../data/booksData';

// Set up PDF worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

const BookReader = ({ books, savedBooks, onToggleSave, onDownload }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = getBookById(id);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);
  const [scale, setScale] = useState(1.0);
  const [pdfLoaded, setPdfLoaded] = useState(false);

  if (!book) {
    return (
      <div className="reader-page">
        <div className="error-message">
          <h2>Book not found</h2>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const isBookSaved = savedBooks.some(savedBook => savedBook.id === book.id);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setTotalPages(numPages);
    setPdfLoaded(true);
  };

  const onDocumentLoadError = (error) => {
    console.error('Error loading PDF:', error);
    setPdfLoaded(false);
  };

  const goToPreviousPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const goToNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  const zoomIn = () => {
    setScale(prev => Math.min(2.0, prev + 0.2));
  };

  const zoomOut = () => {
    setScale(prev => Math.max(0.5, prev - 0.2));
  };

  const handleSaveClick = () => {
    onToggleSave(book);
  };

  const handleDownloadClick = () => {
    onDownload(book);
  };

  return (
    <div className="reader-page">
      <div className="reader-header">
        <button onClick={() => navigate('/')} className="btn btn-secondary">
          <ArrowLeft size={16} />
          Back to Home
        </button>
        
        <div className="reader-info">
          <h1 className="reader-title">{book.title}</h1>
          <p className="reader-author">by {book.author}</p>
        </div>
        
        <div className="reader-actions">
          <button 
            className={`btn ${isBookSaved ? 'btn-saved' : 'btn-secondary'}`}
            onClick={handleSaveClick}
          >
            {isBookSaved ? <Heart size={16} /> : <HeartOff size={16} />}
            {isBookSaved ? 'Saved' : 'Save'}
          </button>
          
          <button className="btn btn-secondary" onClick={handleDownloadClick}>
            <Download size={16} />
            Download PDF
          </button>
        </div>
      </div>

      <div className="pdf-controls">
        <div className="pagination-controls">
          <button 
            onClick={goToPreviousPage} 
            disabled={currentPage <= 1}
            className="btn btn-secondary"
          >
            <ChevronLeft size={16} />
            Previous
          </button>
          
          <span className="page-info">
            Page {currentPage} of {totalPages || '...'}
          </span>
          
          <button 
            onClick={goToNextPage} 
            disabled={currentPage >= totalPages}
            className="btn btn-secondary"
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="zoom-controls">
          <button onClick={zoomOut} className="btn btn-secondary">
            <ZoomOut size={16} />
          </button>
          
          <span className="zoom-info">
            {Math.round(scale * 100)}%
          </span>
          
          <button onClick={zoomIn} className="btn btn-secondary">
            <ZoomIn size={16} />
          </button>
        </div>
      </div>

      <div className="pdf-viewer">
        {book.pdfUrl ? (
          <Document
            file={book.pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={
              <div className="pdf-loading">
                <div className="loading-spinner"></div>
                <p>Loading PDF...</p>
              </div>
            }
          >
            <Page 
              pageNumber={currentPage} 
              scale={scale}
              loading={
                <div className="page-loading">
                  <div className="loading-spinner"></div>
                  <p>Loading page...</p>
                </div>
              }
            />
          </Document>
        ) : (
          <div className="pdf-placeholder">
            <h3>PDF Preview Not Available</h3>
            <p>This book doesn't have a PDF preview available.</p>
            <p>You can still download it if available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookReader;