// ==================== DATOS DE PRODUCTOS ====================
const productos = [
    // Collares
    { id: 1, nombre: 'Collar Playero', precio: 28500, categoria: 'collares' },
    { id: 2, nombre: 'Choker White Dots', precio: 26800, categoria: 'collares' },
    { id: 3, nombre: 'Collar Sunset', precio: 32500, categoria: 'collares' },
    { id: 4, nombre: 'Cadena Perla', precio: 34000, categoria: 'collares' },
    { id: 5, nombre: 'Cadena Turtle', precio: 30000, categoria: 'collares' },
    { id: 6, nombre: 'Pearls Choker', precio: 29500, categoria: 'collares' },
    // Anillos
    { id: 7, nombre: 'Anillo Pearls', precio: 22500, categoria: 'anillos' },
    { id: 8, nombre: 'Anillo Rainbow', precio: 23500, categoria: 'anillos' },
    { id: 9, nombre: 'Anillo Triple', precio: 25800, categoria: 'anillos' },
    { id: 10, nombre: 'Anillo Jade', precio: 24000, categoria: 'anillos' },
    { id: 11, nombre: 'Anillo Gold', precio: 21200, categoria: 'anillos' },
    { id: 12, nombre: 'Anillo Seashell', precio: 26800, categoria: 'anillos' },
    // Aros
    { id: 13, nombre: 'Aros Gota', precio: 24200, categoria: 'aros' },
    { id: 14, nombre: 'Aros Perla', precio: 21500, categoria: 'aros' },
    { id: 15, nombre: 'Aros Colgantes', precio: 26000, categoria: 'aros' },
    { id: 16, nombre: 'Aros Heart', precio: 23800, categoria: 'aros' },
    { id: 17, nombre: 'Aros Flower', precio: 25500, categoria: 'aros' },
    { id: 18, nombre: 'Aros Green', precio: 22900, categoria: 'aros' },
    // Pulseras
    { id: 19, nombre: 'Pulsera Beach Vibes', precio: 19800, categoria: 'pulseras' },
    { id: 20, nombre: 'Pulsera Arcoiris', precio: 21000, categoria: 'pulseras' },
    { id: 21, nombre: 'Pulsera Diamonds', precio: 23200, categoria: 'pulseras' },
    { id: 22, nombre: 'Pulsera Pearls', precio: 20500, categoria: 'pulseras' },
    { id: 23, nombre: 'Pulsera Fish', precio: 22800, categoria: 'pulseras' },
    { id: 24, nombre: 'Pulsera White Cruz', precio: 24500, categoria: 'pulseras' },
    // Tobilleras
    { id: 25, nombre: 'Tobillera Pearl', precio: 25200, categoria: 'tobilleras' },
    { id: 26, nombre: 'Tobillera Star', precio: 22000, categoria: 'tobilleras' },
    { id: 27, nombre: 'Tobillera White Dots', precio: 18000, categoria: 'tobilleras' },
    { id: 28, nombre: 'Tobillera Pearls', precio: 23500, categoria: 'tobilleras' },
    { id: 29, nombre: 'Tobillera Gold', precio: 21800, categoria: 'tobilleras' },
    { id: 30, nombre: 'Tobillera Braids', precio: 20200, categoria: 'tobilleras' }
];

// ==================== ESTADO DEL CARRITO ====================
let carrito = [];

// ==================== PROMOCIONES ====================
const promociones = {
    promo1: {
        nombre: '2x1 con 50% en el segundo',
        descripcion: 'Llevá 2 productos y obtené 50% de descuento en el de menor valor',
        icono: '🎁',
        calcular: (items) => {
            if (items.length < 2) return null;
            
            // Ordenar por precio descendente
            const ordenados = [...items].sort((a, b) => b.precio - a.precio);
            let descuento = 0;
            
            // Por cada par de productos, descontar 50% del más barato
            for (let i = 0; i < ordenados.length; i += 2) {
                if (i + 1 < ordenados.length) {
                    descuento += ordenados[i + 1].precio * 0.5;
                }
            }
            
            return {
                descuento: descuento,
                descripcion: `50% de descuento en ${Math.floor(items.length / 2)} producto(s)`
            };
        }
    },
    
    promo2: {
        nombre: '3x2 en productos seleccionados',
        descripcion: 'Llevá 3 productos y pagá solo 2 (el de menor valor gratis)',
        icono: '🎉',
        calcular: (items) => {
            if (items.length < 3) return null;
            
            // Ordenar por precio descendente
            const ordenados = [...items].sort((a, b) => b.precio - a.precio);
            let descuento = 0;
            
            // Por cada grupo de 3, el más barato es gratis
            for (let i = 0; i < ordenados.length; i += 3) {
                if (i + 2 < ordenados.length) {
                    descuento += ordenados[i + 2].precio;
                }
            }
            
            return {
                descuento: descuento,
                descripcion: `${Math.floor(items.length / 3)} producto(s) gratis`
            };
        }
    },
    
    promo3: {
        nombre: '10% OFF en compras superiores a $50.000',
        descripcion: 'Descuento del 10% en el total de tu compra',
        icono: '💰',
        calcular: (items) => {
            const total = items.reduce((sum, item) => sum + item.precio, 0);
            
            if (total < 50000) return null;
            
            return {
                descuento: total * 0.1,
                descripcion: '10% de descuento en toda la compra'
            };
        }
    }
};

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', () => {
    renderizarProductos();
    actualizarCarrito();
});

