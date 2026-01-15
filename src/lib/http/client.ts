import axios from "axios"

export const http = axios.create({
  baseURL: "", // 브라우저에선 same-origin (/api ...)
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
  },
})
