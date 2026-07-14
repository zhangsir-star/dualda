const OWNER_PREVIEW_PARAM = 'owner-preview'
const OWNER_PREVIEW_STORAGE_KEY = 'alda-owner-preview-token'
const OWNER_PREVIEW_TOKEN_HASH = '0fe74b057531ea718e733a27ce93cdf1a6d572b43e17121492ebb43184a398a7'

const CHINA_TIME_ZONES = new Set([
  'Asia/Shanghai',
  'Asia/Chongqing',
  'Asia/Harbin',
  'Asia/Urumqi',
  'Asia/Kashgar',
  'Asia/Hong_Kong',
  'Asia/Macau',
])

export function isRestrictedVisitor({ languages = [], timeZone = '' } = {}) {
  const usesChinese = languages.some(language => /^zh(?:-|$)/i.test(language))
  const usesChinaTimeZone = CHINA_TIME_ZONES.has(timeZone)

  return usesChinese || usesChinaTimeZone
}

async function sha256(value) {
  const bytes = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', bytes)

  return Array.from(new Uint8Array(digest))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')
}

export async function isValidOwnerToken(token) {
  if (!token || token === 'off') return false

  try {
    return await sha256(token) === OWNER_PREVIEW_TOKEN_HASH
  } catch {
    return false
  }
}

function getStoredOwnerToken() {
  try {
    return window.localStorage.getItem(OWNER_PREVIEW_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

function setStoredOwnerToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(OWNER_PREVIEW_STORAGE_KEY, token)
    } else {
      window.localStorage.removeItem(OWNER_PREVIEW_STORAGE_KEY)
    }
  } catch {
    // Continue without persistence when storage is unavailable.
  }
}

function removePreviewParameter(url) {
  if (!url.searchParams.has(OWNER_PREVIEW_PARAM)) return

  url.searchParams.delete(OWNER_PREVIEW_PARAM)
  const cleanUrl = `${url.pathname}${url.search}${url.hash}`

  try {
    window.history.replaceState({}, '', cleanUrl)
  } catch {
    // Some local file previews do not allow history replacement.
  }
}

function isLocalPreview() {
  return window.location.protocol === 'file:' || [
    'localhost',
    '127.0.0.1',
    '::1',
  ].includes(window.location.hostname)
}

function getVisitorSignals() {
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language].filter(Boolean)

  let timeZone = ''
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    timeZone = ''
  }

  return { languages, timeZone }
}

export async function shouldShowMaintenance() {
  const url = new URL(window.location.href)
  const previewToken = url.searchParams.get(OWNER_PREVIEW_PARAM) || ''

  if (previewToken === 'off') {
    setStoredOwnerToken('')
    removePreviewParameter(url)
  } else if (await isValidOwnerToken(previewToken)) {
    setStoredOwnerToken(previewToken)
    removePreviewParameter(url)
    return false
  }

  const storedToken = getStoredOwnerToken()
  if (await isValidOwnerToken(storedToken)) return false
  if (isLocalPreview()) return false

  return isRestrictedVisitor(getVisitorSignals())
}
