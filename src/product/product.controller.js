import ProductService from "./product.service.js";
import { productSchema } from "./product.schema.js";

export default class ProductController {
  static async getData(c) {
    try {
      const data = await ProductService.getData();
      return c.json({
        message: "ok",
        data,
      });
    } catch (error) {
      throw error;
    }
  }
  static async getOne(c) {
    try {
      const { id } = c.req.param();
      const data = await ProductService.getOne(id);
      if (!data) return c.json({ message: "Data tidak ditemukan" }, 404);
      return c.json({
        message: "ok",
        data,
      });
    } catch (error) {
      throw error;
    }
  }
  static async create(c) {
    try {
      const body = await c.req.json();
      const validate = productSchema.parse(body);
      const newItem = await ProductService.create(validate);
      return c.json({
        message:"Product berhasil dibuat",
        data:newItem
      },201);
    } catch (error) {
      throw error;
    }
  }
  static async update(c) {
    try {
      const {id} = c.req.param()
      const body = await c.req.json()
      const validate = productSchema.partial().safeParse(body)
      if(!validate.success){
        return c.json({
          message:validate.error.issues.map(m=>({lokasi:m.path[0], error:m.message}))
        }, 400)
      }
      if(!Object.keys(validate).length) return c.json({message:"minimal ada satu data yang di update"}, 400)
      const data = await ProductService.update(id, validate.data)
    return c,json({message:"Data berhasil di update", data})
    } catch (error) {
      throw error
    }
  }
  static async delete(c){
    try {
      const {id} = c.req.param()
      const item = await ProductService.delete(id)
      return c.json({
        message:"Product berhasil di hapus",
        data:item
      })
    } catch (error) {
      throw error
    }
  }
}
