export class DomainError extends Error {
  constructor(message: string, public readonly code: string, public readonly statusCode = 400, public readonly details?: unknown) { super(message); }
}
export class NotFoundError extends DomainError {
  constructor(entity: string, id: string) { super(`${entity} ${id} was not found`, 'NOT_FOUND', 404, { entity, id }); }
}
