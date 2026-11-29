// Line alignment for the selected lines (paragraphs and headings): right, center, left, justified.
import { useEditorState, type Editor } from '@tiptap/react'
import { AlignCenter, AlignJustify, AlignLeft, AlignRight, Check, type LucideIcon } from 'lucide-react'
import { t, type Key } from '../lib/i18n'
import { MenuItem } from '../ui/Popover'

export type Align = 'right' | 'center' | 'left' | 'justify'

export const ALIGNS: { value: Align; label: Key; icon: LucideIcon }[] = [
  { value: 'right', label: 'alignRight', icon: AlignRight },
  { value: 'center', label: 'alignCenter', icon: AlignCenter },
  { value: 'left', label: 'alignLeft', icon: AlignLeft },
  { value: 'justify', label: 'alignJustify', icon: AlignJustify },
]

/** The alignment set on the selected lines (null: each line follows its own direction). */
export function activeAlign(e: Editor): Align | null {
  return ALIGNS.find((a) => e.isActive({ textAlign: a.value }))?.value ?? null
}

export function AlignMenu({ editor, onDone }: { editor: Editor; onDone?: () => void }) {
  const current = useEditorState({ editor, selector: ({ editor: e }) => activeAlign(e) })
  return (
    <div className="menu align-menu" role="menu">
      {ALIGNS.map((a) => (
        <MenuItem
          key={a.value}
          icon={<a.icon size={16} />}
          label={t(a.label)}
          trailing={current === a.value ? <Check size={15} className="menu-check" /> : undefined}
          onClick={() => {
            // The alignment already set is taken off again: the line follows its direction
            const chain = editor.chain().focus()
            if (current === a.value) chain.unsetTextAlign().run()
            else chain.setTextAlign(a.value).run()
            onDone?.()
          }}
        />
      ))}
    </div>
  )
}
