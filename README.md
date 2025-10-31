# 🛍️ NestCommerce

A modular and scalable **backend for an online store**, built with **NestJS**, **TypeScript**, and **PostgreSQL** using **TypeORM**.  
This project is designed for high flexibility, clean architecture, and future scalability.

---

## 🚀 Features

- **Authentication**
  - Login via **mobile number + OTP**
  - Login via **username + password**
  - **JWT** authentication with access & refresh tokens
  - Secure password storage with **bcrypt**
- **Role-Based Access Control (RBAC)**
  - Dynamic, extensible system with infinite role and permission levels
  - Fully integrated guard-based access control
- **Product & Order Management**
  - Complete CRUD for products
  - Dynamic shopping cart
  - Multi-step order process with real-time status tracking
- **Chat & Support**
  - Real-time communication with **Socket.io**
- **User Profile**
  - Modular profile system
  - Multiple user addresses, easily selectable during checkout
- **Media Management**
  - Independent media module with **S3 storage** support
- **API Documentation**
  - Auto-generated Swagger documentation
- **Validation**
  - Input validation with **class-validator**

---

## 🧩 Technologies

- **NestJS**
- **TypeScript**
- **PostgreSQL**
- **TypeORM**
- **Socket.io**
- **Swagger**
- **AWS S3**
- **JWT & Bcrypt**
- **Class-Validator**

---

## 🔐 Security Highlights

- Passwords hashed using `bcrypt`
- Token-based authentication (JWT)
- Guards for route-level access control
- Input validation and sanitization

---

Run the following command to initialize:
npm run seed

---

Author: Hossein Ouadarn
Email: Hossein.oudaran@gmail.com
