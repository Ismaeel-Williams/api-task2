let API = "https://matthew-dean-brown.github.io/lifechoices_api/";
// TODO: Fetch all books and use filter() to keep only the Fantasy books
// async function getFantasyBooks() {
//     try {
//         let response = await fetch(API);
//         if (!response.ok) {
//             throw new Error(`HTTP error! Status: ${response.status}`);
//         }
//         let data = await response.json();
//         let books = data.books;
//         let fantasyBooks = books.filter(book => book.genre === "Fantasy");
//         console.log("Fantasy Books:", fantasyBooks);
//         return await fantasyBooks;

//     } catch (error) {
//         console.error("Error fetching books:", error);
//         return [];
//     }
// }

// getFantasyBooks()

// TODO: Use sort() to order the books by rating, highest first
// async function sortBooksByRating() {
//     let response = await fetch(API);
//     if(response.ok) {
//         let data = await response.json();
//         let books = data.books;
//         let sortedBooks = books.sort((a, b) => b.rating - a.rating);
//         console.log("Books sorted by rating:", sortedBooks);
//     }
// }

// sortBooksByRating()
// TODO: Use find() to get the first book published before 1950
// async function getBookBefore1950() {
//     let response = await fetch(API);
//     if(response.ok) {
//         let data = await response.json();
//         let books = data.books;
//         let firstBookBefore1950 = books.find(book => book.year < 1950);
//         console.log("First book published before 1950:", firstBookBefore1950);
//     }
// }

// getBookBefore1950()
// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
// async function getAveragePages() {
//     let response = await fetch(API);
//     if(response.ok) {
//         let data = await response.json();
//         let books = data.books;
//         let totalPages = books.reduce((sum, book) => sum + book.pages, 0);
//         let averagePages = totalPages / books.length;
//         console.log("Average number of pages:", averagePages.toFixed(1));

//     }
// }

// getAveragePages()
// TODO: Fetch the authors and add an authorName property to each book using its authorId
// async function addAuthorNamesToBooks() {
//     let response = await fetch(API);
//     if (response.ok) {
//         let data = await response.json();
//         let books = data.books;
//         let authors = data.authors;

//         books.forEach(book => {
//             let author = authors.find(author => author.id === book.authorId);
//             if (author) {
//                 book.authorName = author.name;
//             }
//         });
//     }
// }


// addAuthorNamesToBooks()

// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
// async function getBooksByAuthor(authorId) {
//     let response = await fetch(API);
//     if (response.ok) {
//         let data = await response.json();
//         let author = data.authors.find(author => author.id === authorId);
//         let books = data.books.filter(book => book.authorId === authorId).map(book => book.title);
//         console.log(`Books by ${author.name}:`, books);
//     }
// }

// getBooksByAuthor(4)
// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
// async function getMemberLoans(memberId) {
//     let response = await fetch(API);
//     if (response.ok) {
//         let data = await response.json();
//         let name = data.members.find(member => member.id === memberId).firstName;
//         let loans = data.loans.filter(loan => loan.memberId === memberId);
//         console.log(`Number of books borrowed by member ${name}:`, loans.length);
//     }
// }

// getMemberLoans(1)