import { STORAGE_KEY, COMPLETED_KEY } from './constants.js'

const DEFAULT_ITEMS = [
  { id: 1, text: "朝、光を浴びる",   category: "body", createdAt: Date.now() },
  { id: 2, text: "顔を洗う",         category: "body", createdAt: Date.now() },
  { id: 3, text: "好きな音楽を聴く", category: "joy",  createdAt: Date.now() },
]

export function loadItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : DEFAULT_ITEMS
  } catch {
    return DEFAULT_ITEMS
  }
}

export function saveItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (e) {
    console.warn('[YOHAKU] Failed to save items:', e)
  }
}

export function loadCompleted() {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveCompleted(items) {
  try {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(items))
  } catch (e) {
    console.warn('[YOHAKU] Failed to save completed:', e)
  }
}
