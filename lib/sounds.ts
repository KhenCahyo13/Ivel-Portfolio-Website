import { assets } from './assets';

let click: HTMLAudioElement | null = null;

export const playClickSound = () => {
    click ??= new Audio(assets.sfx.mouseClick);
    click.currentTime = 0;
    // The browser may refuse to play; the click must still work.
    click.play().catch(() => {});
};
