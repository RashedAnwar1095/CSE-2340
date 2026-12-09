export const LANGUAGES = ['JavaScript', 'Python', 'Java', 'C', 'C++', 'SQL', 'HTML', 'CSS', 'Bash', 'Other']

const FENCE = /^```([^\n]*)\n([\s\S]*)\n```\s*$/
const URL_LINE = /^https?:\/\/\S+$/i

export function isSafeUrl(value) {
  try {
    const parsed = new URL((value || '').trim())
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch (error) {
    return false
  }
}

export function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch (error) {
    return url
  }
}

export function encodeCode(language, code) {
  return '```' + language + '\n' + code.replace(/\s+$/, '') + '\n```'
}

export function encodeResource(url, description) {
  const text = description.trim()
  return url.trim() + (text ? '\n\n' + text : '')
}

export function parseContent(content) {
  const raw = (content || '').trim()
  const fenced = raw.match(FENCE)
  if (fenced) {
    return { kind: 'code', language: fenced[1].trim() || 'Other', code: fenced[2], url: '', description: '', text: '' }
  }
  const lines = raw.split('\n')
  const first = lines[0].trim()
  if (URL_LINE.test(first) && isSafeUrl(first)) {
    return { kind: 'resource', language: '', code: '', url: first, description: lines.slice(1).join('\n').trim(), text: '' }
  }
  return { kind: 'note', language: '', code: '', url: '', description: '', text: raw }
}

export function kindOf(note) {
  return parseContent(note.content).kind
}
