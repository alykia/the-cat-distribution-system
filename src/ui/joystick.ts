/** Walking: a stick that appears under the thumb wherever it lands, or the keyboard. */
import { el } from './dom';
const REACH = 52;

export class Joystick {
    x = 0;
    y = 0;
    /** A short press that never became a drag. */
    onTap: (x: number, y: number) => void = () => {};
    onAction: () => void = () => {};
    onBack: () => void = () => {};
    used = false;
    private id = -1;
    private sx = 0;
    private sy = 0;
    private at = 0;
    private far = 0;
    private keys = new Set<string>();
    private base = el('div', 'stick hidden', el('div', 'knob'));

    constructor(area: HTMLElement, parent: HTMLElement) {
        parent.append(this.base);
        area.addEventListener('pointerdown', (e) => {
            if (this.id !== -1) return;
            this.id = e.pointerId;
            area.setPointerCapture(e.pointerId);
            this.sx = e.clientX;
            this.sy = e.clientY;
            this.at = performance.now();
            this.far = 0;
        });
        area.addEventListener('pointermove', (e) => {
            if (e.pointerId !== this.id) return;
            let dx = e.clientX - this.sx;
            let dy = e.clientY - this.sy;
            const d = Math.hypot(dx, dy);
            this.far = Math.max(this.far, d);
            if (this.far < 8) return;
            if (d > REACH) {
                // the stick is dragged along, so turning back answers at once
                this.sx += dx * (1 - REACH / d);
                this.sy += dy * (1 - REACH / d);
                dx *= REACH / d;
                dy *= REACH / d;
            }
            this.x = dx / REACH;
            this.y = dy / REACH;
            this.used = true;
            this.base.classList.remove('hidden');
            this.base.style.transform = `translate(${this.sx}px, ${this.sy}px)`;
            (this.base.firstChild as HTMLElement).style.transform = `translate(${dx}px, ${dy}px)`;
        });
        const end = (e: PointerEvent) => {
            if (e.pointerId !== this.id) return;
            if (e.type === 'pointerup' && this.far < 8 && performance.now() - this.at < 450) this.onTap(e.clientX, e.clientY);
            this.release();
        };
        area.addEventListener('pointerup', end);
        area.addEventListener('pointercancel', end);
        window.addEventListener('keydown', (e) => {
            if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
            const k = e.key.toLowerCase();
            if (k === ' ' || k === 'e' || k === 'enter') {
                // a focused button keeps its own Enter and Space
                if (document.activeElement instanceof HTMLButtonElement && k !== 'e') document.activeElement.blur();
                e.preventDefault();
                this.onAction();
            } else if (k === 'escape') this.onBack();
            else this.keys.add(k);
        });
        window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
        window.addEventListener('blur', () => {
            this.keys.clear();
            this.release();
        });
    }
    release(): void {
        this.id = -1;
        this.x = this.y = 0;
        this.base.classList.add('hidden');
    }
    /** Direction on the screen, length 0 to 1. */
    read(): { x: number; y: number } {
        const on = (...k: string[]) => (k.some((n) => this.keys.has(n)) ? 1 : 0);
        const kx = on('d', 'arrowright') - on('a', 'q', 'arrowleft');
        const ky = on('s', 'arrowdown') - on('w', 'z', 'arrowup');
        if (kx || ky) {
            this.used = true;
            const l = Math.hypot(kx, ky);
            return { x: kx / l, y: ky / l };
        }
        const l = Math.hypot(this.x, this.y);
        return l < 0.14 ? { x: 0, y: 0 } : { x: this.x, y: this.y };
    }
}
