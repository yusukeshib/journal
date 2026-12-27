import { satteri } from '@astrojs/markdown-satteri'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import { defineHastPlugin } from 'satteri'

// Wrap images that have alt text in a <figure> and render the alt text as a
// <figcaption> below the image.
const imageCaptions = defineHastPlugin({
  name: 'image-captions',
  element: {
    filter: ['img'],
    visit(node, ctx) {
      const { alt } = node.properties
      if (typeof alt !== 'string' || alt.trim() === '') return
      ctx.wrapNode(node, {
        type: 'element',
        tagName: 'figure',
        properties: {},
        children: [
          {
            type: 'element',
            tagName: 'figcaption',
            properties: {},
            children: [{ type: 'text', value: alt }],
          },
        ],
      })
    },
  },
})

export default defineConfig({
  site: 'https://yusukeshib.dev',
  markdown: {
    processor: satteri({ hastPlugins: [imageCaptions] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
