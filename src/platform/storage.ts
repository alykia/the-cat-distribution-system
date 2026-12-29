/** The browser's side of saving. On Horizon this file is replaced (PlayerVariables, on the server); nothing else is. */
import type { SaveStore } from '../core/game';

const KEY = 'cat-distribution-system.v1';

export function browserStore(): SaveStore {
    let memory: string | null = null;
    return {
        read() {
            try {
                return localStorage.getItem(KEY);
            } catch {
                return memory;
            }
        },
        write(text) {
            memory = text;
            try {
                localStorage.setItem(KEY, text);
            } catch {
                // private mode or full: the session still plays
            }
        },
        setAside(text) {
            try {
                localStorage.setItem(`${KEY}.unreadable`, text);
            } catch {
                // nothing more to do
            }
        },
    };
}
