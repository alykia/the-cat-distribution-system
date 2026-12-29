export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', ...kids: (Node | string | null | undefined | false)[]): HTMLElementTagNameMap[K] {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    for (const k of kids) if (k) e.append(k);
    return e;
}
export function button(cls: string, act: () => void, ...kids: (Node | string | null | undefined | false)[]): HTMLButtonElement {
    const b = el('button', cls, ...kids);
    b.type = 'button';
    b.addEventListener('click', (e) => {
        e.stopPropagation();
        act();
    });
    return b;
}
const PATHS: Record<string, string> = {
    coin: '<circle cx="12" cy="12" r="10.5" fill="#f5a800"/><circle cx="12" cy="11.2" r="9.6" fill="#ffcf3f"/><circle cx="12" cy="11.2" r="7" fill="#ffb81c"/><path d="M12 15.2c-2.2 0-3.6-1-3.6-2.2 0-1.3 1.7-2.9 3.6-2.9s3.6 1.6 3.6 2.9c0 1.2-1.4 2.2-3.6 2.2z" fill="#fff3c4"/><g fill="#fff3c4"><circle cx="8.3" cy="9.6" r="1.25"/><circle cx="10.8" cy="7.8" r="1.35"/><circle cx="13.5" cy="7.8" r="1.35"/><circle cx="15.8" cy="9.6" r="1.25"/></g>',
    paw: '<g fill="currentColor"><path d="M12 21c-3.6 0-6-1.4-6-3.6C6 14.8 9 12 12 12s6 2.8 6 5.4C18 19.6 15.6 21 12 21z"/><ellipse cx="4.7" cy="11" rx="2.1" ry="2.8"/><ellipse cx="9" cy="6.3" rx="2.2" ry="3"/><ellipse cx="15" cy="6.3" rx="2.2" ry="3"/><ellipse cx="19.3" cy="11" rx="2.1" ry="2.8"/></g>',
    close: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
    gear: '<path d="M12 2.5l1.3 2.8 2.9-.9 1.1 2.8 3 .5-.3 3L22 12l-2 1.3.3 3-3 .5-1.1 2.8-2.9-.9L12 21.5l-1.3-2.8-2.9.9-1.1-2.8-3-.5.3-3L2 12l2-1.3-.3-3 3-.5 1.1-2.8 2.9.9z" fill="currentColor"/><circle cx="12" cy="12" r="3.4" fill="var(--paper)"/>',
    lock: '<path d="M7.5 11V8a4.5 4.5 0 019 0v3" fill="none" stroke="currentColor" stroke-width="2.8"/><rect x="4.5" y="10.5" width="15" height="10.5" rx="3" fill="currentColor"/>',
    turn: '<path d="M19 12a7 7 0 11-2.3-5.2" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M20.5 3v6h-6z" fill="currentColor"/>',
    check: '<path d="M5 12.5l5 5L19.5 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    up: '<path d="M12 3l8 9h-4.5v8h-7v-8H4z" fill="currentColor"/>',
    home: '<path d="M12 3L2.5 11.5H5.5V20h5v-5.5h3V20h5v-8.5h3z" fill="currentColor"/>',
};
export function icon(name: keyof typeof PATHS | string, cls = ''): HTMLElement {
    const s = el('span', `icon ${cls}`);
    s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${PATHS[name]}</svg>`;
    return s;
}
export const money = (text: string, cls = ''): HTMLElement => el('span', `money ${cls}`, icon('coin'), text);
/** Restarts a CSS animation class. */
export function kick(e: HTMLElement, cls: string): void {
    e.classList.remove(cls);
    void e.offsetWidth;
    e.classList.add(cls);
}
