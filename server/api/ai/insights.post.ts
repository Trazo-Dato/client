import { getGroupInsights } from '../../utils/gemini'

export default defineEventHandler(async (event) => {
  const { groupSummary } = await readBody(event)
  const insights = await getGroupInsights(groupSummary ?? [])
  return insights
})
