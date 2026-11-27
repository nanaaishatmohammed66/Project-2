Thrift Happens - Project 2
Overview
Thrift Happens is a full-stack thrift store application built with:

React
TypeScript
Express
MongoDB
Mongoose
Axios
The application allows users to:

View clothing items
Add items to a shopping cart
Add new inventory items
Edit existing inventory items
Delete inventory items
Store product data in MongoDB


Project structure

- `Backend/` – Express + TypeScript API and Mongoose model (port 3000)
- `Frontend/` – Vite + React + TypeScript app

## 1. Configure MongoDB

1. Create a free cluster on MongoDB Atlas and a database user.
2. Allow your IP address under Network Access.
3. Copy your connection string from Atlas (Connect > Drivers).
4. In the `Backend` folder, copy `.env.example` to `.env` and fill it in:


MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
PORT=3000


2. Seed the original 50 products

The original catalogue is in `Frontend/src/data/data.json`. In MongoDB Compass (or Atlas > Browse Collections), connect to your database, create the products collection, and import `data.json` into it. You should end up with 50 documents with ids 1 to 50.

3. Install dependencies
cd Backend
npm install
cd ../Frontend
npm install
```

//4. Start both servers (two terminals)

Backend:

```
cd Backend
npm run dev
```

Frontend:

```
cd Frontend
npm run dev
```

Open the frontend URL shown in the terminal (usually http://localhost:5173).

## API endpoints

- `GET /data` – return all products
- `POST /data` – create a product
- `PATCH /data/:id` – update a product by numeric id
- `DELETE /data/:id` – delete a product by numeric id