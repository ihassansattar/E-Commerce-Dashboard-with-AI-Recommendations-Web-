import { z } from 'zod'

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  price: z.number(),
  image: z.string(),
  created_at: z.string(),
})

export const CreateProductSchema = ProductSchema.omit({ id: true, created_at: true })

export type Product = z.infer<typeof ProductSchema>
