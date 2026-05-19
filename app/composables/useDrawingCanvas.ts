export function useDrawingCanvas() {
  const canvasRef = ref<HTMLCanvasElement | null>(null)
  const strokes = ref<any[]>([])
  const colsUsed = ref(new Set<string>())
  const currentColor = ref('#ef4444')
  const brushSize = ref(4)
  const texture = ref<'normal' | 'spray' | 'chalk'>('normal')
  const tool = ref<'pen' | 'eraser'>('pen')

  let ctx: CanvasRenderingContext2D | null = null
  let drawing = false
  let currentStroke: any = null
  let lx = 0, ly = 0, lt = 0
  let scrollHandler: (() => void) | null = null
  let visibilityHandler: (() => void) | null = null

  function initCanvas(canvas: HTMLCanvasElement) {
    canvasRef.value = canvas
    ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Restore canvas after scroll (some mobile browsers discard canvas on scroll)
    scrollHandler = () => { if (strokes.value.length > 0) redraw() }
    visibilityHandler = () => { if (document.visibilityState === 'visible' && strokes.value.length > 0) redraw() }
    window.addEventListener('scroll', scrollHandler, { passive: true })
    document.addEventListener('visibilitychange', visibilityHandler)
  }

  function destroyCanvas() {
    if (scrollHandler) window.removeEventListener('scroll', scrollHandler)
    if (visibilityHandler) document.removeEventListener('visibilitychange', visibilityHandler)
  }

  function getPoint(e: MouseEvent | TouchEvent): { x: number; y: number } {
    const rect = canvasRef.value!.getBoundingClientRect()
    const scaleX = canvasRef.value!.width / rect.width
    const scaleY = canvasRef.value!.height / rect.height
    const source = 'touches' in e ? (e as TouchEvent).touches[0] : (e as MouseEvent)
    return {
      x: (source.clientX - rect.left) * scaleX,
      y: (source.clientY - rect.top) * scaleY,
    }
  }

  function onDown(e: MouseEvent | TouchEvent) {
    e.preventDefault()
    drawing = true
    const p = getPoint(e)
    lx = p.x; ly = p.y; lt = Date.now()
    currentStroke = {
      pts: [{ x: p.x, y: p.y, pr: 1 }],
      col: tool.value === 'eraser' ? '#fff' : currentColor.value,
      szs: [brushSize.value]
    }
    if (ctx) {
      ctx.beginPath()
      ctx.arc(p.x, p.y, brushSize.value / 2, 0, Math.PI * 2)
      ctx.fillStyle = tool.value === 'eraser' ? '#fff' : currentColor.value
      ctx.fill()
    }
  }

  function onMove(e: MouseEvent | TouchEvent) {
    if (!drawing || !ctx) return
    e.preventDefault()
    const p = getPoint(e)
    const now = Date.now()
    const dt = Math.max(now - lt, 1)
    const dx = p.x - lx, dy = p.y - ly
    const v = Math.sqrt(dx * dx + dy * dy) / dt
    const pr = Math.max(0.4, Math.min(1.6, 1 - v * 1.8))
    const ds = tool.value === 'eraser' ? brushSize.value * 4 : brushSize.value * pr

    if (texture.value === 'spray') {
      ctx.globalAlpha = 0.6
      for (let i = 0; i < 8; i++) {
        ctx.beginPath()
        ctx.arc(p.x + (Math.random() - .5) * 20, p.y + (Math.random() - .5) * 20, Math.random() * 2, 0, Math.PI * 2)
        ctx.fillStyle = currentColor.value
        ctx.fill()
      }
      ctx.globalAlpha = 1
    } else if (texture.value === 'chalk') {
      ctx.globalAlpha = 0.7
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.moveTo(lx + (Math.random() - .5) * 3, ly + (Math.random() - .5) * 3)
        ctx.lineTo(p.x + (Math.random() - .5) * 3, p.y + (Math.random() - .5) * 3)
        ctx.strokeStyle = currentColor.value
        ctx.lineWidth = ds
        ctx.lineCap = 'round'
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    } else {
      ctx.beginPath()
      ctx.moveTo(lx, ly)
      ctx.lineTo(p.x, p.y)
      ctx.strokeStyle = tool.value === 'eraser' ? '#fff' : currentColor.value
      ctx.lineWidth = ds
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.stroke()
    }

    if (currentStroke) {
      currentStroke.pts.push({ x: p.x, y: p.y, pr })
      currentStroke.szs.push(ds)
    }
    if (tool.value !== 'eraser') colsUsed.value.add(currentColor.value)
    lx = p.x; ly = p.y; lt = now
  }

  function onUp() {
    if (!drawing) return
    drawing = false
    if (currentStroke && currentStroke.pts.length > 0) strokes.value.push(currentStroke)
    currentStroke = null
  }

  function undoLast() {
    if (!strokes.value.length || !ctx || !canvasRef.value) return
    strokes.value.pop()
    redraw()
  }

  function clearCanvas() {
    if (!ctx || !canvasRef.value) return
    strokes.value = []
    colsUsed.value = new Set([currentColor.value])
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  }

  function redraw() {
    if (!ctx || !canvasRef.value) return
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvasRef.value.width, canvasRef.value.height)
    strokes.value.forEach(s => {
      if (s.pts.length < 2) return
      ctx!.lineCap = 'round'
      ctx!.lineJoin = 'round'
      for (let i = 1; i < s.pts.length; i++) {
        ctx!.beginPath()
        ctx!.moveTo(s.pts[i - 1].x, s.pts[i - 1].y)
        ctx!.lineTo(s.pts[i].x, s.pts[i].y)
        ctx!.strokeStyle = s.col
        ctx!.lineWidth = s.szs[i] || brushSize.value
        ctx!.stroke()
      }
    })
  }

  function getCanvasBase64(): string {
    return canvasRef.value?.toDataURL('image/png') ?? ''
  }

  return {
    canvasRef, strokes, colsUsed, currentColor, brushSize, texture, tool,
    initCanvas, destroyCanvas, onDown, onMove, onUp, undoLast, clearCanvas, getCanvasBase64
  }
}
