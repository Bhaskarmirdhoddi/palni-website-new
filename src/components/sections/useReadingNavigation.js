import { useLayoutEffect, useRef } from 'react'

export default function useReadingNavigation(items) {
  const navRef = useRef(null)

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const links = new Map([...nav.querySelectorAll('a[href^="#"]')].map(link => [link.getAttribute('href'), link]))
    const entries = items.flatMap(({ id }) => {
      const target = document.getElementById(id)
      const link = links.get(`#${id}`)
      if (!target || !link) return []
      return [{ link, heading: target.querySelector(':scope > h2') ?? target }]
    })
    if (!entries.length) return

    const header = document.querySelector('.hdr')
    const list = nav.querySelector('ul')
    let frame = 0
    let activeLink

    function update() {
      frame = 0
      const readingLine = (header?.getBoundingClientRect().bottom ?? 0) + 72
      let nextLink = entries[0].link
      for (const { link, heading } of entries) {
        if (heading.getBoundingClientRect().top > readingLine) break
        nextLink = link
      }
      if (nextLink === activeLink) return

      activeLink?.removeAttribute('aria-current')
      nextLink.setAttribute('aria-current', 'location')
      activeLink = nextLink

      if (list && list.scrollHeight > list.clientHeight) {
        const linkBounds = nextLink.getBoundingClientRect()
        const listBounds = list.getBoundingClientRect()
        if (linkBounds.top < listBounds.top) list.scrollTop += linkBounds.top - listBounds.top
        if (linkBounds.bottom > listBounds.bottom) list.scrollTop += linkBounds.bottom - listBounds.bottom
      }
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(document.body)
    update()

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      observer.disconnect()
      cancelAnimationFrame(frame)
      activeLink?.removeAttribute('aria-current')
    }
  }, [items])

  return navRef
}
