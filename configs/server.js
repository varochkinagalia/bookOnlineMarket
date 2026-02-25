const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('./data/db.json');
const middlewares = jsonServer.defaults();

// Set default middlewares (logger, static, cors and no-cache)
server.use(middlewares);

// Add custom routes before JSON Server router
server.use(jsonServer.bodyParser);

server.get('/get-genres', (req, res) => {
    const books = router.db.get('books').value();
    const genres = [...new Set(books.map(book => book.genre))]
    res.json(genres);
});

server.get('/get-books', (req, res) => {
    const books = router.db.get('books').value();
    res.json(books);
});

server.post('/get-book', (req, res) => {
    const books = router.db.get('books').value();
    const name = req.body.data.toLowerCase().trim();
    let result;
    const book = books.find((book) => {
        const title = book.title.toLowerCase().trim();
        return title.includes(name);
    })

    if (book) {
        result = {
            id: book.id,
            title: book.title,
            author: book.author,
            genre: book.genre,
            description: book.description,
            image: book.image,
            price: book.price
        };
    }
    
    res.json(result);
});

server.post('/get-book-on-id', (req, res) => {
    const books = router.db.get('books').value();
    const id = req.body.data;
    let result;
    const book = books.find((book) => book.id === id);
    if (book) {
        result = {
            id: book.id,
            title: book.title,
            author: book.author,
            genre: book.genre,
            description: book.description,
            image: book.image,
            price: book.price
        };
    }
    
    res.json(result);
});

server.post('/authorization', (req, res) => {
    const email = req.body.data.email;
    const p = req.body.data.password;
    const password = decodePassword(p);
    let result;
    const users = router.db.get('users').value();
    const user = users.find((user) => user.email === email);
    if (user) result = false;
    else {
        const newUser = {
            email: email,
            password: password,
            like: [],
            orders: [],
            cart: []
        };
        router.db.get('users').push(newUser).write();
        result = true;
    }
    
    res.json(result);
});

server.post('/enter', (req, res) => {
    const email = req.body.data.email;
    const p = req.body.data.password;
    const password = decodePassword(p);
    let result;
    const users = router.db.get('users').value();
    const user = users.find((user) => user.email === email);
    if (user) {
        if (user.password !== password) { 
            result = false;
        }
        else { 
            result = true;
        }
    }
    res.json(result);
});

function decodePassword(encoded) {
    const numbers = encoded.split('.');
    let password = '';
    for (let numStr of numbers) {
        const charCode = parseInt(numStr, 10);
        if (!isNaN(charCode)) {
            password += String.fromCharCode(charCode);
        }
    }
    return password;
}

server.post('/add-like', (req, res) => {
    const bookId = req.body.data.bookId;
    const email = req.body.data.email;

    const users = router.db.get('users').value();
    const books = router.db.get('books').value();

    const user = users.find((user) => user.email === email);
    if (!user) {
        return res.json(false);
    }

    const book = books.find((book) => book.id === bookId);
    if (!book) {
        return res.json(false);
    }

    if (user.like.includes(bookId)) {
        return res.json(false);
    }

    user.like.push(bookId);
    router.db.get('users').find({ email: email }).assign({ like: user.like }).write();

    res.json(true);
});

server.post('/delete-like', (req, res) => {
    const bookId = req.body.data.bookId;
    const email = req.body.data.email;

    const users = router.db.get('users').value();
    const books = router.db.get('books').value();

    const user = users.find((user) => user.email === email);
    if (!user) {
        return res.json(false);
    }

    const book = books.find((book) => book.id === bookId);
    if (!book) {
        return res.json(false);
    }

    if (!user.like.includes(bookId)) {
        return res.json(false);
    }

    user.like = user.like.filter(id => id !== bookId);
    router.db.get('users').find({ email: email }).assign({ like: user.like }).write();

    res.json(true);
});

server.post('/get-like', (req, res) => {
    const email = req.body.data.email;

    const users = router.db.get('users').value();
    const books = router.db.get('books').value();

    const user = users.find((user) => user.email === email);
    if (!user) {
        return res.status(404).json({ error: 'Пользователь не найден' });
    }

    const booksFind = [];

    if (user.like.length !== 0) {
        const booksNumber = user.like;
        booksNumber.forEach((number) => {
            booksFind.push(books.find((book) => book.id === number));
        });
    }

    res.json(booksFind);
});

