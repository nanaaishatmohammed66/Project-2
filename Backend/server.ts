// Backend server for thrift happens online shop
// Import

import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import express, { response, type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import ClothesItems from "./models/clothesItems";
import clothesItems from "./models/clothesItems";

//Constants Varible
const server: Express = express();
const port: Number = 3000;
const { MONGO_URI } = process.env;

//Middleware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

// Connect to DB and start the server
if (!MONGO_URI) {
  throw new Error("Mongo URI is not found in .env file");
}

console.log("MONGO_URI =", MONGO_URI);

mongoose

  .connect(MONGO_URI)
  .then(() =>
    server.listen(port, () => {
      console.log(`Connected to DB\nServer is listing on port ${port}`);
    }),
  )
  .catch((error) => console.log(error));

//Routes
//
server.get("/", (request, response) => {
  response.send("server is Live");
});

//Get data api route
server.get("/data", async (request, response) => {
  try {
    const data = await ClothesItems.find();
    response.status(200).send(data);
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

//POST route to add a clothing item to the DB

server.post("/data", async (request, response) => {
  const {
    id,
    name,
    image,
    fit,
    category,
    size,
    color,
    description,
    price,
    quantity,
    itemQuantity,
  } = request.body;

  const newArticle = new ClothesItems({
    id,
    name,
    image,
    fit,
    category,
    size,
    color,
    description,
    price,
    quantity,
    itemQuantity,
  });

  try {
    await newArticle.save();
    response.status(201).send({
      message: `The new item with id ${id} has been added successfully`,
    });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

//DELETE route to delete  one clothes article by id
server.delete("/data/:id", async (request, response) => {
  const id = Number(request.params); // because params will convert id to a string, we have to reconvert to a number
  // to abide  by the  model schema
  try {
    await clothesItems.findOneAndDelete({ id });
    response
      .status(201)
      .send({ message: `item with id ${id} has been succesfully deleted ` });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

//PATCH ROUTE to edit one clothes article by id
server.patch("/data/:id", async (request, response) => {
  const id = Number(request.params.id);
  const  clothesArticle = request.body
  try {
    await clothesItems.findOneAndUpdate({ id }, {...clothesArticle });
    response.status(201).send({message: `Item with ${id} has been updated succesfully`})
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});
