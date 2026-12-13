const book = { id: 7, title: 'Arcanum ilimitado', read: false }; 
const sameBookFromApi = { id: 7, title: 'Arcanum ilimitado', read: false };

function markAsRead(book) {
  return { ...book, read: true };
}

function isSameBook(bookA, bookB) {
  return bookA.id === bookB.id;
}

console.log(book === sameBookFromApi);            
console.log(isSameBook(book, sameBookFromApi));  

console.log(markAsRead(book));            

console.log(book.read);                    
console.log(isSameBook(book, { id: 8 }));  