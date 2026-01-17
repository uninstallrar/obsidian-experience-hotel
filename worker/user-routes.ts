import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity, ChatBoardEntity, RoomEntity, ServiceEntity, ContactMessageEntity } from "./entities";
import { ok, bad, notFound, isStr } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/test', (c) => c.json({ success: true, data: { name: 'Aurum Stay API' }}));
  // --- EXISTING ROUTES (Preserved) ---
  app.get('/api/users', async (c) => {
    await UserEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await UserEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/users', async (c) => {
    const { name } = (await c.req.json()) as { name?: string };
    if (!name?.trim()) return bad(c, 'name required');
    return ok(c, await UserEntity.create(c.env, { id: crypto.randomUUID(), name: name.trim() }));
  });
  app.get('/api/chats', async (c) => {
    await ChatBoardEntity.ensureSeed(c.env);
    const cq = c.req.query('cursor');
    const lq = c.req.query('limit');
    const page = await ChatBoardEntity.list(c.env, cq ?? null, lq ? Math.max(1, (Number(lq) | 0)) : undefined);
    return ok(c, page);
  });
  app.post('/api/chats', async (c) => {
    const { title } = (await c.req.json()) as { title?: string };
    if (!title?.trim()) return bad(c, 'title required');
    const created = await ChatBoardEntity.create(c.env, { id: crypto.randomUUID(), title: title.trim(), messages: [] });
    return ok(c, { id: created.id, title: created.title });
  });
  app.get('/api/chats/:chatId/messages', async (c) => {
    const chat = new ChatBoardEntity(c.env, c.req.param('chatId'));
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.listMessages());
  });
  app.post('/api/chats/:chatId/messages', async (c) => {
    const chatId = c.req.param('chatId');
    const { userId, text } = (await c.req.json()) as { userId?: string; text?: string };
    if (!isStr(userId) || !text?.trim()) return bad(c, 'userId and text required');
    const chat = new ChatBoardEntity(c.env, chatId);
    if (!await chat.exists()) return notFound(c, 'chat not found');
    return ok(c, await chat.sendMessage(userId, text.trim()));
  });
  app.delete('/api/users/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await UserEntity.delete(c.env, c.req.param('id')) }));
  app.delete('/api/chats/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await ChatBoardEntity.delete(c.env, c.req.param('id')) }));
  // --- NEW AURUM STAY ROUTES ---
  // ROOMS
  app.get('/api/rooms', async (c) => {
    await RoomEntity.ensureSeed(c.env);
    const page = await RoomEntity.list(c.env, null, 50); // Fetch all for now
    return ok(c, page);
  });
  app.get('/api/rooms/:id', async (c) => {
    const room = new RoomEntity(c.env, c.req.param('id'));
    if (!await room.exists()) return notFound(c, 'Room not found');
    return ok(c, await room.getState());
  });
  // SERVICES
  app.get('/api/services', async (c) => {
    await ServiceEntity.ensureSeed(c.env);
    const page = await ServiceEntity.list(c.env, null, 50);
    return ok(c, page);
  });
  // CONTACT
  app.post('/api/contact', async (c) => {
    const body = await c.req.json() as { name?: string; email?: string; message?: string; subject?: string };
    if (!body.name?.trim() || !body.email?.trim() || !body.message?.trim()) {
      return bad(c, 'Name, email, and message are required');
    }
    const msg = await ContactMessageEntity.create(c.env, {
      id: crypto.randomUUID(),
      name: body.name.trim(),
      email: body.email.trim(),
      subject: body.subject?.trim(),
      message: body.message.trim(),
      createdAt: Date.now()
    });
    return ok(c, { success: true, id: msg.id });
  });
}