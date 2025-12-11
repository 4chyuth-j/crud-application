
# 🧑‍💻 MERN Stack User Management CRUD Application

A full-stack **MERN (MongoDB, Express, React, Node.js)** application with complete **User Authentication**, **Admin Dashboard**, **User Profile management**, and **CRUD operations**.
Built with **Redux Toolkit**, **JWT Authentication**, and **Mongoose**.


---

## 📌 Features

### 👤 User Features

* Register & Login with JWT authentication
* Update **personalInfo**
* Upload and change **profile image**
* View own profile

### 🛡️ Admin Features

* Secured access using **role-based authentication**
* View all users in a dashboard
* Search users by name/email
* Edit user details (name, personalInfo)
* Delete a user
* View user profile & uploaded picture

### ⚙️ System Features

* Password hashing (bcrypt)
* Protected routes using JWT Middleware
* Centralized Redux state management
* Axios instance with auto token handling
* Mongoose schema with timestamps
* Fully RESTful API

---

## 🗂️ Folder Structure

### **Backend (`/server`)**

```
server/
  controllers/
  middleware/
  models/
  routes/
  uploads/
  server.js
  .env
```

### **Frontend (`/client`)**

```
src/
  app/
    store.js
  api/
    axiosInstance.js
  features/
    auth/
      authSlice.js
      authThunks.js
      
    users/
      usersSlice.js
      usersThunks.js
      
  components/
  pages/
    DashboardAdmin.jsx
    EditUserAdmin.jsx
    UserProfilePage.jsx
```

---

## 🛠️ Tech Stack

### **Frontend**

* React.js
* Redux Toolkit
* React Router
* Axios
* TailwindCSS 

### **Backend**

* Node.js
* Express.js
* MongoDB + Mongoose
* Multer (for image upload)
* JWT Authentication
* Bcrypt

---

## 🔐 Authentication Flow

* User logs in → Backend returns **Access Token**
* Token stored in **Redux store**
* Axios interceptors automatically attach token to protected requests
* Server validates token → authorizes normal users or admins

---



## ⚡ API Endpoints Overview

### **Auth Routes**

| Method | Route                | Description       |
| ------ | -------------------- | ----------------- |
| POST   | `/api/auth/signup`   | Register new user |
| POST   | `/api/auth/login`    | Login & get token |

### **User Routes**

| Method | Route               | Description          |
| ------ | ------------------- | -------------------- |
| GET    | `/api/users/me`     | Get own profile      |
| PUT    | `/api/users/update` | Update own info      |
| POST   | `/api/users/upload` | Upload profile image |

### **Admin Routes**

| Method | Route                   | Description   |
| ------ | ----------------------- | ------------- |
| GET    | `/api/admin/users`      | Get all users |
| GET    | `/api/admin/search`     | Search users  |
| PUT    | `/api/admin/update/:id` | Edit any user |
| DELETE | `/api/admin/delete/:id` | Delete user   |

---

## 🧩 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/4chyuth-j/crud-application.git
cd your-repo
```

---

## 🗄️ Backend Setup

```
cd server
npm install
```

Create a `.env` file:

```
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret
CLOUD_URL=optional
```

Run server:

```
npm start
```

---

## 💻 Frontend Setup

```
cd client
npm install
npm run dev
```

---

## 🖼️ Image Upload Note

This project uses **Multer** for handling profile images. Images are stored under:

```
server/uploads/
```

You may replace it with **Cloudinary** or AWS S3 for production.

---
