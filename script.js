
// ======================================
// PERSONAL PORTFOLIO - JAVASCRIPT
// ======================================

// 1. MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    menuToggle.textContent =
        navMenu.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a link

document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// 2. THREE.JS INTERACTIVE 3D OBJECT

async function create3DObject() {

    const container = document.getElementById("three-container");

    if (!container) return;

    try {

        // Load Three.js from a free CDN
        const THREE = await import(
            "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
        );

        // Create the scene
        const scene = new THREE.Scene();

        // Create camera
        const camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );

        camera.position.z = 5;

        // Create renderer
        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        renderer.setSize(
            container.clientWidth,
            container.clientHeight
        );

        container.appendChild(renderer.domElement);

        // Create 3D geometry
        const geometry = new THREE.IcosahedronGeometry(1.5, 1);

        // Create material
        const material = new THREE.MeshStandardMaterial({
            color: 0xa6ff4d,
            metalness: 0.65,
            roughness: 0.25,
            wireframe: true
        });

        // Create 3D object
        const sphere = new THREE.Mesh(geometry, material);

        scene.add(sphere);

        // Add a smaller glowing inner sphere
        const innerGeometry = new THREE.IcosahedronGeometry(0.65, 2);

        const innerMaterial = new THREE.MeshBasicMaterial({
            color: 0xa6ff4d,
            wireframe: true
        });

        const innerSphere = new THREE.Mesh(
            innerGeometry,
            innerMaterial
        );

        scene.add(innerSphere);

        // Lighting
        const light = new THREE.PointLight(
            0xa6ff4d,
            35
        );

        light.position.set(3, 3, 4);
        scene.add(light);

        const ambientLight = new THREE.AmbientLight(
            0xffffff,
            1.2
        );

        scene.add(ambientLight);

        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;

        container.addEventListener("pointermove", event => {

            const rect = container.getBoundingClientRect();

            mouseX =
                ((event.clientX - rect.left) / rect.width - 0.5) * 2;

            mouseY =
                ((event.clientY - rect.top) / rect.height - 0.5) * 2;

        });

        // Animation loop
        function animate() {

            requestAnimationFrame(animate);

            sphere.rotation.y += 0.004;
            sphere.rotation.x += 0.002;

            innerSphere.rotation.y -= 0.006;
            innerSphere.rotation.x += 0.004;

            // Follow mouse movement smoothly
            sphere.rotation.y +=
                (mouseX * 0.25 - sphere.rotation.y) * 0.002;

            sphere.rotation.x +=
                (mouseY * 0.25 - sphere.rotation.x) * 0.002;

            renderer.render(scene, camera);
        }

        animate();

        // Responsive resizing
        window.addEventListener("resize", () => {

            const width = container.clientWidth;
            const height = container.clientHeight;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            renderer.setSize(width, height);

        });

    } catch (error) {

        console.error("Three.js could not load:", error);

        container.innerHTML =
            '<p style="color:#a6ff4d;text-align:center;padding:40px;">3D animation could not load. Please check your internet connection.</p>';

    }
}


// 3. START 3D ANIMATION

create3DObject();


// 4. CONSOLE MESSAGE

console.log("Personal Portfolio Website Loaded Successfully!");
