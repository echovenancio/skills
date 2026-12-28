// Pass this expression to page.evaluate(code, selector) to measure SVGs without changing the page.
(async (selector = 'figure svg') => {
  await document.fonts.ready
  const warnings = []
  let figures = 0
  let labels = 0
  const tolerance = 1 // CSS pixel to allow for rounding

  const frames = [...document.querySelectorAll(selector)].filter(el => el instanceof SVGSVGElement)
  for (const [index, svg] of frames.entries()) {
    if (svg.closest('defs, clipPath, mask, marker, pattern, symbol')) continue
    if (svg.checkVisibility && !svg.checkVisibility({opacityProperty: true, visibilityProperty: true})) continue
    const frame = svg.getBoundingClientRect()
    if (!frame.width || !frame.height) continue
    figures++
    const figure = svg.id || svg.closest('figure')?.id || index + 1
    const boxes = []
    for (const text of svg.querySelectorAll('text')) {
      if (text.closest('defs, clipPath, mask, marker, pattern, symbol')) continue
      if (text.closest(selector) !== svg) continue
      if (text.checkVisibility && !text.checkVisibility({opacityProperty: true, visibilityProperty: true})) continue
      const label = text.textContent.trim().replace(/\s+/g, ' ')
      const r = text.getBoundingClientRect()
      if (!label || !r.width || !r.height) continue
      labels++
      if (r.left < frame.left - tolerance || r.right > frame.right + tolerance ||
          r.top < frame.top - tolerance || r.bottom > frame.bottom + tolerance) {
        warnings.push({ figure, type: 'outside frame', text: label })
      }
      boxes.push({ label, r })
    }
    boxes.sort((a, b) => a.r.left - b.r.left)
    for (let i = 0; i < boxes.length; i++) {
      const a = boxes[i]
      for (let j = i + 1; j < boxes.length; j++) {
        const b = boxes[j]
        if (b.r.left >= a.r.right - tolerance) break
        const height = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top)
        if (height > tolerance) {
          warnings.push({ figure, type: 'possible overlap', texts: [a.label, b.label] })
        }
      }
    }
  }
  return { figures, labels, warnings }
})
