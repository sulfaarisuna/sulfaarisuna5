import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import 'dotenv/config'
import { productRoute } from './product/product.route.js'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.route("/product", productRoute)

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
