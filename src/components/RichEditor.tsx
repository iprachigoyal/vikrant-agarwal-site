import Image from '@tiptap/extension-image'
import Youtube from '@tiptap/extension-youtube'
import { Placeholder } from '@tiptap/extensions'
import { EditorContent, useEditor, type Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { marked } from 'marked'
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  ImagePlus,
  ImageUp,
  Italic,
  Link,
  List,
  ListOrdered,
  LoaderCircle,
  Minus,
  Redo2,
  RemoveFormatting,
  SquarePlay,
  Strikethrough,
  TextQuote,
  Underline,
  Undo2,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { uploadImage } from '../lib/media'

// The article editor: a word-processor style box with a formatting toolbar.
// It saves HTML. Articles written earlier in Markdown are converted when opened.

const looksLikeHtml = (s: string) => /^\s*</.test(s)
const toHtml = (body: string) =>
  !body.trim() ? '' : looksLikeHtml(body) ? body : marked.parse(body, { async: false, gfm: true })

type Props = {
  id?: string
  value: string
  onChange: (html: string) => void
}

export default function RichEditor({ id, value, onChange }: Props) {
  const fileRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [problem, setProblem] = useState('')
  const editorRef = useRef<Editor | null>(null)

  const insertFiles = async (editor: Editor, files: File[]) => {
    const images = files.filter((f) => f.type.startsWith('image/'))
    if (!images.length) return false
    setProblem('')
    setUploading(true)
    try {
      for (const file of images) {
        const src = await uploadImage(file)
        insertBlock(editor, { type: 'image', attrs: { src, alt: '' } })
      }
    } catch (err) {
      setProblem((err as Error).message)
    } finally {
      setUploading(false)
    }
    return true
  }

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        codeBlock: false,
        link: { openOnClick: false, autolink: true, defaultProtocol: 'https' },
      }),
      Image.configure({ HTMLAttributes: { loading: 'lazy' } }),
      Youtube.configure({ nocookie: true, modestBranding: true, width: 640, height: 360 }),
      Placeholder.configure({ placeholder: 'Write the article here…' }),
    ],
    content: toHtml(value),
    shouldRerenderOnTransaction: true,
    editorProps: {
      attributes: { class: 'prose rich-editor__content', ...(id ? { id } : {}) },
      // Pasting or dropping a picture uploads it and puts it in the article.
      handlePaste: (_view, event) => {
        const files = Array.from(event.clipboardData?.files ?? [])
        if (!files.some((f) => f.type.startsWith('image/')) || !editorRef.current) return false
        void insertFiles(editorRef.current, files)
        return true
      },
      handleDrop: (_view, event) => {
        const files = Array.from((event as DragEvent).dataTransfer?.files ?? [])
        if (!files.some((f) => f.type.startsWith('image/')) || !editorRef.current) return false
        event.preventDefault()
        void insertFiles(editorRef.current, files)
        return true
      },
    },
    onUpdate: ({ editor }) => onChange(editor.isEmpty ? '' : editor.getHTML()),
  })
  // The paste and drop handlers above reach the editor through this ref.
  useEffect(() => {
    editorRef.current = editor
  }, [editor])

  if (!editor) return null

  const setLink = () => {
    const current = editor.getAttributes('link').href as string | undefined
    const input = window.prompt('Link address (leave empty to remove the link)', current ?? 'https://')
    if (input === null) return
    const href = input.trim()
    if (!href || href === 'https://') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }
    if (editor.state.selection.empty && !editor.isActive('link')) {
      editor
        .chain()
        .focus()
        .insertContent({ type: 'text', text: href, marks: [{ type: 'link', attrs: { href } }] })
        .run()
      return
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href }).run()
  }

  const imageFromLink = () => {
    const src = window.prompt('Picture address (https://…)')?.trim()
    if (!src) return
    if (!/^https:\/\//i.test(src)) {
      setProblem('Picture links must start with https://')
      return
    }
    const alt = window.prompt('Short description of the picture (for screen readers)') ?? ''
    insertBlock(editor, { type: 'image', attrs: { src, alt: alt.trim() } })
  }

  const addVideo = () => {
    const src = window.prompt('YouTube video link')?.trim()
    if (!src) return
    // The extension checks the link and builds the privacy-friendly embed address.
    const ok = editor.can().setYoutubeVideo({ src })
    if (!ok) {
      setProblem('That does not look like a YouTube link.')
      return
    }
    setProblem('')
    editor.chain().focus().setYoutubeVideo({ src }).run()
    // Leave the cursor on a new line below the video, not on the video itself.
    editor.chain().focus().createParagraphNear().run()
  }

  const chain = () => editor.chain().focus()

  return (
    <div className="rich-editor">
      <div className="rich-editor__toolbar" role="toolbar" aria-label="Formatting">
        <Group>
          <Tool label="Undo" onClick={() => chain().undo().run()} disabled={!editor.can().undo()}>
            <Icon of={Undo2} />
          </Tool>
          <Tool label="Redo" onClick={() => chain().redo().run()} disabled={!editor.can().redo()}>
            <Icon of={Redo2} />
          </Tool>
        </Group>
        <Group>
          <Tool label="Heading" active={editor.isActive('heading', { level: 2 })} onClick={() => chain().toggleHeading({ level: 2 }).run()}>
            <Icon of={Heading2} />
          </Tool>
          <Tool label="Subheading" active={editor.isActive('heading', { level: 3 })} onClick={() => chain().toggleHeading({ level: 3 }).run()}>
            <Icon of={Heading3} />
          </Tool>
        </Group>
        <Group>
          <Tool label="Bold (Ctrl+B)" active={editor.isActive('bold')} onClick={() => chain().toggleBold().run()}>
            <Icon of={Bold} />
          </Tool>
          <Tool label="Italic (Ctrl+I)" active={editor.isActive('italic')} onClick={() => chain().toggleItalic().run()}>
            <Icon of={Italic} />
          </Tool>
          <Tool label="Underline (Ctrl+U)" active={editor.isActive('underline')} onClick={() => chain().toggleUnderline().run()}>
            <Icon of={Underline} />
          </Tool>
          <Tool label="Strikethrough" active={editor.isActive('strike')} onClick={() => chain().toggleStrike().run()}>
            <Icon of={Strikethrough} />
          </Tool>
          <Tool label="Highlight as code" active={editor.isActive('code')} onClick={() => chain().toggleCode().run()}>
            <Icon of={Code} />
          </Tool>
        </Group>
        <Group>
          <Tool label="Bullet list" active={editor.isActive('bulletList')} onClick={() => chain().toggleBulletList().run()}>
            <Icon of={List} />
          </Tool>
          <Tool label="Numbered list" active={editor.isActive('orderedList')} onClick={() => chain().toggleOrderedList().run()}>
            <Icon of={ListOrdered} />
          </Tool>
          <Tool label="Quote" active={editor.isActive('blockquote')} onClick={() => chain().toggleBlockquote().run()}>
            <Icon of={TextQuote} />
          </Tool>
          <Tool label="Divider line" onClick={() => chain().setHorizontalRule().run()}>
            <Icon of={Minus} />
          </Tool>
        </Group>
        <Group>
          <Tool label="Link" active={editor.isActive('link')} onClick={setLink}>
            <Icon of={Link} />
          </Tool>
          <Tool label={uploading ? 'Uploading picture…' : 'Upload a picture'} onClick={() => fileRef.current?.click()} disabled={uploading}>
            {uploading ? <Icon of={LoaderCircle} spin /> : <Icon of={ImageUp} />}
          </Tool>
          <Tool label="Picture from a web address" onClick={imageFromLink}>
            <Icon of={ImagePlus} />
          </Tool>
          <Tool label="YouTube video" onClick={addVideo}>
            <Icon of={SquarePlay} />
          </Tool>
        </Group>
        <Group>
          <Tool label="Clear formatting" onClick={() => chain().unsetAllMarks().clearNodes().run()}>
            <Icon of={RemoveFormatting} />
          </Tool>
        </Group>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          hidden
          multiple
          onChange={(e) => {
            const files = Array.from(e.target.files ?? [])
            e.target.value = ''
            void insertFiles(editor, files)
          }}
        />
      </div>

      <EditorContent editor={editor} className="rich-editor__frame" data-lenis-prevent />

      <p role="alert" className="form__error">
        {problem}
      </p>
    </div>
  )
}

// Put a picture in the article and leave the cursor on a new line below it,
// so the next thing typed or inserted does not replace the picture.
function insertBlock(editor: Editor, node: { type: string; attrs: Record<string, string> }) {
  editor.chain().focus().insertContent([node, { type: 'paragraph' }]).run()
}

function Icon({ of: Glyph, spin }: { of: LucideIcon; spin?: boolean }) {
  return <Glyph size={18} strokeWidth={1.75} aria-hidden="true" className={spin ? 'spin' : undefined} />
}

function Group({ children }: { children: ReactNode }) {
  return <div className="rich-editor__group">{children}</div>
}

function Tool({
  label,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string
  active?: boolean
  disabled?: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      className="rich-editor__tool"
      title={label}
      aria-label={label}
      aria-pressed={active ?? undefined}
      disabled={disabled}
      // Keep the text selection while clicking a toolbar button.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
