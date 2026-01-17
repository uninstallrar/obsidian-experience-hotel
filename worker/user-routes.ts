import { Hono } from "hono";
import type { Env } from './core-utils';
import { RoomEntity, ServiceEntity, ContactMessageEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/test', (c) => c.json({ success: true, data: { name: 'Aurum Stay API' }}));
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