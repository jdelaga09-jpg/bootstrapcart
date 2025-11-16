// Item constructor
function Item(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
}

// create an array of items
var items = [];
items[0] = new Item(1, "Necro Spellbook", 49.99);
items[1] = new Item(2, "Palantir", 99.99);
items[2] = new Item(3, "Mandrake Root", 14.99);
items[3] = new Item(4, "Tarot Cards", 49.99);
items[4] = new Item(5, "Ouija Board", 99.99);
items[5] = new Item(6, "Scrying Mirror", 14.99);

// function to update the number of items in our shopping cart
function updateCheckout() {
    var count = sessionStorage.length || 0;
    var el = document.getElementById("cart-link");
    if (el) el.innerHTML = "Checkout (" + count + ")";
}

// function to get the ID of the item by name; returns -1 if not found
function getID(arg) {
    for (var i = 0; i < items.length; i++) {
        if (items[i].name === arg) return items[i].id;
    }
    return -1;
}

// function to add items to shopping cart
function add(arg) {
    if (!items[arg]) return;
    sessionStorage.setItem(items[arg].name, items[arg].price);
    updateCheckout();
}

// function to remove items from cart
function remove(arg) {
    sessionStorage.removeItem(arg);
    displayCart(); // display remaining items in cart
    updateCheckout(); // update number of items in cart
}

// function to display the cart
function displayCart() {
    var total = 0;
    var output = "<table class='table table-hover'>";

    // check to see if the cart is empty
    if (sessionStorage.length == 0) {
        var cartEl = document.getElementById("cart");
        if (cartEl) cartEl.innerHTML = "<h3>Cart is empty!</h3>";
        var totalEl = document.getElementById("total");
        if (totalEl) totalEl.innerHTML = "";
        return;
    }

    output += "<tr><th>Image</th><th>Name</th><th>Price</th><th>Delete</th></tr>"; // header row

    for (var x = 0; x < sessionStorage.length; x++) {
        var key = sessionStorage.key(x);
        var id = getID(key);
        var imgSrc = (id > 0) ? ('images/img' + id + '.jpg') : 'images/img1.jpg';
        var price = parseFloat(sessionStorage.getItem(key)) || 0;

        output += "<tr>";
        output += "<td><img src='" + imgSrc + "' width='50' height='50'></td>"; // image of item
        output += "<td>" + key + "</td>"; // name
        output += "<td>$" + price.toFixed(2) + "</td>"; // price formatted
        output += "<td><input type='button' class='btn btn-primary' value='Delete' onclick='remove(\"" + key + "\")'></td>"; // delete button
        output += "</tr>";

        total += price;
    }

    output += "</table>";

    var cartEl2 = document.getElementById("cart");
    if (cartEl2) cartEl2.innerHTML = output;
    var totalEl2 = document.getElementById("total");
    if (totalEl2) totalEl2.innerHTML = "<h3>TOTAL: $" + total.toFixed(2) + "</h3>";
}