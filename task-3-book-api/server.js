const express = require('require');

const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
    { id: 1, title: 'The Hitchhiker\'s Guide to the Galaxy', author: 'Douglas Adams' },
    { id: 2, title: 'Clean Code', author: 'Robert C. Martin' }
];

let nextId = 3; 

// ---------------------------------------------------------------------

app.get('/books', (req, res) => {
    res.json(books);
});


app.post('/books', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({ error: 'Title and author are required.' });
    }

    const newBook = {
        id: nextId++,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook); 
});


app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id); 
    const { title, author } = req.body;

    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({ error: 'Book not found.' });
    }

    if (title) books[bookIndex].title = title;
    if (author) books[bookIndex].author = author;

    res.json(books[bookIndex]);
});


app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const initialLength = books.length;
    
    books = books.filter(b => b.id !== id);

    if (books.length === initialLength) {
        return res.status(404).json({ error: 'Book not found.' });
    }

    res.status(204).send(); 
});


// ---------------------------------------------------------------------

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Open Postman and test the endpoints!');
});