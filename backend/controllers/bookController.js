import Book from '../models/Book.js';

export const getAllBooks = async (req, res) => {
    const { page = 1, limit = 5, genre,author} = req.query;
    const query = {};

    if (genre) {
        query.genre = genre;
    }
    if (author) {
        query.author = author;
    }
    try {
        const books = await Book.find(query)
            .skip((page - 1) * limit)
            .limit(parseInt(limit));
        const total = await Book.countDocuments(query);   

        res.status(200).json({
            data: books,
            total,  
            page: parseInt(page),
            totalPages: Math.ceil(total / limit), 
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

export const addBook = async (req, res) => {
    try {
        const newBook = new Book(req.body); 
        const savedBook = await newBook.save();
        res.status(201).json(savedBook);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    } 
};

export const deleteBook = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedBook = await Book.findByIdAndDelete(id);
        if (!deletedBook) {
            return res.status(404).json({ message: 'Book not found' });
        } 
        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    } 
};

export const updateBook = async (req, res) => {
    const { id } = req.params;
    try {
        const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedBook) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.status(200).json(updatedBook);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    } 
};