// ==================== RENDERIZAR PRODUCTOS ====================
function renderizarProductos() {
    const container = document.getElementById('productos-disponibles');
    if (!container) return;
    
    container.innerHTML = productos.map(producto => `
        <div class="producto-select" data-id="${producto.id}">
            <div class="producto-nombre">${producto.nombre}</div>
            <div class="producto-precio-original">$${producto.precio.toLocaleString('es-AR')}</div>
            <div class="producto-cantidad">
                <button class="btn-cantidad" onclick="cambiarCantidad(${producto.id}, -1)">-</button>
                <span class="cantidad-numero" id="cantidad-${producto.id}">0</span>
                <button class="btn-cantidad" onclick="cambiarCantidad(${producto.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
}

// ==================== CAMBIAR CANTIDAD ====================
function cambiarCantidad(productoId, cambio) {
    const producto = productos.find(p => p.id === productoId);
    if (!producto) return;
    
    const cantidadElement = document.getElementById(`cantidad-${productoId}`);
    let cantidadActual = parseInt(cantidadElement.textContent);
    let nuevaCantidad = Math.max(0, cantidadActual + cambio);
    
    cantidadElement.textContent = nuevaCantidad;
    
    // Actualizar visual
    const productoElement = cantidadElement.closest('.producto-select');
    if (nuevaCantidad > 0) {
        productoElement.classList.add('seleccionado');
    } else {
        productoElement.classList.remove('seleccionado');
    }
    
    actualizarCarrito();
}

// ==================== ACTUALIZAR CARRITO ====================
function actualizarCarrito() {
    // Reconstruir carrito basado en cantidades
    carrito = [];
    productos.forEach(producto => {
        const cantidadElement = document.getElementById(`cantidad-${producto.id}`);
        if (cantidadElement) {
            const cantidad = parseInt(cantidadElement.textContent);
            for (let i = 0; i < cantidad; i++) {
                carrito.push({ ...producto });
            }
        }
    });
    
    renderizarCarrito();
    calcularPromociones();
}

// ==================== RENDERIZAR CARRITO ====================
function renderizarCarrito() {
    const container = document.getElementById('carrito-items');
    const vacio = document.getElementById('carrito-vacio');
    
    if (!container || !vacio) return;
    
    if (carrito.length === 0) {
        vacio.style.display = 'block';
        container.innerHTML = '';
        return;
    }
    
    vacio.style.display = 'none';
    
    // Agrupar productos iguales
    const agrupados = {};
    carrito.forEach(item => {
        if (!agrupados[item.id]) {
            agrupados[item.id] = { ...item, cantidad: 0 };
        }
        agrupados[item.id].cantidad++;
    });
    
    container.innerHTML = Object.values(agrupados).map(item => `
        <div class="carrito-item">
            <div class="item-info">
                <div class="item-nombre">${item.nombre}</div>
                <div class="item-detalle">Cantidad: ${item.cantidad} x $${item.precio.toLocaleString('es-AR')}</div>
            </div>
            <div class="item-precio">$${(item.precio * item.cantidad).toLocaleString('es-AR')}</div>
            <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})">✕</button>
        </div>
    `).join('');
}

// ==================== ELIMINAR DEL CARRITO ====================
function eliminarDelCarrito(productoId) {
    const cantidadElement = document.getElementById(`cantidad-${productoId}`);
    if (cantidadElement) {
        cantidadElement.textContent = '0';
        const productoElement = cantidadElement.closest('.producto-select');
        productoElement.classList.remove('seleccionado');
    }
    actualizarCarrito();
}

// ==================== CALCULAR PROMOCIONES ====================
function calcularPromociones() {
    const resultadosContainer = document.getElementById('resultados-promociones');
    if (!resultadosContainer) return;
    
    if (carrito.length === 0) {
        resultadosContainer.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--color-gris-medio);">
                <div style="font-size: 48px; margin-bottom: 15px;">🛒</div>
                <p>Agregá productos para ver las promociones disponibles</p>
            </div>
        `;
        return;
    }
    
    // Calcular total sin descuento
    const totalSinDescuento = carrito.reduce((sum, item) => sum + item.precio, 0);
    
    // Calcular todas las promociones
    const resultadosPromos = {};
    let mejorPromo = null;
    let mayorDescuento = 0;
    
    Object.keys(promociones).forEach(key => {
        const promo = promociones[key];
        const resultado = promo.calcular(carrito);
        
        if (resultado && resultado.descuento > 0) {
            resultadosPromos[key] = {
                ...promo,
                ...resultado
            };
            
            if (resultado.descuento > mayorDescuento) {
                mayorDescuento = resultado.descuento;
                mejorPromo = { key, ...promo, ...resultado };
            }
        }
    });
    
    // Si no hay promociones aplicables
    if (!mejorPromo) {
        resultadosContainer.innerHTML = `
            <div class="resultado-item">
                <span class="resultado-label">Subtotal</span>
                <span class="resultado-valor">$${totalSinDescuento.toLocaleString('es-AR')}</span>
            </div>
            <div class="resultado-item total">
                <span class="resultado-label">Total a pagar</span>
                <span class="resultado-valor">$${totalSinDescuento.toLocaleString('es-AR')}</span>
            </div>
            <div style="text-align: center; padding: 20px; color: var(--color-gris-medio); margin-top: 20px;">
                <p>💡 Agregá más productos para acceder a nuestras promociones</p>
            </div>
        `;
        return;
    }
    
    // Mostrar resultados con la mejor promoción
    const totalConDescuento = totalSinDescuento - mejorPromo.descuento;
    
    resultadosContainer.innerHTML = `
        <div class="promo-recomendada">
            <div class="promo-recomendada-titulo">✨ ¡Mejor promoción para vos!</div>
            <div class="promo-recomendada-texto">
                <strong>${mejorPromo.nombre}</strong><br>
                ${mejorPromo.descripcion}
            </div>
        </div>
        
        <div class="resultado-item" style="margin-top: 25px;">
            <span class="resultado-label">Subtotal</span>
            <span class="resultado-valor">$${totalSinDescuento.toLocaleString('es-AR')}</span>
        </div>
        <div class="resultado-item">
            <span class="resultado-label">Descuento aplicado</span>
            <span class="resultado-valor" style="color: var(--color-rosa-medio);">-$${mejorPromo.descuento.toLocaleString('es-AR')}</span>
        </div>
        <div class="resultado-item total">
            <span class="resultado-label">Total a pagar</span>
            <span class="resultado-valor">$${totalConDescuento.toLocaleString('es-AR')}</span>
        </div>
        
        <div class="ahorro-destacado">
            <div class="ahorro-destacado-texto">¡Estás ahorrando!</div>
            <div class="ahorro-destacado-monto">$${mejorPromo.descuento.toLocaleString('es-AR')}</div>
        </div>
        
        <div style="margin-top: 25px; padding: 20px; background: var(--color-gris-claro); border-radius: 15px;">
            <h4 style="font-size: 14px; margin-bottom: 15px; color: var(--color-gris-oscuro); text-transform: uppercase;">Otras promociones disponibles:</h4>
            ${Object.keys(resultadosPromos).map(key => {
                const promo = resultadosPromos[key];
                const esLaMejor = key === mejorPromo.key;
                return `
                    <div style="padding: 10px; margin-bottom: 8px; background: ${esLaMejor ? 'var(--color-amarillo-suave)' : 'var(--color-blanco)'}; border-radius: 8px; border-left: 3px solid ${esLaMejor ? 'var(--color-dorado)' : 'var(--color-rosa-medio)'};">
                        <div style="font-weight: 600; font-size: 14px; margin-bottom: 3px;">
                            ${promo.icono} ${promo.nombre} ${esLaMejor ? '⭐' : ''}
                        </div>
                        <div style="font-size: 13px; color: var(--color-gris-oscuro);">
                            Ahorro: $${promo.descuento.toLocaleString('es-AR')} (${promo.descripcion})
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// ==================== LIMPIAR CARRITO ====================
function limpiarCarrito() {
    productos.forEach(producto => {
        const cantidadElement = document.getElementById(`cantidad-${producto.id}`);
        if (cantidadElement) {
            cantidadElement.textContent = '0';
            const productoElement = cantidadElement.closest('.producto-select');
            productoElement.classList.remove('seleccionado');
        }
    });
    actualizarCarrito();
}

// ==================== FINALIZAR COMPRA ====================
function finalizarCompra() {
    if (carrito.length === 0) {
        alert('⚠️ Tu carrito está vacío. Agregá productos para continuar.');
        return;
    }
    
    const totalSinDescuento = carrito.reduce((sum, item) => sum + item.precio, 0);
    let mejorDescuento = 0;
    
    Object.keys(promociones).forEach(key => {
        const resultado = promociones[key].calcular(carrito);
        if (resultado && resultado.descuento > mejorDescuento) {
            mejorDescuento = resultado.descuento;
        }
    });
    
    const total = totalSinDescuento - mejorDescuento;
    
    alert(`✨ ¡Gracias por tu compra!\n\n💰 Total: $${total.toLocaleString('es-AR')}\n💎 Ahorraste: $${mejorDescuento.toLocaleString('es-AR')}\n\n📧 Te enviaremos la confirmación por email.`);
    limpiarCarrito();
}
