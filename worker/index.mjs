import starterIds from './posts.mjs'

const idPattern = /^[a-z0-9-]{1,48}$/i
const avatarPattern = /^(?:default-[0-6]|data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2})$/
const visitorPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin')
    const headers = {
      'Access-Control-Allow-Origin': env.SITE_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Nola-Visitor',
      'Cache-Control': 'no-store',
      'Vary': 'Origin'
    }
    const json = (payload, status = 200) => Response.json(payload, { status, headers })
    if (origin && origin !== env.SITE_ORIGIN) return json({ error: 'Origin not allowed' }, 403)
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })

    const route = new URL(request.url).pathname.match(/^\/posts\/([a-z0-9-]+)(?:\/(comments|likes))?$/)
    if (!route || !Object.hasOwn(starterIds, route[1])) return json({ error: 'Post not found' }, 404)
    const [, post, section] = route
    const visitor = request.headers.get('X-Nola-Visitor') ?? ''
    const db = env.DB
    const findTarget = async target => {
      if (starterIds[post].includes(target)) return { id: target, parent: null }
      if (typeof target !== 'string' || !idPattern.test(target)) return null
      return db.prepare('SELECT id, parent FROM comments WHERE post = ? AND id = ?').bind(post, target).first()
    }

    try {
      if (!section && request.method === 'GET') {
        const [comments, likes] = await db.batch([
          db.prepare('SELECT id, parent, body, avatar FROM comments WHERE post = ? ORDER BY created, id').bind(post),
          db.prepare('SELECT target, COUNT(*) AS count, MAX(visitor = ?) AS mine FROM likes WHERE post = ? GROUP BY target').bind(visitor, post)
        ])
        return json({ comments: comments.results, likes: Object.fromEntries(likes.results.map(row => [row.target, { count: row.count, mine: Boolean(row.mine) }])) })
      }

      if (!visitorPattern.test(visitor)) return json({ error: 'A visitor ID is required' }, 400)
      if (section === 'comments' && request.method === 'POST') {
        const data = await readBody(request)
        const body = typeof data?.body === 'string' ? data.body.trim() : ''
        if (!body || body.length > 280 || typeof data?.id !== 'string' || !visitorPattern.test(data.id)) {
          return json({ error: 'Enter a comment between 1 and 280 characters' }, 400)
        }
        const avatar = data.avatar ?? null
        if (avatar !== null && (typeof avatar !== 'string' || avatar.length > 16000 || !avatarPattern.test(avatar))) {
          return json({ error: 'Invalid avatar' }, 400)
        }
        let parent = null
        if (data.parent != null) {
          const target = await findTarget(data.parent)
          if (!target || target.parent) return json({ error: 'Comment not found' }, 404)
          parent = target.id
        }
        await db.prepare('INSERT OR IGNORE INTO comments (post, id, parent, body, created, avatar) VALUES (?, ?, ?, ?, ?, ?)')
          .bind(post, data.id, parent, body, Date.now(), avatar).run()
        return json({ ok: true }, 201)
      }
      if (section === 'likes' && request.method === 'PUT') {
        const data = await readBody(request)
        if (typeof data?.liked !== 'boolean' || (data.target !== 'post' && !await findTarget(data.target))) {
          return json({ error: 'Invalid like target' }, 400)
        }
        const sql = data.liked ? 'INSERT OR IGNORE INTO likes (post, target, visitor) VALUES (?, ?, ?)'
          : 'DELETE FROM likes WHERE post = ? AND target = ? AND visitor = ?'
        await db.prepare(sql).bind(post, data.target, visitor).run()
        return json({ ok: true })
      }
      return json({ error: 'Method not allowed' }, 405)
    } catch (error) {
      if (error instanceof SyntaxError || error instanceof RangeError) return json({ error: 'Invalid request body' }, 400)
      console.error(error)
      return json({ error: 'Discussion temporarily unavailable' }, 503)
    }
  }
}

async function readBody(request) {
  const reader = request.body?.getReader()
  if (!reader) throw new SyntaxError('Missing request body')
  const decoder = new TextDecoder()
  let text = ''
  let size = 0
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > 20000) {
      await reader.cancel()
      throw new RangeError('Request body too large')
    }
    text += decoder.decode(value, { stream: true })
  }
  return JSON.parse(text + decoder.decode())
}
