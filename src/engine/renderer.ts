import type { WorldState } from "./types";

export const WORLD_WIDTH = 480;
export const WORLD_HEIGHT = 270;

function rect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    color: string
) {
    ctx.fillStyle = color;
    ctx.fillRect(
        Math.round(x),
        Math.round(y),
        Math.round(w),
        Math.round(h)
    );
}

function drawTree(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
) {
    // Tree trunk
    rect(ctx, x - 2, y - 5, 4, 13, "#805332");

    // Pixelated tree foliage
    rect(ctx, x - 8, y - 17, 16, 8, "#245b43");
    rect(ctx, x - 6, y - 23, 12, 8, "#32845a");
    rect(ctx, x - 4, y - 27, 8, 6, "#48a36c");

    // Foliage highlihghts
    rect(ctx, x - 5, y - 21, 4, 4, "#70c58a")
}

function drawHouse(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
) {
    rect(ctx, x - 12, y - 16, 24, 21, "#c99b68");
    rect(ctx, x - 15, y - 21, 30, 7, "#754a43");
    rect(ctx, x - 10, y - 27, 20, 6, "#965e50");

    // Door and window
    rect(ctx, x - 3, y - 5, 7, 10, "#604331");
    rect(ctx, x + 6, y - 10, 4, 5, "#f5d77b");
}

function drawIsland(
    ctx: CanvasRenderingContext2D,
    world: WorldState
) {
    const { terrain } = world;

    // Soil silhouette
    ctx.fillStyle = "#73533c"
    ctx.beginPath();

    terrain.points.forEach((point, index) => {
        if (index === 0) {
            ctx.moveTo(point.x, point.y);
        } else {
            ctx.lineTo(point.x, point.y);
        }
    });

    ctx.closePath();
    ctx.fill();

    // Grass surface
    rect(
        ctx,
        terrain.left,
        terrain.surface - 10,
        terrain.right - terrain.left,
        15,
        "#4c9c63"
    );

    // Grass highlight
    rect(
        ctx,
        terrain.left + 8,
        terrain.surface - 13,
        terrain.right - terrain.left - 16,
        5,
        "#74be77"
    )
}

export function renderWorld(
    ctx: CanvasRenderingContext2D,
    world: WorldState,
    time: number
) {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    // Sky
    const sky =
        world.weather === "sunny"
            ? "#91c8e8"
            : world.weather === "cloudy"
                ? "#829db8"
                : "#566b87";

    rect(ctx, 0, 0, WORLD_WIDTH, WORLD_HEIGHT, sky);

    // Animated clouds
    ctx.fillStyle = "#e7f1f5";

    for (let i = 0; i < 3; i++) {
        const x = ((i * 175 + time * 5) % 580) - 60;
        const y = 35 + i * 17;

        rect(ctx, x, y, 55, 10, "#e7f1f5");
        rect(ctx, x + 10, y - 7, 30, 10, "#e7f1f5");
    }

    drawIsland(ctx, world);

    // Deterministic tree positions
    const sortedObjects = [...world.objects].sort(
        (a, b) => a.y - b.y
    );

    for (const object of sortedObjects) {
        if (object.type === "tree") {
            drawTree(ctx, object.x, object.y);
        }

        if (object.type === "house") {
            drawHouse(ctx, object.x, object.y);
        }

    }

    // Magical streak lights
    if (world.lanternsGlowing) {
        const glow = Math.sin(time * 3) > 0 ? "#ffe38a" : "#ffbe55";

        rect(ctx, 192, 108, 5, 5, glow);
        rect(ctx, 290, 105, 5, 5, glow);
    }

    if (world.avatarActive) {
        const offset = Math.round(Math.sin(time * 2) * 5);

        rect(ctx, 238 + offset, 115, 6, 8, "#355a91");
        rect(ctx, 239 + offset, 110, 4, 5, "#f1bd90");
    }
}