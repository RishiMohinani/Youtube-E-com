// Input validation and small security helpers shared by the routes.

const AVATAR_HOSTS = new Set([
    'i.pinimg.com', 'img.freepik.com', 'img.magnific.com', 'th.bing.com', 'pbs.twimg.com', 'm.media-amazon.com',
    'static.vecteezy.com', 'padletuploads.blob.core.windows.net', 'www.educake.co.uk', 'mdbcdn.b-cdn.net',
    'yt3.ggpht.com',
])

const str = (v, min, max) => typeof v === 'string' && v.trim().length >= min && v.trim().length <= max

const valid = {
    name: (v) => str(v, 1, 50),
    email: (v) => typeof v === 'string' && v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    phone: (v) => /^\d{10}$/.test(String(v ?? '')),
    gender: (v) => v === 'Male' || v === 'Female',
    newPassword: (v) => typeof v === 'string' && v.length >= 8 && v.length <= 128,
    // avatars are only ever picked from the built-in list, so only those hosts are accepted
    avatar: (v) => {
        try {
            const u = new URL(v)
            return u.protocol === 'https:' && AVATAR_HOSTS.has(u.hostname)
        } catch { return false }
    },
    text: str,
}

const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

module.exports = { valid, escapeHtml }
