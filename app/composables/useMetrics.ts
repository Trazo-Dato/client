import type { DrawingMetrics } from '~/types'

export function useMetrics() {
  function calcMetrics(
    strokes: any[],
    canvasWidth: number,
    canvasHeight: number,
    colsUsed: Set<string>
  ): DrawingMetrics {
    if (!strokes.length) return { presion: 0, espacio: 0, cromatica: 0, fluidez: 0, cierre: 0 }

    const allPrs = strokes.flatMap(s => s.pts.map((p: any) => p.pr as number))
    const avgPr = allPrs.reduce((a, b) => a + b, 0) / allPrs.length
    const vPr = Math.sqrt(allPrs.reduce((a, v) => a + (v - avgPr) ** 2, 0) / allPrs.length)
    const presion = Math.min(100, Math.max(15, Math.round(avgPr * 58 + vPr * 90)))

    const gs = 20
    const occupied = new Set<string>()
    strokes.forEach(s => s.pts.forEach((p: any) => {
      const gx = Math.floor(p.x / (canvasWidth / gs))
      const gy = Math.floor(p.y / (canvasHeight / gs))
      occupied.add(`${gx},${gy}`)
    }))
    const espacio = Math.round(occupied.size / (gs * gs) * 100)

    const cromatica = Math.min(100, Math.round((colsUsed.size / 12) * 100))

    const longStrokes = strokes.filter(s => s.pts.length > 20).length
    const fluidez = Math.min(100, Math.round((longStrokes / strokes.length) * 100 + 20))

    const closedCount = strokes.filter(s => {
      if (s.pts.length < 8) return false
      const dx = s.pts[0].x - s.pts[s.pts.length - 1].x
      const dy = s.pts[0].y - s.pts[s.pts.length - 1].y
      const distThreshold = Math.max(canvasWidth, canvasHeight) * 0.08
      return Math.sqrt(dx * dx + dy * dy) < distThreshold
    }).length
    const cierre = Math.min(100, Math.round((closedCount / strokes.length) * 100))

    return { presion, espacio, cromatica, fluidez, cierre }
  }

  function getLevelInfo(score: number) {
    if (score < 35) return { label: 'Explorador Inicial', color: '#3b82f6', bg: '#dbeafe', code: 'inicial' }
    if (score < 68) return { label: 'Creador en Proceso', color: '#d97706', bg: '#fef3c7', code: 'proceso' }
    return { label: 'Maestro del Trazo', color: '#059669', bg: '#d1fae5', code: 'logrado' }
  }

  return { calcMetrics, getLevelInfo }
}
