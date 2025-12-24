# SafeVault

## Overview
SafeVault is a secure vault application designed for storing and sharing confidential data. It consists of a backend service and a frontend application, both of which are built using modern technologies.

## Backend Setup
The backend is located in the `safevault-backend` directory and is built using Node.js with the following key components:

- **Node.js**: The backend is developed using Node.js, and the main entry point is `app.mjs`.
- **Prisma**: An ORM for database management, with commands for generating client code and migrating the database.
- **Dependencies**: The backend relies on several packages, including:
  - `@prisma/client`: For database interactions.
  - `bcrypt`: For password hashing.
  - `cors`: For enabling Cross-Origin Resource Sharing.

### Installation
1. Navigate to the backend directory:
	```bash
	cd safevault-backend
    
	```
2. Install dependencies:
	```bash
	npm install
	```
3. Set up the database:
	- Configure your database connection in `prisma/schema.prisma`.
	- Run migrations:
	  ```bash
	  npm run migrate
	  ```
4. Start the development server:
	```bash
	NODE_EXTRA_CA_CERTS=~/certs/aiven-ca.pem npm run dev
	```

## Frontend Setup
The frontend is located in the `safevault-frontend` directory and is built using React and Vite:

- **React**: A JavaScript library for building user interfaces.
- **Vite**: A build tool that provides a fast development environment.
- **Dependencies**: The frontend relies on several packages, including:
  - `react`: For building UI components.
  - `react-router-dom`: For routing.
  - `tailwindcss`: For styling.

### Installation
1. Navigate to the frontend directory:
	```bash
	cd safevault-frontend
	```
2. Install dependencies:
	```bash
	npm install
	```
3. Start the development server:
	```bash
	npm run dev
	```

## Conclusion
This README provides a comprehensive guide to setting up both the backend and frontend of the SafeVault application. Follow the instructions carefully to ensure a smooth development experience.
Assumptions:
1. It is assumed that the user that owns the vault items can view their contents at any given time given that they are logged in.
2. The database has been seeded using faker.js and doesn't contain data representing any real-world scenario.
