// Función para copiar texto al portapapeles
function copyText(elementId) {
    const textToCopy = document.getElementById(elementId).innerText;
    
    // Crear un elemento textarea temporal para copiar el texto
    const tempTextArea = document.createElement("textarea");
    tempTextArea.value = textToCopy;
    document.body.appendChild(tempTextArea);
    
    // Seleccionar y copiar el texto
    tempTextArea.select();
    tempTextArea.setSelectionRange(0, 99999); // Para dispositivos móviles
    document.execCommand("copy");
    
    // Eliminar el elemento temporal
    document.body.removeChild(tempTextArea);
    
    // Mostrar feedback visual en el botón
    const btn = event.currentTarget;
    const originalHTML = btn.innerHTML;
    
    btn.innerHTML = '<i class="fa-solid fa-check" style="color: #4CAF50;"></i>';
    btn.style.transform = 'scale(1.2)';
    
    // Restaurar el botón después de 2 segundos
    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.transform = 'scale(1)';
    }, 2000);
}

// Observador para animaciones al hacer scroll (Scroll Reveal)
document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Seleccionar elementos a animar
    const panels = document.querySelectorAll('.glass-panel');
    
    panels.forEach(panel => {
        panel.style.opacity = '0';
        panel.style.transform = 'translateY(30px)';
        panel.style.transition = 'all 0.8s cubic-bezier(0.5, 0, 0, 1)';
        observer.observe(panel);
    });
});
