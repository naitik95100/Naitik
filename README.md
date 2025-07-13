# E-Book Reader App

A modern, responsive e-book reader application built with React that allows users to browse, read, save, and download books in PDF format.

## Features

### 🏠 Home Page
- **Category-wise Book Display**: Books are organized by genres (Fiction, Science Fiction, Mystery, Romance, Non-Fiction, Biography)
- **Beautiful Grid Layout**: Modern card-based design with book covers, titles, authors, and descriptions
- **Book Actions**: Read, Save, and Download options for each book

### 📖 Book Reader
- **PDF Viewer**: Integrated PDF reader using react-pdf library
- **Page Navigation**: Previous/Next page controls with current page indicator
- **Zoom Controls**: Zoom in/out functionality with percentage display
- **Reading Progress**: Track current page and total pages
- **Book Information**: Display book title, author, and metadata

### 💾 Saved Books
- **Personal Library**: Save favorite books for easy access
- **Local Storage**: Persistent storage of saved books across sessions
- **Quick Access**: Direct links to read saved books
- **Empty State**: Helpful message when no books are saved

### 🔧 Additional Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, gradient-based design with smooth animations
- **Fast Navigation**: React Router for smooth page transitions
- **Download Support**: Download books as PDF files
- **Error Handling**: Graceful handling of missing books and PDF loading errors

## Technology Stack

- **React 18.2.0**: Modern React with hooks
- **React Router DOM 6.8.1**: Client-side routing
- **React PDF 6.2.2**: PDF rendering and viewing
- **Lucide React**: Beautiful icons
- **CSS3**: Modern styling with gradients and animations

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ebook-reader-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── BookCard.js       # Individual book card component
│   └── Header.js         # Navigation header
├── pages/
│   ├── HomePage.js       # Main page with categorized books
│   ├── BookReader.js     # PDF reader interface
│   └── SavedBooks.js     # Saved books library
├── data/
│   └── booksData.js      # Book data and utility functions
├── App.js                # Main application component
├── App.css               # Global styles
└── index.js              # Application entry point
```

## Usage Guide

### Browsing Books
1. **Home Page**: Browse books organized by categories
2. **Book Cards**: Each book displays title, author, description, and action buttons
3. **Categories**: Fiction, Science Fiction, Mystery, Romance, Non-Fiction, Biography

### Reading Books
1. **Click "Read"** on any book card to open the PDF reader
2. **Navigation**: Use Previous/Next buttons to navigate pages
3. **Zoom**: Use zoom controls to adjust page size
4. **Progress**: Track your reading progress with page indicators

### Saving Books
1. **Click the heart icon** to save/unsave books
2. **Saved Books**: Access your saved books from the navigation menu
3. **Persistent Storage**: Saved books are remembered across sessions

### Downloading Books
1. **Click "Download"** on any book card or in the reader
2. **PDF Download**: Books are downloaded as PDF files
3. **Offline Reading**: Downloaded books can be read offline

## Book Data Structure

Each book contains the following information:
- **ID**: Unique identifier
- **Title**: Book title
- **Author**: Author name
- **Category**: Genre classification
- **Description**: Book summary
- **PDF URL**: Link to PDF file
- **Pages**: Number of pages
- **Rating**: Book rating (1-5 stars)

## Adding New Books

To add new books, edit `src/data/booksData.js`:

```javascript
{
  id: 19,
  title: "New Book Title",
  author: "Author Name",
  category: "Fiction",
  description: "Book description...",
  pdfUrl: "https://example.com/book.pdf",
  pages: 250,
  rating: 4.5
}
```

## Customization

### Styling
- **Colors**: Modify CSS variables in `App.css`
- **Layout**: Adjust grid layouts and responsive breakpoints
- **Animations**: Customize hover effects and transitions

### Categories
- **Add Categories**: Update the `categories` array in `booksData.js`
- **Category Icons**: Add icons in the Header component
- **Category Styling**: Customize category sections in CSS

## Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support
- **Mobile Browsers**: Responsive design

## Performance

- **PDF Loading**: Efficient PDF rendering with loading states
- **Local Storage**: Fast access to saved books
- **Responsive Images**: Optimized for various screen sizes
- **Code Splitting**: React lazy loading for better performance

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Future Enhancements

- **Search Functionality**: Search books by title, author, or category
- **Reading History**: Track reading progress and history
- **Book Ratings**: Allow users to rate books
- **Dark Mode**: Toggle between light and dark themes
- **Cloud Storage**: Sync saved books across devices
- **Book Recommendations**: Suggest books based on reading history