// Только локальная учебная имитация backend. Это не production-auth.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { WebSocketServer, WebSocket } from 'ws';

const fixture = JSON.parse(await readFile(new URL('./courses.json', import.meta.url), 'utf8'));
let courses = structuredClone(fixture);
const sessions = new Map();
let eventNumber = 0;
const allowedOrigin = /^http:\/\/127\.0\.0\.1:(3000|5173|5174)$/;
const cookie = (token, maxAge = 120) => `session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
const sessionToken = (req) => /(?:^|;\s*)session=([^;]+)/.exec(req.headers.cookie || '')?.[1];
const findSession = (req) => sessions.get(sessionToken(req));

async function body(req) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 16384) throw new Error('Body too large');
  }
  return raw ? JSON.parse(raw) : {};
}

function json(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(value));
}

function authorize(req, res, roles, requireCsrf = false) {
  const session = findSession(req);
  if (!session || session.accessUntil <= Date.now()) {
    json(res, 401, { error: 'unauthorized' }); return null;
  }
  if (roles && !roles.includes(session.role)) {
    json(res, 403, { error: 'forbidden' }); return null;
  }
  if (requireCsrf && req.headers['x-csrf-token'] !== session.csrf) {
    json(res, 403, { error: 'csrf' }); return null;
  }
  return session;
}

function broadcast(event) {
  for (const client of ws.clients) {
    if (client.readyState === WebSocket.OPEN && client.subscribed) client.send(JSON.stringify(event));
  }
}

function changeCourse(id, title, step = 1) {
  const item = courses.find((item) => item.id === id);
  if (!item) return null;
  item.title = title;
  item.version += step;
  return { eventId: `event-${++eventNumber}`, type: 'course.updated', entityId: id,
    version: item.version, title: item.title };
}

const server = http.createServer(async (req, res) => {
  try {
    const origin = req.headers.origin;
    if (origin) {
      if (!allowedOrigin.test(origin)) return json(res, 403, { error: 'origin' });
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-CSRF-Token');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
    }
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    const url = new URL(req.url, 'http://127.0.0.1:3001');
    const path = url.pathname;
    const delay = Math.min(2000, Math.max(0, Number(url.searchParams.get('delay')) || 0));
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    if (url.searchParams.get('mode') === 'error') return json(res, 500, { error: 'forced_error' });

    if (path === '/health') return json(res, 200, { ok: true });
    if (path === '/courses' && req.method === 'GET') {
      if (url.searchParams.get('mode') === 'empty') return json(res, 200, []);
      if (url.searchParams.get('mode') === 'invalid') {
        return json(res, 200, JSON.parse(await readFile(new URL('./invalid-courses.json', import.meta.url), 'utf8')));
      }
      const query = (url.searchParams.get('q') || '').toLowerCase();
      return json(res, 200, courses.filter((item) => item.title.toLowerCase().includes(query)));
    }
    if (path === '/auth/login' && req.method === 'POST') {
      const { role } = await body(req);
      if (!['viewer', 'editor', 'admin'].includes(role)) return json(res, 400, { error: 'role' });
      sessions.delete(sessionToken(req));
      const token = randomUUID();
      const session = { role, csrf: randomUUID(), accessUntil: Date.now() + 15000, refreshUntil: Date.now() + 120000 };
      sessions.set(token, session);
      res.setHeader('Set-Cookie', cookie(token));
      return json(res, 200, { role, csrf: session.csrf });
    }
    if (path === '/auth/refresh' && req.method === 'POST') {
      const old = findSession(req);
      if (!old || old.refreshUntil <= Date.now()) return json(res, 401, { error: 'refresh_expired' });
      sessions.delete(sessionToken(req));
      const token = randomUUID();
      sessions.set(token, { ...old, accessUntil: Date.now() + 15000 });
      res.setHeader('Set-Cookie', cookie(token));
      return json(res, 200, { role: old.role, csrf: old.csrf });
    }
    if (path === '/auth/logout' && req.method === 'POST') {
      sessions.delete(sessionToken(req)); res.setHeader('Set-Cookie', cookie('', 0));
      return json(res, 200, { ok: true });
    }
    if (path === '/auth/me') {
      const session = authorize(req, res);
      if (session) return json(res, 200, { role: session.role, csrf: session.csrf });
      return;
    }
    if (path === '/protected/reports') {
      if (authorize(req, res, ['admin'])) return json(res, 200, { total: courses.length });
      return;
    }
    const match = /^\/(protected\/)?courses\/([^/]+)$/.exec(path);
    if (match) {
      if (match[1] && !authorize(req, res, ['editor', 'admin'], req.method === 'PATCH')) return;
      const item = courses.find((item) => item.id === match[2]);
      if (!item) return json(res, 404, { error: 'not_found' });
      if (req.method === 'GET') return json(res, 200, item);
      if (req.method === 'PATCH') {
        const data = await body(req);
        if (typeof data.title !== 'string' || !data.title.trim() || data.title.trim().length > 80) {
          return json(res, 422, { error: 'title', message: 'Название: 1–80 символов после trim' });
        }
        const event = changeCourse(item.id, data.title.trim());
        broadcast(event); return json(res, 200, item);
      }
    }
    // Управление фикстурами доступно только на локальном стенде; не часть реального API.
    if (path === '/admin/reset' && req.method === 'POST') {
      courses = structuredClone(fixture); sessions.clear(); eventNumber = 0;
      return json(res, 200, { ok: true });
    }
    if (path === '/events' && req.method === 'POST') {
      const { scenario = 'normal' } = await body(req);
      if (scenario === 'disconnect') {
        for (const client of ws.clients) client.close(1012, 'training restart');
      } else if (scenario === 'malformed') {
        for (const client of ws.clients) if (client.readyState === WebSocket.OPEN && client.subscribed) client.send('{broken');
      } else if (['normal', 'duplicate', 'stale', 'gap'].includes(scenario)) {
        const current = courses[0];
        if (scenario === 'stale') {
          broadcast({ eventId: `event-${++eventNumber}`, type: 'course.updated', entityId: current.id,
            version: Math.max(0, current.version - 1), title: 'Устаревшее название' });
        } else {
          const event = changeCourse(current.id, `React revision ${current.version + 1}`, scenario === 'gap' ? 2 : 1);
          broadcast(event);
          if (scenario === 'duplicate') broadcast(event);
        }
      } else return json(res, 400, { error: 'scenario' });
      return json(res, 200, { ok: true, scenario });
    }
    return json(res, 404, { error: 'not_found' });
  } catch {
    if (!res.headersSent) json(res, 400, { error: 'invalid_request' });
    else res.end();
  }
});

const ws = new WebSocketServer({ server, path: '/ws', maxPayload: 16384 });
ws.on('connection', (client, req) => {
  if (req.headers.origin && !allowedOrigin.test(req.headers.origin)) return client.close(1008, 'origin');
  client.subscribed = false;
  client.on('message', (raw) => {
    try {
      const command = JSON.parse(raw.toString());
      if (command.type === 'subscribe' && command.topic === 'courses') client.subscribed = true;
      else if (command.type === 'unsubscribe') client.subscribed = false;
      else return client.send(JSON.stringify({ type: 'error', message: 'unknown_command' }));
      client.send(JSON.stringify({ type: 'ack', subscribed: client.subscribed }));
    } catch { client.send(JSON.stringify({ type: 'error', message: 'invalid_json' })); }
  });
});

server.listen(3001, '127.0.0.1', () => console.log('Middle stand: http://127.0.0.1:3001 · ws://127.0.0.1:3001/ws'));
