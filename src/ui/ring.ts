/** The timing ring around a hiding place, and the words that burst out of it. */
import { ATTRACT, Timing } from '../data/tuning';
import { el, kick } from './dom';

const R = 74;
const NS = 'http://www.w3.org/2000/svg';
function arc(from: number, to: number, color: string, width: number, cls = ''): SVGPathElement {
    const p = document.createElementNS(NS, 'path');
    const at = (u: number) => `${100 + R * Math.sin(u * 6.2832)} ${100 - R * Math.cos(u * 6.2832)}`;
    p.setAttribute('d', `M ${at(from)} A ${R} ${R} 0 ${to - from > 0.5 ? 1 : 0} 1 ${at(to)}`);
    p.setAttribute('stroke', color);
    p.setAttribute('stroke-width', String(width));
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke-linecap', 'round');
    if (cls) p.setAttribute('class', cls);
    return p;
}

export class TimingRing {
    private root = el('div', 'ring hidden');
    private svg = document.createElementNS(NS, 'svg');
    private zone = document.createElementNS(NS, 'g');
    private hand = document.createElementNS(NS, 'g');
    private word = el('div', 'shout');
    private tip = el('div', 'ringTip', 'Tap on the gold!');
    private u = 0;
    private mid = 0;
    private lap = ATTRACT.lap;
    private good = ATTRACT.good;
    private perfect = ATTRACT.perfect;

    constructor(parent: HTMLElement) {
        this.svg.setAttribute('viewBox', '0 0 200 200');
        this.svg.append(arc(0, 0.9999, 'rgba(74, 40, 18, 0.62)', 26), arc(0, 0.9999, 'rgba(255, 250, 243, 0.32)', 17), this.zone, this.hand);
        const dot = document.createElementNS(NS, 'circle');
        dot.setAttribute('cx', '100');
        dot.setAttribute('cy', String(100 - R));
        dot.setAttribute('r', '15');
        dot.setAttribute('class', 'marker');
        this.hand.append(dot);
        this.root.append(this.svg, this.word, this.tip);
        parent.append(this.root);
    }
    open(finds: number): void {
        // the first tries are slow and wide
        const easy = finds < 2 ? 1.5 : finds < 5 ? 1.2 : 1;
        this.lap = ATTRACT.lap * (easy > 1.3 ? 1.25 : 1);
        this.good = ATTRACT.good * easy;
        this.perfect = ATTRACT.perfect * easy;
        this.u = 0;
        // never right at the start: there is always time to see it coming
        this.mid = finds === 0 ? 0.55 : 0.45 + Math.random() * 0.4;
        this.zone.replaceChildren(arc(this.mid - this.good / 2, this.mid + this.good / 2, '#6fdc7f', 17), arc(this.mid - this.perfect / 2, this.mid + this.perfect / 2, '#ffd23f', 21, 'gold'));
        this.tip.classList.toggle('hidden', finds >= 3);
        this.svg.classList.remove('gone');
        this.word.textContent = '';
        this.root.classList.remove('hidden');
        kick(this.root, 'in');
    }
    place(x: number, y: number): void {
        this.root.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
    /** Moves the marker; returns laps done. */
    update(dt: number): number {
        this.u += dt / this.lap;
        this.hand.setAttribute('transform', `rotate(${((this.u % 1) * 360).toFixed(1)} 100 100)`);
        return this.u;
    }
    judge(): Timing {
        const d = Math.abs((this.u % 1) - this.mid);
        // a thumb is a little late: a touch of grace on both sides
        return d <= this.perfect / 2 + 0.012 ? 'perfect' : d <= this.good / 2 + 0.012 ? 'good' : 'miss';
    }
    result(t: Timing): void {
        this.svg.classList.add('gone');
        this.tip.classList.add('hidden');
        if (t === 'perfect') this.shout('Purrfect!', '#ffd23f', 2);
        else if (t === 'good') this.shout('Nice!', '#8ef09c', 1);
        else this.shout('Here it comes!', '#ffffff', 0);
    }
    shout(text: string, color: string, power: number): void {
        this.word.textContent = text;
        this.word.style.color = color;
        this.word.style.fontSize = `${30 + power * 4}px`;
        kick(this.word, 'pop');
    }
    close(): void {
        this.root.classList.add('hidden');
    }
}
