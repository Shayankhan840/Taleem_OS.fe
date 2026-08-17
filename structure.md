src/
│
├── assets/
│   ├── images/
│   └── icons/
│
├── components/
│   ├── ui/
│   ├── layout/
│   └── common/
│
├── pages/
│   ├── Home/
│   ├── Products/
│   ├── ProductDetails/
│   ├── Login/
│   └── Dashboard/
│
├── services/
│   ├── productService.js
│   ├── authService.js
│   └── userService.js
│
├── hooks/
│   ├── useProducts.js
│   └── useAuth.js
│
├── context/
│   ├── AuthContext.jsx
│   └── CartContext.jsx
│
├── utils/
│
├── routes/
│
├── App.jsx
└── main.jsx





function syntax
 export async function functionName(parameters) {

    const response = await fetch(URL, {
        method: "",
        headers: {},
        body: JSON.stringify(data),
    });

    return await response.json();
}