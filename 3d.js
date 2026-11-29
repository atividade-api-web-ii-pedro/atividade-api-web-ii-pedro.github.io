/**
 * 3d.js
 * Mecânica exclusiva do fundo de partículas 3D com Three.js.
 */
(() => {
    if (typeof THREE === "undefined") return;

    const canvas = document.getElementById("bg-particles");
    if (!canvas) return;

    // Garante posicionamento fixo de fundo mesmo antes ou sem CSS em cache
    Object.assign(canvas.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        zIndex: "0",
        pointerEvents: "none",
        display: "block",
    });

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isCompactViewport = window.innerWidth < 640;

    // Cena, câmera e renderizador transparente sobre o fundo Material 3
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        52,
        window.innerWidth / window.innerHeight,
        0.1,
        120
    );
    camera.position.z = 26;

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: "low-power",
        });
    } catch {
        return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearColor(0x000000, 0);

    // Converte qualquer cor CSS (hex, rgb, oklch) para THREE.Color via canvas 2D
    const colorProbe = document.createElement("canvas");
    colorProbe.width = 1;
    colorProbe.height = 1;
    const probeCtx = colorProbe.getContext("2d", { willReadFrequently: true });

    function readCssColor(varName, fallbackHex) {
        const raw = getComputedStyle(document.body).getPropertyValue(varName).trim();
        if (!raw || !probeCtx) return new THREE.Color(fallbackHex);

        probeCtx.clearRect(0, 0, 1, 1);
        probeCtx.fillStyle = fallbackHex;
        probeCtx.fillStyle = raw;
        probeCtx.fillRect(0, 0, 1, 1);
        const [r, g, b] = probeCtx.getImageData(0, 0, 1, 1).data;
        return new THREE.Color(r / 255, g / 255, b / 255);
    }

    // Textura circular suave para partículas sem bordas quadradas
    function createCircleTexture() {
        const size = 64;
        const sprite = document.createElement("canvas");
        sprite.width = size;
        sprite.height = size;
        const ctx = sprite.getContext("2d");

        const half = size / 2;
        const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.55, "rgba(255, 255, 255, 0.85)");
        gradient.addColorStop(0.82, "rgba(255, 255, 255, 0.2)");
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, size, size);

        const texture = new THREE.CanvasTexture(sprite);
        texture.needsUpdate = true;
        return texture;
    }

    const particleTexture = createCircleTexture();

    // Constrói uma camada de partículas distribuídas em volume 3D
    function createParticleLayer({ count, spreadX, spreadY, spreadZ, size, opacity, color }) {
        const positions = new Float32Array(count * 3);
        const basePositions = new Float32Array(count * 3);
        const phases = new Float32Array(count);

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            const x = (Math.random() - 0.5) * spreadX;
            const y = (Math.random() - 0.5) * spreadY;
            const z = (Math.random() - 0.5) * spreadZ;

            positions[i3] = x;
            positions[i3 + 1] = y;
            positions[i3 + 2] = z;

            basePositions[i3] = x;
            basePositions[i3 + 1] = y;
            basePositions[i3 + 2] = z;

            phases[i] = Math.random() * Math.PI * 2;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            color,
            size,
            map: particleTexture,
            transparent: true,
            opacity,
            depthWrite: false,
            sizeAttenuation: true,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        return { points, geometry, material, basePositions, phases, count };
    }

    // Duas camadas para profundidade espacial sutil
    const primaryLayer = createParticleLayer({
        count: isCompactViewport ? 80 : 150,
        spreadX: 46,
        spreadY: 34,
        spreadZ: 24,
        size: 0.42,
        opacity: 0.46,
        color: readCssColor("--md-sys-color-primary", "#2E5EAA"),
    });

    const ambientLayer = createParticleLayer({
        count: isCompactViewport ? 120 : 230,
        spreadX: 54,
        spreadY: 40,
        spreadZ: 30,
        size: 0.24,
        opacity: 0.34,
        color: readCssColor("--md-sys-color-outline", "#74777F"),
    });

    // Sincroniza suavemente as cores das partículas com as variáveis CSS do tema ativo
    let targetPrimaryColor = primaryLayer.material.color.clone();
    let targetAmbientColor = ambientLayer.material.color.clone();

    function syncThemeColors() {
        targetPrimaryColor = readCssColor("--md-sys-color-primary", "#2E5EAA");
        targetAmbientColor = readCssColor("--md-sys-color-outline", "#74777F");

        const isDark =
            document.body.classList.contains("tema-escuro") ||
            document.body.dataset.tema === "escuro";

        primaryLayer.material.opacity = isDark ? 0.52 : 0.44;
        ambientLayer.material.opacity = isDark ? 0.36 : 0.3;

        if (reducedMotionQuery.matches) {
            primaryLayer.material.color.copy(targetPrimaryColor);
            ambientLayer.material.color.copy(targetAmbientColor);
            renderer.render(scene, camera);
        }
    }

    syncThemeColors();

    const themeObserver = new MutationObserver(() => {
        requestAnimationFrame(syncThemeColors);
    });
    themeObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["class", "data-tema"],
    });

    // Paralaxe suave com o ponteiro
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

    window.addEventListener(
        "pointermove",
        (event) => {
            pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
            pointer.targetY = -(event.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
    );

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight, false);

        if (reducedMotionQuery.matches) {
            renderer.render(scene, camera);
        }
    });

    let animationFrameId = null;
    let lastTimestamp = 0;
    let elapsed = 0;

    function animateLayer(layer, time, driftAmplitude, speed) {
        const attr = layer.geometry.attributes.position;
        const arr = attr.array;
        const base = layer.basePositions;
        const phases = layer.phases;

        for (let i = 0; i < layer.count; i++) {
            const i3 = i * 3;
            const phase = phases[i];
            arr[i3] = base[i3] + Math.cos(time * speed + phase) * driftAmplitude;
            arr[i3 + 1] = base[i3 + 1] + Math.sin(time * speed * 1.15 + phase) * driftAmplitude;
        }
        attr.needsUpdate = true;
    }

    function renderFrame(timestamp) {
        if (lastTimestamp === 0) lastTimestamp = timestamp;
        const delta = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
        lastTimestamp = timestamp;
        elapsed += delta;

        // Transição suave das cores ao trocar de tema
        primaryLayer.material.color.lerp(targetPrimaryColor, 0.08);
        ambientLayer.material.color.lerp(targetAmbientColor, 0.08);

        // Deriva orgânica lenta nas partículas
        animateLayer(primaryLayer, elapsed, 0.42, 0.28);
        animateLayer(ambientLayer, elapsed, 0.28, 0.2);

        primaryLayer.points.rotation.y = elapsed * 0.022;
        primaryLayer.points.rotation.x = Math.sin(elapsed * 0.09) * 0.04;

        ambientLayer.points.rotation.y = -elapsed * 0.014;
        ambientLayer.points.rotation.z = Math.cos(elapsed * 0.07) * 0.03;

        // Paralaxe amortecida da câmera
        pointer.currentX += (pointer.targetX - pointer.currentX) * 0.04;
        pointer.currentY += (pointer.targetY - pointer.currentY) * 0.04;
        camera.position.x = pointer.currentX * 1.6;
        camera.position.y = pointer.currentY * 1.1;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(renderFrame);
    }

    function start() {
        if (reducedMotionQuery.matches) {
            renderer.render(scene, camera);
            return;
        }
        if (animationFrameId === null) {
            lastTimestamp = 0;
            animationFrameId = requestAnimationFrame(renderFrame);
        }
    }

    function stop() {
        if (animationFrameId !== null) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stop();
        } else {
            start();
        }
    });

    reducedMotionQuery.addEventListener("change", () => {
        stop();
        start();
    });

    start();
})();
