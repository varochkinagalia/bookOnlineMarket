# Bookery

A simple, interactive online bookstore built with TypeScript, ESLint, SCSS, Angular 21, and JSON Server backend. 

## Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (comes with Node.js)

## Installation

1. **Clone or download the repository**

2. **Open the project folder in your terminal**

3. **Install dependencies**

   ```bash
   npm install
   ```

## Running the Application

You need to run **two commands simultaneously** in separate terminal windows:

### Terminal 1 - Development server

To start a local development server, run:

```bash
ng serve
```

### Terminal 2 - Start the JSON Server

```bash
npm run json:server
```

This starts the JSON Server (typically on port 3000)

Once both servers are running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## How to Use

Website Contains:

1. ***Header:***
**Logo** - button to return to the homepage

**Catalog** - displays book genres, clicking a genre shows books from that category

**Search** - search bar to find books by title

**Cart** - shows books added to the shopping cart (requires registration or login)
Books in the cart have buttons:
    Order - adds the book to orders and removes it from the cart
    Remove from cart - removes the book from the cart

**Favorites** - shows a list of liked books (requires registration or login)
Books in favorites have buttons:
    Buy - adds the book to the cart
    Remove from favorites - removes the book from favorites

**Orders** - shows ordered books and the total order amount, each book displays quantity and price (requires registration or login)

**Login** - login/registration page, if the user is logged in or registered, it shows the profile page.
Profile contains:
    User's email,
    Favorite books,
    Ordered books,
    Books in cart,
    Logout button to sign out of the account

2. ***Main Page:***
The main page displays store description and recommended books

3. ***Working with Books:***
Click on a book title to view detailed description