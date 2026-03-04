import {z} from "zod"

export const productSchema = z.object({
    name: z.string().min(1, "Name harus diisi dengan benar"),
    harga: z.number().positive().min(0),
    stok: z.number().positive().min(0),
    kategori: z.string().min(1, "KAtegori harus diisi"),
})