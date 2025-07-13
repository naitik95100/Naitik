export const booksData = [
  // Fiction
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Fiction",
    description: "A classic American novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 180,
    rating: 4.2
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    category: "Fiction",
    description: "A gripping tale of racial injustice and childhood innocence in the American South.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 281,
    rating: 4.3
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    category: "Fiction",
    description: "A dystopian social science fiction novel about totalitarian control and surveillance.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 328,
    rating: 4.5
  },

  // Science Fiction
  {
    id: 4,
    title: "Dune",
    author: "Frank Herbert",
    category: "Science Fiction",
    description: "Epic space opera set in the distant future amid a feudal interstellar society.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 688,
    rating: 4.4
  },
  {
    id: 5,
    title: "The Martian",
    author: "Andy Weir",
    category: "Science Fiction",
    description: "A thrilling survival story about an astronaut stranded on Mars.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 369,
    rating: 4.4
  },
  {
    id: 6,
    title: "Foundation",
    author: "Isaac Asimov",
    category: "Science Fiction",
    description: "First book in the Foundation series, exploring psychohistory and the future of civilization.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 244,
    rating: 4.2
  },

  // Mystery
  {
    id: 7,
    title: "The Girl with the Dragon Tattoo",
    author: "Stieg Larsson",
    category: "Mystery",
    description: "A gripping crime thriller involving murder, corruption, and family secrets.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 465,
    rating: 4.1
  },
  {
    id: 8,
    title: "Gone Girl",
    author: "Gillian Flynn",
    category: "Mystery",
    description: "A psychological thriller about a marriage gone terribly wrong.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 419,
    rating: 4.0
  },
  {
    id: 9,
    title: "The Da Vinci Code",
    author: "Dan Brown",
    category: "Mystery",
    description: "A mystery thriller following symbologist Robert Langdon as he investigates a murder.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 454,
    rating: 3.9
  },

  // Romance
  {
    id: 10,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Romance",
    description: "A timeless romance novel about Elizabeth Bennet and Mr. Darcy.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 432,
    rating: 4.3
  },
  {
    id: 11,
    title: "The Notebook",
    author: "Nicholas Sparks",
    category: "Romance",
    description: "A heartwarming love story that spans decades.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 214,
    rating: 4.1
  },
  {
    id: 12,
    title: "Me Before You",
    author: "Jojo Moyes",
    category: "Romance",
    description: "A touching story about love, loss, and finding purpose in life.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 369,
    rating: 4.2
  },

  // Non-Fiction
  {
    id: 13,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    category: "Non-Fiction",
    description: "A brief history of humankind exploring how we became the dominant species.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 443,
    rating: 4.4
  },
  {
    id: 14,
    title: "Educated",
    author: "Tara Westover",
    category: "Non-Fiction",
    description: "A powerful memoir about education, family, and the struggle for self-invention.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 334,
    rating: 4.5
  },
  {
    id: 15,
    title: "Becoming",
    author: "Michelle Obama",
    category: "Non-Fiction",
    description: "An intimate memoir by the former First Lady of the United States.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 448,
    rating: 4.6
  },

  // Biography
  {
    id: 16,
    title: "Steve Jobs",
    author: "Walter Isaacson",
    category: "Biography",
    description: "The definitive biography of Apple co-founder Steve Jobs.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 656,
    rating: 4.3
  },
  {
    id: 17,
    title: "Einstein: His Life and Universe",
    author: "Walter Isaacson",
    category: "Biography",
    description: "A comprehensive biography of Albert Einstein and his revolutionary ideas.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 675,
    rating: 4.4
  },
  {
    id: 18,
    title: "The Immortal Life of Henrietta Lacks",
    author: "Rebecca Skloot",
    category: "Biography",
    description: "The story of Henrietta Lacks and how her cells changed medical science.",
    pdfUrl: "https://www.gutenberg.org/files/64317/64317-pdf.pdf",
    pages: 381,
    rating: 4.2
  }
];

export const categories = [
  "Fiction",
  "Science Fiction", 
  "Mystery",
  "Romance",
  "Non-Fiction",
  "Biography"
];

export const getBooksByCategory = (category) => {
  return booksData.filter(book => book.category === category);
};

export const getBookById = (id) => {
  return booksData.find(book => book.id === parseInt(id));
};