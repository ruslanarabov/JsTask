//#region Commission Fee
// function commissionFee(amount){
//     let fee = amount * 0.01;
//     if(fee < 1){
//         return 1;
//     }else{
//         return fee;
//     }
// }

// function withdraw(balance, amount){
//     if(amount <= 0){
//         return "Invalid amount";
//     }
//     let fee = commissionFee(amount);
//     let totalAmount = amount + fee;
//     if(balance < totalAmount){
//         return "Insufficient balance";
//     }else{
//         return `Emeliyyat ugurlu oldu. Qalan balans: ${balance - totalAmount}`;
//     }
    
// }

// console.log(withdraw(1999, 50)); 

//#endregion

//#region Student Grade
// function getStudentReport(students){
//     let passed = students
//     .filter(student => student.grade >= 50)
//     .map(student => student.name);

//     let failed = students
//     .filter(student => student.grade < 50)
//     .map(student => student.name);

//     let average = null;
//     if(students.length > 0){
//         let total = students.reduce((sum, student) => sum + student.grade, 0);
//         average = total / students.length;
//     }

//     return{
//         passed,
//         failed,
//         average
//     }
// }

// let students = [
//     { name: "Aysel", grade: 82 },
//     { name: "Murad", grade: 50 },
//     { name: "Leyla", grade: 48 },
//     { name: "Nihat", grade: 60 }
// ];

// console.log(getStudentReport(students));
//#endregion

//#region GetBook and returnBook
// function borrowBook(list, bookId){
//     let book = list.find(book => book.id === bookId);
//     if(book && book.available){
//         book.available = false;
//         return `You have borrowed "${book.title}".`;
//     }else if(book && !book.available){
//         return `"${book.title}" is currently unavailable.`;
//     }else{
//         return "Book not found.";
//     }
// }

// function returnBook(list, bookId){
//     let book = list.find(book => book.id === bookId);
//     if(book && !book.available){
//         book.available = true;
//         return `You have returned "${book.title}".`;
//     }else if(book && book.available){
//         return `"${book.title}" was not borrowed.`;
//     }else{
//         return "Book not found.";
//     }
// }
// let books = [
//     { id: 1, title: "The Great Gatsby", available: true },
//     { id: 2, title: "To Kill a Mockingbird", available: false },
//     { id: 3, title: "1984", available: true }
// ];

// console.log(borrowBook(books, 1)); 
// console.log(borrowBook(books, 2)); 
// console.log(returnBook(books, 2));
// console.log(returnBook(books, 3));

//#endregion

//#region Find product and filter price
// function searchProducts(products, searchTerm, maxPrice){
//     let filteredProducts = products.filter(product => 
//         product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
//         product.price <= maxPrice
//     );

//     return filteredProducts;
// }

// let products = [
//     { name: "Laptop", price: 1200 },
//     { name: "Smartphone", price: 800 },
//     { name: "Tablet", price: 400 },
//     { name: "Headphones", price: 150 }
// ];

// console.log(searchProducts(products, "lap", 1300));

//#endregion