
// חלק ב

// 1 
const book = {
    price: 80,
    pages: 700,
    author: "יונה ספיר",
    title: "מבוקש",
    inStock: true
};

console.log(`שם הספר: ${book.title} - מספר עמודים: ${book.pages}`);


// 2 
function bookCard(b) {
    return `
        <div>
            <h2>${b.title}</h2>
            <p>מחבר: ${b.author}</p>
            <p>${b.pages} עמודים</p>
            <p>💰 ${b.price} ש"ח</p>
        </div>
    `;
}


// 3 
function createBook(title, author, pages, price = 50) {
    return {
        title: title,
        author: author,
        pages: pages,
        price: price
    };
}

const book2 = createBook("הסוד", "מיה קינן", 370, 65);


// 4  
function addOne(n) {
    n = n + 1;
    return n;
}

let x = 5;
addOne(x);
console.log(x);

function discount(b, percent) {
    b.price = b.price * (1 - percent / 100);
}

function giveDiscount() {
    discount(book, 10);

    document.body.innerHTML = `
        <div style="display: flex; gap: 20px;">
            ${bookCard(book)}
            ${bookCard(book2)}
        </div>

        <button onclick="giveDiscount()">קבל הנחה</button>
    `;
}


//  

document.body.innerHTML = `
    <div style="display: flex; gap: 20px;">
        ${bookCard(book)}
        ${bookCard(book2)}
    </div>

    <button onclick="giveDiscount()">קבל הנחה</button>
`;
