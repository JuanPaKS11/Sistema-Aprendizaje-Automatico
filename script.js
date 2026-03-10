document.addEventListener("DOMContentLoaded", () => {
    // Definimos los nodos
    const nodeDatos = document.getElementById('node-datos');
    const nodeModelo = document.getElementById('node-modelo');
    const nodeFuncion = document.getElementById('node-funcion');
    const nodeAlgoritmo = document.getElementById('node-algoritmo');

    let lines = [];

    // Opciones comunes de estilo premium para las flechas
    const lineOptions = {
        color: 'rgba(0, 242, 254, 0.7)',
        endPlug: 'arrow3',
        endPlugSize: 1.5,
        size: 3,
        startPlug: 'disc',
        startPlugSize: 1,
        path: 'fluid',
        dash: { animation: true },
        dropShadow: {
            dx: 0, dy: 3, blur: 5, color: 'rgba(0,0,0,0.5)'
        }
    };

    function drawLines() {
        // Si la pantalla es muy pequeña (móvil), cambiamos el path a straight
        const isMobile = window.innerWidth <= 800;
        const currentPath = isMobile ? 'straight' : 'fluid';

        // 1. Datos -> Modelo
        lines.push(new LeaderLine(
            nodeDatos,
            nodeModelo,
            { ...lineOptions, path: currentPath, startSocket: isMobile ? 'bottom' : 'right', endSocket: isMobile ? 'top' : 'left' }
        ));

        // 2. Modelo -> Función
        lines.push(new LeaderLine(
            nodeModelo,
            nodeFuncion,
            { ...lineOptions, path: currentPath, startSocket: 'bottom', endSocket: 'top', color: 'rgba(240, 147, 251, 0.7)' }
        ));

        // 3. Función -> Algoritmo
        lines.push(new LeaderLine(
            nodeFuncion,
            nodeAlgoritmo,
            { ...lineOptions, path: currentPath, startSocket: isMobile ? 'bottom' : 'left', endSocket: isMobile ? 'top' : 'right', color: 'rgba(245, 87, 108, 0.7)' }
        ));

        // 4. Algoritmo -> Modelo
        // Actualiza los parámetros del modelo (flecha diagonal u horizontal invertida según layout)
        lines.push(new LeaderLine(
            nodeAlgoritmo,
            nodeModelo,
            {
                ...lineOptions,
                path: 'arc',
                startSocket: isMobile ? 'bottom' : 'top',
                endSocket: isMobile ? 'bottom' : 'bottom',
                color: 'rgba(79, 172, 254, 0.7)',
                dash: { animation: { duration: 1500, direction: 'forward' } }
            }
        ));
    }

    // Dibujamos las líneas la primera vez con un pequeño retraso para asegurar el render de CSS
    setTimeout(drawLines, 300);

    // Reposicionamos las líneas al redimensionar la ventana o al hacer hover (por el cambio de tamaño del card)
    window.addEventListener('resize', () => {
        lines.forEach(line => line.remove());
        lines = [];
        drawLines();
    });

    const observer = new MutationObserver(() => {
        lines.forEach(line => line.position());
    });

    // Observar cambios en los nodos por el efecto de Hover (que cambia el tamaño)
    [nodeDatos, nodeModelo, nodeFuncion, nodeAlgoritmo].forEach(node => {
        observer.observe(node, { attributes: true, childList: true, subtree: true });
        // También actualizar en los eventos de transición
        node.addEventListener('transitionend', () => {
            lines.forEach(line => line.position());
        });
    });
});
