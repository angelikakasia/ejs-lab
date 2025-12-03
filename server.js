const express = require("express");
const app = express();

app.set("view engine", "ejs");


const RESTAURANT = {
  name: 'The Green Byte Bistro',
  isOpen: true,
  address: '742 Evergreen Rd, Mapleview, OS 45502',
  phone: '555-321-9876',
  menu: [
    { id: 1, name: 'Quantum Quinoa Mushroom Burger', price: 13.00, rating: 4, category: 'mains', details: 'A vegetarian burger made with quinoa and mushroom.' },
    { id: 2, name: 'Binary Berry Cheesecake', price: 10.11, rating: 3, category: 'desserts', details: 'A creamy cheesecake with mixed berries.' },
    { id: 3, name: 'Recursive Rigatoni', price: 17.00, rating: 5, category: 'mains', details: 'Layered pasta with rich tomato sauce.' },
    { id: 4, name: 'Pumpkin Pi Squared', price: 3.14, rating: 5, category: 'desserts', details: 'Pumpkin dessert, perfectly spiced.' },
    { id: 5, name: 'Fibonacci String Bean Fries', price: 11.23, rating: 5, category: 'sides', details: 'Crispy string bean fries in a Fibonacci pattern.' }
  ]
};

// ROUTES


// HOME PAGE
app.get("/", (req, res) => {
  res.render("home", { restaurant: RESTAURANT });
});

// FULL MENU PAGE
app.get("/menu", (req, res) => {
  res.render("menu", { menu: RESTAURANT.menu });
});

// CATEGORY PAGE (mains / desserts / sides)
app.get("/menu/:category", (req, res) => {
  const category = req.params.category;

  const filteredItems = RESTAURANT.menu.filter(i => i.category === category);

  const titleCase =
    category.charAt(0).toUpperCase() + category.slice(1);

  res.render("category", {
    menuItems: filteredItems,
    category: titleCase
  });
});


app.listen(3000, () => console.log("Server running on http://localhost:3000"));
