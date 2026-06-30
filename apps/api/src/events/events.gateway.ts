

import {
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';

import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class EventsGateway {
  @WebSocketServer()
  server!: Server;

  incidentCreated(data: unknown) {
    this.server.emit('incident.created', data);
  }

  incidentUpdated(data: unknown) {
    this.server.emit('incident.updated', data);
  }

  incidentAssigned(data: unknown) {
    this.server.emit('incident.assigned', data);
  }

  incidentResolved(data: unknown) {
    this.server.emit('incident.resolved', data);
  }
}