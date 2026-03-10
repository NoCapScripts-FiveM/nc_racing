import axios from "axios"

export async function fetchNui<T = unknown>(
  event: string,
  data: unknown = {}
): Promise<T | null> {
  try {
    const res = await axios.post<T>(`https://nc_racing/${event}`, data)

    return res.data
  } catch (err) {
    console.error("NUI Error:", err)
    return null
  }
}