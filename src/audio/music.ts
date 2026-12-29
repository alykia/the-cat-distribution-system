/** Purrcel Post's songs, one per kind of place, fading into each other. */
const SONG: Record<string, string> = { home: 'garden', meadow: 'garden', manor: 'gothic' };
const LOUD = 0.26;

export class Music {
    private tracks = new Map<string, HTMLAudioElement>();
    private now = '';
    muted = false;
    private started = false;

    start(): void {
        this.started = true;
        this.play(this.now || 'home');
    }
    play(place: string): void {
        this.now = place;
        const song = SONG[place];
        if (!this.started || !song || this.tracks.has(song)) return;
        const a = new Audio(`${import.meta.env.BASE_URL}music/${song}.mp3`);
        a.loop = true;
        a.volume = 0;
        this.tracks.set(song, a);
        void a.play().catch(() => this.tracks.delete(song));
    }
    update(dt: number, hidden: boolean): void {
        for (const [song, a] of this.tracks) {
            const want = !this.muted && !hidden && SONG[this.now] === song ? LOUD : 0;
            a.volume = Math.max(0, Math.min(1, a.volume + Math.sign(want - a.volume) * Math.min(Math.abs(want - a.volume), dt * 0.22)));
            if (a.volume < 0.005 && want === 0 && !a.paused) a.pause();
            else if (want > 0 && a.paused) void a.play().catch(() => {});
        }
    }
    hush(): void {
        for (const a of this.tracks.values()) a.pause();
    }
}
