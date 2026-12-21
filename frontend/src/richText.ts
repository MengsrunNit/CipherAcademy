import { generateHTML, Node, type JSONContent } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import { TableKit } from '@tiptap/extension-table'

const figure = Node.create({
  name: 'figure',
  group: 'block',
  atom: true,
  draggable: true,
  addAttributes() {
    return {
      src: { default: '' }, alt: { default: '' }, caption: { default: '' },
      size: { default: 100 }, align: { default: 'center' }
    }
  },
  parseHTML() {
    return [{
      tag: 'img[src]',
      getAttrs: el => ({
        src: el.getAttribute('src'), alt: el.getAttribute('alt') || '',
        caption: el.getAttribute('title') || ''
      })
    }]
  },
  renderHTML({ node }) {
    const { src, alt, caption, size, align } = node.attrs
    return ['figure', { 'data-size': size, 'data-align': align },
      ['img', { src, alt }], ['figcaption', {}, String(caption)]]
  }
})

export const extensions = [
  StarterKit.configure({ link: { openOnClick: false, defaultProtocol: 'https' } }),
  TableKit, figure
]

export function renderDocument(body: JSONContent) {
  return generateHTML(body, extensions)
}
