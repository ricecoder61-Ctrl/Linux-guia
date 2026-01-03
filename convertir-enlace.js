// convertir_enlaces.js
document.addEventListener('DOMContentLoaded', function() {
    // Importa el mapa de enlaces (asegúrate de cargarlo primero)
    console.log("Cargando mapa de enlaces para:", Object.keys(enlacesDistros).length, "distros");
    
    // Selecciona TODOS los elementos 'distro-item' de tu página
    const items = document.querySelectorAll('.distro-item');
    console.log("Encontrados", items.length, "elementos .distro-item");
    
    items.forEach(item => {
        // 1. Busca el nombre de la distro dentro del elemento
        const strongElement = item.querySelector('strong');
        if (!strongElement) {
            console.warn("Elemento sin <strong>: ", item);
            return; // Salta este elemento si no tiene nombre
        }
        
        const nombreDistro = strongElement.textContent.trim();
        console.log("Procesando:", nombreDistro);
        
        // 2. Busca la URL correspondiente en nuestro mapa
        const url = enlacesDistros[nombreDistro];
        
        if (url) {
            // 3. Crea un nuevo enlace (<a>) con la URL
            const link = document.createElement('a');
            link.href = url;
            link.target = '_blank'; // Abre en nueva pestaña
            link.className = 'distro-item-link'; // Nueva clase para estilos
            
            // 4. Mueve TODO el contenido del .distro-item al nuevo enlace
            while (item.firstChild) {
                link.appendChild(item.firstChild);
            }
            
            // 5. Añade el icono de enlace externo (opcional)
            const externalIcon = document.createElement('i');
            externalIcon.className = 'fas fa-external-link-alt';
            externalIcon.style.marginLeft = '8px';
            externalIcon.style.fontSize = '0.8em';
            externalIcon.style.opacity = '0.7';
            link.appendChild(externalIcon);
            
            // 6. Reemplaza el .distro-item original por el nuevo enlace
            item.parentNode.replaceChild(link, item);
            
            console.log("✓ Convertido:", nombreDistro, "→", url);
        } else {
            console.warn("✗ No hay URL para:", nombreDistro);
        }
    });
    
    console.log("✅ Conversión completada");
});