server.post('/add-orders', (req, res) => {
    const userBooks = req.body.data.books;
    const sum = req.body.data.sum;
    const userInfo = req.body.data.userInfo;
    const email = req.body.data.email;

    const users = router.db.get('users').value();

    const user = users.find((user) => user.email === email);
    if (!user) {
        return res.json(false);
    }

    if (!user.orders) {
        user.orders = [];
    }

    user.orders.push({
        id: Date.now(),
        books: userBooks,
        sum: sum,
        fio: userInfo.fio,
        phone: userInfo.phone,
        city: userInfo.city,
        street: userInfo.street,
        house: userInfo.house,
        pay: userInfo.pay
    });

    router.db.get('users').find({ email: email }).assign({ orders: user.orders }).write();
    
    res.json(true);
});

server.post('/get-orders', (req, res) => {
    const email = req.body.data.email;

    const users = router.db.get('users').value();

    const user = users.find((user) => user.email === email);
    if (!user) {
        return res.status(404).json({ error: 'Пользователь не найден' });
    }

    const result = [];

    if (user.orders.length !== 0) {
        const orders = user.orders;
        orders.forEach((order) => {
            const b = {
                id: order.id,
                books: order.books,
                sum: order.sum,
                fio: order.fio,
                phone: order.phone,
                city: order.city,
                street: order.street,
                house: order.house,
                pay: order.pay
            }
            result.push(b);
        });
    }
    res.json(result);
});

server.post('/add-cart', (req, res) => {
    const bookId = req.body.data.bookId;
    const email = req.body.data.email;

    const users = router.db.get('users').value();
    const books = router.db.get('books').value();

    const user = users.find((user) => user.email === email);
    if (!user) {
        return res.json(false);
    }

    const book = books.find((book) => book.id === bookId);
    if (!book) {
        return res.json(false);
    }

    if (!user.cart) {
        user.cart = [];
    }

    user.cart.push({
        id: Date.now(),
        bookId: bookId
    });

    router.db.get('users').find({ email: email }).assign({ cart: user.cart }).write();

    res.json(true);
});

server.post('/get-cart', (req, res) => {
    const email = req.body.data.email;

    const users = router.db.get('users').value();
    const books = router.db.get('books').value();

    const user = users.find((user) => user.email === email);
    if (!user) {
        return res.status(404).json({ error: 'Пользователь не найден' });
    }

    const booksFind = [];

    if (user.cart.length !== 0) {
        const booksNumber = user.cart;
        booksNumber.forEach((item) => {
            const book = books.find((book) => book.id === item.bookId);
            newBook = {
                number: item.id,
                id: book.id,
                title: book.title,
                author: book.author,
                genre: book.genre,
                description: book.description,
                image: book.image,
                price: book.price
            }
            booksFind.push(newBook);
        });
    }

    res.json(booksFind);
});

server.post('/delete-cart', (req, res) => {
    const id = req.body.data.id;
    const email = req.body.data.email;

    const users = router.db.get('users').value();

    const user = users.find((user) => user.email === email);
    if (!user) {
        return res.json(false);
    }

    const nomer = user.cart.find((n) => n.id === id);

    console.log(nomer);
    if (!nomer) {
        return res.json(false);
    }

    user.cart = user.cart.filter((el) => el.id !== id);

    router.db.get('users').find({ email: email }).assign({ cart: user.cart }).write();

    res.json(true);
});

server.post('/get-books-of-genre', (req, res) => {
    const books = router.db.get('books').value();
    const genre = req.body.data;
    const result = [];
    books.forEach((book) => {
        if (book.genre === genre) {
            const bookGenre = {
                id: book.id,
                title: book.title,
                author: book.author,
                genre: book.genre,
                description: book.description,
                image: book.image,
                price: book.price
            };
            result.push(bookGenre);
        }
    });
    res.json(result);
});

// Use default router
server.use(router);
server.listen(3000, () => {
    console.log('JSON Server is running');
});