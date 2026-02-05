type Listener = (id: string) => void;

class DropdownManager {
  private listeners: Set<Listener> = new Set();

  open(id: string) {
    this.listeners.forEach(listener => listener(id));
  }

  subscribe(callback: Listener) {
    this.listeners.add(callback);

    // Return proper React-compatible cleanup function
    return () => {
      this.listeners.delete(callback);
    };
  }
}

export const dropdownManager = new DropdownManager();
