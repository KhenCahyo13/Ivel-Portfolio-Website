// Dinoyo, Lowokwaru, Kota Malang
export const CENTER = { lat: -7.9415, lon: 112.6075 };
export const ZOOM = 15;
export const TILE_SIZE = 256;

// Web Mercator: position of CENTER expressed in tile units
const latRad = (CENTER.lat * Math.PI) / 180;
const centerX = ((CENTER.lon + 180) / 360) * 2 ** ZOOM;
const centerY = ((1 - Math.asinh(Math.tan(latRad)) / Math.PI) / 2) * 2 ** ZOOM;

// 5x5 tiles around the center, enough to fill the card at any width
const OFFSETS = [-2, -1, 0, 1, 2];
export const TILES = OFFSETS.flatMap((dy) =>
    OFFSETS.map((dx) => {
        const x = Math.floor(centerX) + dx;
        const y = Math.floor(centerY) + dy;

        return {
            key: `${x}-${y}`,
            src: `https://tile.openstreetmap.org/${ZOOM}/${x}/${y}.png`,
            left: (x - centerX) * TILE_SIZE,
            top: (y - centerY) * TILE_SIZE,
        };
    })
);
