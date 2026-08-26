import { useEffect } from 'react'

function isBlockedShortcut(e) {
  const key = e.key?.toLowerCase()
  if (e.key === 'F12') return true
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c', 'k'].includes(key)) return true
  if ((e.ctrlKey || e.metaKey) && ['u', 's'].includes(key)) return true
  return false
}

export default function ProtectInspect() {
  useEffect(() => {
    const block = (e) => {
      e.preventDefault()
      e.stopPropagation()
      return false
    }

    const onKeyDown = (e) => {
      if (isBlockedShortcut(e)) block(e)
    }

    const onDragStart = (e) => {
      if (e.target?.closest?.('input, textarea, a[href^="mailto:"]')) return
      block(e)
    }

    document.addEventListener('contextmenu', block, { capture: true })
    document.addEventListener('keydown', onKeyDown, { capture: true })
    document.addEventListener('dragstart', onDragStart, { capture: true })
    document.body.classList.add('protect-inspect')

    return () => {
      document.removeEventListener('contextmenu', block, { capture: true })
      document.removeEventListener('keydown', onKeyDown, { capture: true })
      document.removeEventListener('dragstart', onDragStart, { capture: true })
      document.body.classList.remove('protect-inspect')
    }
  }, [])

  return null
}
