import { ObjectId } from "mongodb";
import { getDb } from "../confing/db.js";

export default class ProductService {
  static async getCollection() {
    const db = await getDb();
    return db.collection("products");
  }
  static async getData() {
    const collection = await this.getCollection();
    const data = await collection.find().toArray();
    return data;
  }
  static async getOne(id) {
    try {
      const collection = await this.getCollection();
      const data = await collection.findOne({
        _id: new ObjectId(id),
      });
      return data;
    } catch (error) {
      throw error;
    }
  }
  static async create(data) {
    try {
      const newData = {
        _id: new ObjectId(),
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const collection = await this.getCollection();
      await collection.insertOne(newData);
      return newData;
    } catch (error) {
      throw error;
    }
  }
  static async update(id, data) {
    try {
      const collection = await this.getCollection();
      const find = await collection.findOne({ _id: new ObjectId(id) });
      if (!find) throw "Product tidak ditemukan";

      const updateDate = {
        ...data,
        updatedAt: new Date(),
      };
      await collection.updateOne(
        { _id: new ObjectId(id) },
        {
          $set: updateDate
        }
      );
      return {
        ...find,
        ...updateDate,
      };
    } catch (error) {
      throw error;
    }
  }
  static async delete (id) {
    try {
      const collection = await this.getCollection()
      const find = await collection.findOne({_id:new ObjectId(id)})
      if(!find) throw "Product tidak ditemukan"
      await collection.deleteOne({_id:new ObjectId(id)})
      return find
    } catch (error) {
      throw error
    }
  }
}
