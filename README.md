<div align="center">

# ☕ Coffee Store Management System

### A full-stack MERN application for managing a coffee shop's inventory, secured with Firebase Authentication and protected routes.

<p>
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/DaisyUI-1AD1A5?style=for-the-badge&logo=daisyui&logoColor=white" />
</p>

<p>
  <img src="https://img.shields.io/github/languages/top/md-roqunuzzaman/coffee-store-management-system?style=flat-square" />
  <img src="https://img.shields.io/github/last-commit/md-roqunuzzaman/coffee-store-management-system?style=flat-square" />
  <img src="https://img.shields.io/github/license/md-roqunuzzaman/coffee-store-management-system?style=flat-square" />
  <img src="https://img.shields.io/github/stars/md-roqunuzzaman/coffee-store-management-system?style=flat-square" />
</p>

[🔗 Live Site](https://lnkd.in/evbKRSnY) · [🐛 Report Bug](https://github.com/md-roqunuzzaman/coffee-store-management-system/issues) · [✨ Request Feature](https://github.com/md-roqunuzzaman/coffee-store-management-system/issues)

</div>

<br/>

## 📖 About The Project

**Coffee Store Management System** is a full-stack web application built to manage a coffee shop's product inventory and registered users, with **Firebase Authentication** gating access to all key features. Only logged-in users can add, update, delete coffee items, or manage user records — every sensitive route is protected on the client side with React Router.

This project was built to gain hands-on experience with **authentication flow**, **protected/private routing**, and **real-world CRUD operations** in a full-stack MERN environment.

<br/>

## 🔐 Authentication

- Users must **log in first** before accessing any protected functionality
- Powered by **Firebase Authentication**
- Unauthenticated users are redirected away from private routes

<br/>

## 🧩 Application Flow

After logging in, users can:

- ➕ **Add** new coffee items
- ✏️ **Update** existing coffee items
- 🗑️ **Delete** existing coffee items
- 👥 Navigate to a dedicated **Users** page via a button, where all registered users are listed
- ❌ **Delete users** directly from the database on that page

<br/>

## ✨ Key Features

- 🔐 **Firebase Authentication** — login required to access the app's core features
- 🛡️ **Protected Routes** — private routes implemented with React Router, blocking unauthorized access
- ☕ **Full CRUD Operations** — add, update, and delete coffee items with ease
- 👥 **User Management** — dedicated page listing all registered users with delete functionality
- 📱 **Responsive UI** — styled with Tailwind CSS and DaisyUI components
- 🔗 **REST API** — Express.js backend connected to MongoDB Atlas

<br/>

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Frontend** | React, React Router, Tailwind CSS, DaisyUI |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas |
| **Authentication** | Firebase |
| **Deployment** | Firebase (Frontend) · Vercel (Backend) |

<br/>

## 🖼️ Screenshots

<div align="center">
<img src="https://via.placeholder.com/800x450?text=Home+Page" width="45%" />
<img src="https://via.placeholder.com/800x450?text=Manage+Coffee+Page" width="45%" />
<img src="https://via.placeholder.com/800x450?text=Login+Page" width="45%" />
<img src="https://via.placeholder.com/800x450?text=Registered+Users+Page" width="45%" />
</div>

> Replace the placeholder images above with actual screenshots of your app (store them in a `/screenshots` folder in your repo).

<br/>

## 🚀 Getting Started

### Prerequisites

```bash
node >= 18.x
npm >= 9.x
Firebase project (for Authentication)
MongoDB Atlas account
```

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/md-roqunuzzaman/coffee-store-management-system.git
   cd coffee-store-management-system
   ```

2. **Install client dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Install server dependencies**
   ```bash
   cd ../server
   npm install
   ```

4. **Set up environment variables**

   In the `client` folder, create a `.env.local` file:
   ```env
   VITE_apiKey=your_firebase_api_key
   VITE_authDomain=your_firebase_auth_domain
   VITE_projectId=your_firebase_project_id
   VITE_storageBucket=your_firebase_storage_bucket
   VITE_messagingSenderId=your_firebase_sender_id
   VITE_appId=your_firebase_app_id
   ```

   In the `server` folder, create a `.env` file:
   ```env
   PORT=5000
   DB_USER=your_mongodb_username
   DB_PASS=your_mongodb_password
   ```

5. **Run the development servers**
   ```bash
   # In /server
   npm run start

   # In /client (separate terminal)
   npm run dev
   ```

6. Open [http://localhost:5173](http://localhost:5173) in your browser 🎉

<br/>

## 🔌 API Endpoints

| Method | Endpoint | Description | Protected |
|---|---|---|---|
| `GET` | `/coffees` | Get all coffee items | ❌ |
| `GET` | `/coffees/:id` | Get a single coffee item | ❌ |
| `POST` | `/coffees` | Add a new coffee item | ✅ |
| `PATCH` | `/coffees/:id` | Update an existing coffee item | ✅ |
| `DELETE` | `/coffees/:id` | Delete a coffee item | ✅ |
| `GET` | `/users` | Get all registered users | ✅ |
| `POST` | `/users` | Register a new user | ❌ |
| `DELETE` | `/users/:id` | Delete a registered user | ✅ |

<br/>

## 📁 Project Structure

```
coffee-store-management-system/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   │   └── PrivateRoute.jsx
│   │   ├── firebase/
│   │   │   └── firebase.config.js
│   │   ├── hooks/
│   │   └── App.jsx
│   └── package.json
├── server/
│   ├── index.js
│   ├── routes/
│   └── package.json
└── README.md
```

<br/>

## 🗺️ Roadmap

- [ ] Add role-based admin dashboard
- [ ] Add order & sales tracking module
- [ ] Add image upload for coffee items
- [ ] Add pagination & search/filter on the Users and Coffees pages
- [ ] Write unit & integration tests

<br/>

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<br/>

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

<br/>

## 📬 Contact

**Md Roqunuzzaman Saikat**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/roqunuzzaman-saikat-65035a267/)
[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-client-tau-beige.vercel.app/)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:khanrokon571@gmail.com)

<div align="center">

⭐ **If you found this project helpful, consider giving it a star!** ⭐

`#mern` `#react` `#firebase` `#mongodb` `#fullstack` `#webdevelopment` `#portfolio`

</div>
