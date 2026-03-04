import { Hono } from "hono";
import ProductController from "./product.controller.js";

const productRoute = new Hono()

productRoute.get("/", ProductController.getData)
productRoute.get("/:id", ProductController.getOne)
productRoute.post("/", ProductController.create)
productRoute.put("/:id", ProductController.update)
productRoute.delete("/:id", ProductController.delete)

export {productRoute}