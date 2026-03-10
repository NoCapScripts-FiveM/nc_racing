import axios from "axios"
import type { FetchNuiResponse } from "../types/data"

export async function fetchDebug<T = unknown>(
  event: string,
  data: unknown = {},
  debug = true
): Promise<FetchNuiResponse<T> | null> {
  const isFiveM = !!(window as any).GetParentResourceName
  const resourceName = isFiveM
    ? (window as any).GetParentResourceName()
    : "nc_racing"

  const url = isFiveM
    ? `https://${resourceName}/${event}`
    : `/mock/${event}`

  if (debug) console.log(`[NUI Debug] Request -> Event: ${event}`, data)

  try {
    const res = await axios.post<FetchNuiResponse<T>>(url, data)

    if (debug) console.log(`[NUI Debug] Response <- Event: ${event}`, res.data)

    return res.data
  } catch (err) {
    console.error(`[NUI Debug] Error -> Event: ${event}`, err)
    return null
  }
}