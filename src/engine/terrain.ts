import { createRandom, hashString } from "./random";

export interface Terrain {
    left: number;
    right: number;
    top: number;
    bottom: number;
    surface: number;
    points: { x: number; y: number}[]
}

export function generateTerrain(
    username: string,
    level: number
): Terrain {
    const random = createRandom(
        hashString(username.toLowerCase() + ":terrain")
    );

    const width = 180 + (level - 1) * 18;
    const left = Math.round(240 - width / 2);
    const right = Math.round(240 + width / 2);

    const surface = 150;
    const depth = 35 + level * 5;
    const bottom = surface + depth;

    const segments = 8;
    const points: Terrain["points"] = [
        { x: left, y: surface },
        { x: right, y: surface },
    ];

    for (let i = 1; i < segments; i++) {
        const progress = i / segments;

        const x = right - progress * width;
        const taper = Math.sin(progress * Math.PI);

        const y =
            surface +
            depth * taper +
            (random() - 0.5) * 12;

        points.push({
            x: Math.round(x),
            y: Math.round(y),
        });
    }

    return {
        left,
        right,
        top: surface,
        bottom,
        surface,
        points,
    }
}