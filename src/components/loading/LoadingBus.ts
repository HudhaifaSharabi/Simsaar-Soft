type LoadingEvent = "route:start" | "route:end" | "task:start" | "task:end";

type TaskPayload = { id?: string };

type EventPayloads = {
  "route:start": void;
  "route:end": void;
  "task:start": TaskPayload;
  "task:end": TaskPayload;
};

type Listener<E extends LoadingEvent> = (payload: EventPayloads[E]) => void;

type ListenerRegistry = {
  [K in LoadingEvent]: Set<Listener<K>>;
};

class LoadingBusClass {
  private listeners: ListenerRegistry = {
    "route:start": new Set(),
    "route:end": new Set(),
    "task:start": new Set(),
    "task:end": new Set(),
  };

  on<E extends LoadingEvent>(event: E, listener: Listener<E>) {
    this.listeners[event].add(listener);
    return () => this.off(event, listener);
  }

  off<E extends LoadingEvent>(event: E, listener: Listener<E>) {
    this.listeners[event].delete(listener);
  }

  private emit<E extends LoadingEvent>(event: E, payload: EventPayloads[E]) {
    this.listeners[event].forEach((listener) => listener(payload));
  }

  startRoute() {
    this.emit("route:start", undefined);
  }

  endRoute() {
    this.emit("route:end", undefined);
  }

  startTask(id?: string) {
    this.emit("task:start", { id });
  }

  endTask(id?: string) {
    this.emit("task:end", { id });
  }
}

export const LoadingBus = new LoadingBusClass();
