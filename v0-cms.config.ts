import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    designs: defineCollection({
      label: 'Purse designs',
      body: false,
      schema: z.object({
        title: z.string(),
        description: z.string(),
        image: fields.image(),
        imageAlt: z.string(),
        tag: z.string(),
        published: z.boolean(),
      }),
    }),
  },
})
