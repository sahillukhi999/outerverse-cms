'use client'
import { useEffect, useRef } from 'react'

/** Image preview that follows the cursor over project rows. */
export function WorkPeek() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const peek = ref.current!, img = peek.querySelector('img')!
    const section = peek.closest('section')!
    const rows = Array.from(section.querySelectorAll<HTMLElement>('.t-row[data-img]'))
    const offs: (() => void)[] = []
    rows.forEach((r) => {
      const enter = () => { if (r.dataset.img) { img.src = r.dataset.img; peek.classList.add('on') } }
      const move = (e: MouseEvent) => { peek.style.left = e.clientX + 'px'; peek.style.top = e.clientY + 'px' }
      const leave = () => peek.classList.remove('on')
      r.addEventListener('mouseenter', enter); r.addEventListener('mousemove', move); r.addEventListener('mouseleave', leave)
      offs.push(() => { r.removeEventListener('mouseenter', enter); r.removeEventListener('mousemove', move); r.removeEventListener('mouseleave', leave) })
    })
    return () => offs.forEach((f) => f())
  }, [])
  return <div className="peek" ref={ref} aria-hidden="true"><img alt="" /></div>
}
