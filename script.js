// Inicia AOS 
document.addEventListener('DOMContentLoaded', function () {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    }

    cargarMascotas();
    inicializarContadores();
    inicializarNavbarScroll();
    inicializarFiltros();
    inicializarFormularios();
    inicializarEventosTeclado();
});

// ============================================
// DATOS DE MASCOTAS 
// ============================================
const mascotas = [
    {
        id: 1,
        nombre: "Luna",
        especie: "Perro",
        raza: "Mestizo",
        edad: 2,
        tamaños: "mediano",
        sexo: "Hembra",
        descripcion: "Luna es una perrita muy carinosa y juguetona. Le encanta pasear y jugar con otros perros. Es ideal para familias con ninos.",
        imagen: "https://dopmi.org/cdn/shop/files/1761086913841500_0.jpg?v=1768177550&width=700",
        imagenes: [
            "https://dopmi.org/cdn/shop/files/1761086913841500_0.jpg?v=1768177550&width=700",
            "https://dopmi.org/cdn/shop/files/1761086913841500_0.jpg?v=1768177550&width=700",
            "https://dopmi.org/cdn/shop/files/1761086913841500_0.jpg?v=1768177550&width=700",
            "https://dopmi.org/cdn/shop/files/1761086913841500_0.jpg?v=1768177550&width=700",
            "https://dopmi.org/cdn/shop/files/1761086913841500_0.jpg?v=1768177550&width=700",
            "https://dopmi.org/cdn/shop/files/1761086913841500_0.jpg?v=1768177550&width=700"
        ],
        vacunada: true,
        esterilizada: true,
        libreta: true
    },
    {
        id: 2,
        nombre: "Milo",
        especie: "Gato",
        raza: "Comun Europeo",
        edad: 1,
        tamaños: "pequeno",
        sexo: "Macho",
        descripcion: "Milo es un gatito muy tranquilo y mimoso. Le gusta dormir al sol y ronronear mientras lo acarician.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVQrUTT3mIZJ9mNuL2zc5rIIBeKYYN4p5F2Q&s",
        imagenes: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVQrUTT3mIZJ9mNuL2zc5rIIBeKYYN4p5F2Q&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVQrUTT3mIZJ9mNuL2zc5rIIBeKYYN4p5F2Q&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVQrUTT3mIZJ9mNuL2zc5rIIBeKYYN4p5F2Q&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVQrUTT3mIZJ9mNuL2zc5rIIBeKYYN4p5F2Q&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVQrUTT3mIZJ9mNuL2zc5rIIBeKYYN4p5F2Q&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVQrUTT3mIZJ9mNuL2zc5rIIBeKYYN4p5F2Q&s"

        ],
        vacunada: true,
        esterilizada: true,
        libreta: true
    },
    {
        id: 3,
        nombre: "Rocky",
        especie: "Perro",
        raza: "Labrador Mix",
        edad: 3,
        tamaños: "grande",
        sexo: "Macho",
        descripcion: "Rocky es un perro muy activo y leal. Necesita espacio para correr y jugar. Excelente companero para actividades al aire libre.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4_KQUq2j6v8_ujoIdRID7dozywpFCxNdfYA&s",
        imagenes: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4_KQUq2j6v8_ujoIdRID7dozywpFCxNdfYA&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4_KQUq2j6v8_ujoIdRID7dozywpFCxNdfYA&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4_KQUq2j6v8_ujoIdRID7dozywpFCxNdfYA&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4_KQUq2j6v8_ujoIdRID7dozywpFCxNdfYA&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4_KQUq2j6v8_ujoIdRID7dozywpFCxNdfYA&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4_KQUq2j6v8_ujoIdRID7dozywpFCxNdfYA&s"

        ],
        vacunada: true,
        esterilizada: true,
        libreta: true
    },
    {
        id: 4,
        nombre: "Nala",
        especie: "Gato",
        raza: "Siames Mix",
        edad: 4,
        tamaños: "pequeno",
        sexo: "Hembra",
        descripcion: "Nala es una gatita elegante y curiosa. Le gusta explorar y jugar con juguetes interactivos.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUqt6tMWYh-NJLxyUxd9pvhTZr_kgsimrkYg&s",
        imagenes: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUqt6tMWYh-NJLxyUxd9pvhTZr_kgsimrkYg&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUqt6tMWYh-NJLxyUxd9pvhTZr_kgsimrkYg&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUqt6tMWYh-NJLxyUxd9pvhTZr_kgsimrkYg&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUqt6tMWYh-NJLxyUxd9pvhTZr_kgsimrkYg&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUqt6tMWYh-NJLxyUxd9pvhTZr_kgsimrkYg&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUqt6tMWYh-NJLxyUxd9pvhTZr_kgsimrkYg&s"

        ],
        vacunada: true,
        esterilizada: true,
        libreta: false
    },
    {
        id: 5,
        nombre: "Max",
        especie: "Perro",
        raza: "Golden Retriever Mix",
        edad: 5,
        tamaños: "grande",
        sexo: "Macho",
        descripcion: "Max es un perro muy amigable y paciente. Perfecto para familias con ninos. Le encanta nadar y jugar a buscar.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqD_QkSEEfW_maqS-wifFRT2i0cjrPpoDYzQ&s",
        imagenes: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqD_QkSEEfW_maqS-wifFRT2i0cjrPpoDYzQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqD_QkSEEfW_maqS-wifFRT2i0cjrPpoDYzQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqD_QkSEEfW_maqS-wifFRT2i0cjrPpoDYzQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqD_QkSEEfW_maqS-wifFRT2i0cjrPpoDYzQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqD_QkSEEfW_maqS-wifFRT2i0cjrPpoDYzQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqD_QkSEEfW_maqS-wifFRT2i0cjrPpoDYzQ&s"


        ],
        vacunada: true,
        esterilizada: true,
        libreta: true
    },
    {
        id: 6,
        nombre: "Bella",
        especie: "Perro",
        raza: "Mestizo",
        edad: 2,
        tamaños: "pequeno",
        sexo: "Hembra",
        descripcion: "Bella es una perrita pequena pero con mucha personalidad. Muy carinosa y perfecta para apartamentos.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1rbfbi8vx-dgDHxQGpB_LuZIbhLASpV2PQ&s",
        imagenes: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1rbfbi8vx-dgDHxQGpB_LuZIbhLASpV2PQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1rbfbi8vx-dgDHxQGpB_LuZIbhLASpV2PQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1rbfbi8vx-dgDHxQGpB_LuZIbhLASpV2PQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1rbfbi8vx-dgDHxQGpB_LuZIbhLASpV2PQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1rbfbi8vx-dgDHxQGpB_LuZIbhLASpV2PQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC1rbfbi8vx-dgDHxQGpB_LuZIbhLASpV2PQ&s"
        ],
        vacunada: true,
        esterilizada: true,
        libreta: true
    },
    {
        id: 7,
        nombre: "Simba",
        especie: "Gato",
        raza: "Naranja Atigrado",
        edad: 3,
        tamaños: "pequeno",
        sexo: "Macho",
        descripcion: "Simba es un gato muy sociable y jugueton. Le encanta seguir a sus humAñoss por toda la casa.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmd3jeamXPRtCHfcD39GS217_Tp-UuVqwcfw&s",
        imagenes: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmd3jeamXPRtCHfcD39GS217_Tp-UuVqwcfw&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmd3jeamXPRtCHfcD39GS217_Tp-UuVqwcfw&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmd3jeamXPRtCHfcD39GS217_Tp-UuVqwcfw&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmd3jeamXPRtCHfcD39GS217_Tp-UuVqwcfw&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmd3jeamXPRtCHfcD39GS217_Tp-UuVqwcfw&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmd3jeamXPRtCHfcD39GS217_Tp-UuVqwcfw&s",
        ],
        vacunada: true,
        esterilizada: false,
        libreta: true
    },
    {
        id: 8,
        nombre: "Thor",
        especie: "Perro",
        raza: "Pastor Aleman Mix",
        edad: 4,
        tamaños: "grande",
        sexo: "Macho",
        descripcion: "Thor es un perro muy inteligente y protector. Ideal para casas con patio. Necesita ejercicio diario.",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqjtfbPP5eFkeyTVVG007iWtbFUz9Q7IDcGQ&s",
        imagenes: [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqjtfbPP5eFkeyTVVG007iWtbFUz9Q7IDcGQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqjtfbPP5eFkeyTVVG007iWtbFUz9Q7IDcGQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqjtfbPP5eFkeyTVVG007iWtbFUz9Q7IDcGQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqjtfbPP5eFkeyTVVG007iWtbFUz9Q7IDcGQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqjtfbPP5eFkeyTVVG007iWtbFUz9Q7IDcGQ&s",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqjtfbPP5eFkeyTVVG007iWtbFUz9Q7IDcGQ&s"
        ],
        vacunada: true,
        esterilizada: true,
        libreta: true
    }
];

// ============================================
// FUNCIONES DEL APARTADO MASCOTAS
// ============================================
let paginaActual = 1;
const mascotasPorPagina = 6;
let mascotasFiltradas = [...mascotas];

function cargarMascotas() {
    setTimeout(() => {
        document.getElementById('loading').style.display = 'none';
        renderizarMascotas();
    }, 800);
}

function renderizarMascotas() {
    const container = document.getElementById('mascotasContainer');
    if (!container) return;

    const inicio = (paginaActual - 1) * mascotasPorPagina;
    const fin = inicio + mascotasPorPagina;
    const mascotasPagina = mascotasFiltradas.slice(inicio, fin);

    container.innerHTML = '';

    if (mascotasPagina.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4 class="text-muted">No se encontraron mascotas</h4>
                <p class="text-muted">Intenta con otros filtros de busqueda</p>
            </div>
        `;
        return;
    }

    mascotasPagina.forEach((mascota, index) => {
        const card = crearTarjetaMascota(mascota, index);
        container.innerHTML += card;
    });

    renderizarPaginacion();
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

function crearTarjetaMascota(mascota, index) {
    const edadTexto = mascota.edad === 1 ? '1 Años' : `${mascota.edad} Años`;

    return `
        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="${index * 100}">
            <div class="mascota-card">
                <div class="mascota-card-img-wrapper" onclick="abrirGaleria3D(${mascota.id})">
                    <img src="${mascota.imagen}" class="card-img-top" alt="${mascota.nombre}">
                    <div class="mascota-card-overlay">
                        <span class="ver-galeria-btn">
                            <i class="fas fa-images"></i> Ver Galeria 
                        </span>
                    </div>
                </div>
                <div class="card-body">
                    <h5 class="card-title">${mascota.nombre}</h5>
                    <div class="d-flex gap-2 mb-3">
                        <span class="badge badge-especie">${mascota.especie}</span>
                        <span class="badge badge-edad">${edadTexto}</span>
                        <span class="badge badge-especie">${mascota.sexo}</span>
                    </div>
                    <p class="text-muted small mb-3">${mascota.descripcion.substring(0, 80)}...</p>
                    <div class="d-flex gap-2">
                        <button class="btn btn-ver-mascota flex-grow-1" onclick="verMascota(${mascota.id})">
                            <i class="fas fa-eye"></i> Ver mas
                        </button>
                        <button class="btn btn-adoptar-mascota flex-grow-1" onclick="solicitarAdopcion(${mascota.id})">
                            <i class="fas fa-heart"></i> Adoptar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}
//Paginas
function renderizarPaginacion() {
    const totalPaginas = Math.ceil(mascotasFiltradas.length / mascotasPorPagina);
    const paginacionContainer = document.getElementById('paginacion');
    if (!paginacionContainer) return;

    let html = '';

    html += `
        <li class="page-item ${paginaActual === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="cambiarPagina(${paginaActual - 1}); return false;">
                <i class="fas fa-chevron-left"></i>
            </a>
        </li>
    `;
    for (let i = 1; i <= totalPaginas; i++) {
        html += `
            <li class="page-item ${paginaActual === i ? 'active' : ''}">
                <a class="page-link" href="#" onclick="cambiarPagina(${i}); return false;">${i}</a>
            </li>
        `;
    }
    html += `
        <li class="page-item ${paginaActual === totalPaginas ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="cambiarPagina(${paginaActual + 1}); return false;">
                <i class="fas fa-chevron-right"></i>
            </a>
        </li>
    `;

    paginacionContainer.innerHTML = html;
}

function cambiarPagina(pagina) {
    const totalPaginas = Math.ceil(mascotasFiltradas.length / mascotasPorPagina);
    if (pagina < 1 || pagina > totalPaginas) return;

    paginaActual = pagina;
    renderizarMascotas();

    //Scroll suave a la seccion de mascotas
    document.getElementById('mascotas').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function verMascota(id) {
    const mascota = mascotas.find(m => m.id === id);
    if (!mascota) return;

    const edadTexto = mascota.edad === 1 ? '1 Años' : `${mascota.edad} Años`;

    document.getElementById('mascotaModalLabel').textContent = mascota.nombre;
    document.getElementById('mascotaModalBody').innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${mascota.imagen}" class="img-fluid rounded mb-3" alt="${mascota.nombre}" style="cursor: pointer;" onclick="abrirGaleria3D(${mascota.id})">
            </div>
            <div class="col-md-6">
                <h4 class="mb-3">${mascota.nombre}</h4>
                <div class="mb-3">
                    <span class="badge badge-especie me-2">${mascota.especie}</span>
                    <span class="badge badge-edad me-2">${edadTexto}</span>
                    <span class="badge badge-especie">${mascota.sexo}</span>
                </div>
                <p><strong>Raza:</strong> ${mascota.raza}</p>
                <p><strong>Tamaños:</strong> ${mascota.tamaños.charAt(0).toUpperCase() + mascota.tamaños.slice(1)}</p>
                <p class="mt-3">${mascota.descripcion}</p>
                
                <div class="mt-4">
                    <h6>Estado de salud:</h6>
                    <div class="d-flex flex-wrap gap-2">
                        <span class="badge ${mascota.vacunada ? 'bg-success' : 'bg-secondary'}">
                            <i class="fas fa-syringe"></i> ${mascota.vacunada ? 'Vacunada' : 'Pendiente'}
                        </span>
                        <span class="badge ${mascota.esterilizada ? 'bg-success' : 'bg-secondary'}">
                            <i class="fas fa-cut"></i> ${mascota.esterilizada ? 'Esterilizada' : 'Pendiente'}
                        </span>
                        <span class="badge ${mascota.libreta ? 'bg-success' : 'bg-secondary'}">
                            <i class="fas fa-book"></i> ${mascota.libreta ? 'Con libreta' : 'Sin libreta'}
                        </span>
                    </div>
                </div>
                
                <button class="btn btn-adoptar-mascota w-100 mt-4" onclick="solicitarAdopcion(${mascota.id})" data-bs-dismiss="modal">
                    <i class="fas fa-heart"></i> Quiero Adoptar a ${mascota.nombre}
                </button>
            </div>
        </div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('mascotaModal'));
    modal.show();
}

function solicitarAdopcion(id) {
    const mascota = mascotas.find(m => m.id === id);
    if (!mascota) return;

    document.getElementById('mascotaId').value = id;

    // Cerrar modal de detalles si esta abierto
    const detallesModal = bootstrap.Modal.getInstance(document.getElementById('mascotaModal'));
    if (detallesModal) {
        detallesModal.hide();
    }

    // Cerrar modal 3D si esta abierto
    closeGallery3D();

    // Abrir modal de adopcion
    setTimeout(() => {
        const adopcionModal = new bootstrap.Modal(document.getElementById('adopcionModal'));
        adopcionModal.show();
    }, 300);
}

// ============================================
// GALERIA 3D
// ============================================
let currentAngle3D = 0;
let currentMascota3D = null;
let currentZoom = 1;
let isDragging = false;
let startX = 0;
let startY = 0;
let translateX = 0;
let translateY = 0;

const modal3D = document.getElementById('galeria-modal-3d');
const carousel3D = document.getElementById('carousel-3d');
const detailLayer3D = document.getElementById('detail-layer-3d');
const expandedImg3D = document.getElementById('expanded-img-3d');

// habre la galeria 3D con la mascota seleccionada
function abrirGaleria3D(id) {
    const mascota = mascotas.find(m => m.id === id);
    if (!mascota) return;

    currentMascota3D = mascota;
    currentAngle3D = 0;

    // Cerrar modal de Bootstrap 
    const bsModal = bootstrap.Modal.getInstance(document.getElementById('mascotaModal'));
    if (bsModal) {
        bsModal.hide();
    }

    // Actualizar info 
    document.getElementById('modal3d-nombre').textContent = mascota.nombre;
    const edadTexto = mascota.edad === 1 ? '1 Años' : `${mascota.edad} Años`;
    document.getElementById('modal3d-badges').innerHTML = `
        <span class="badge badge-especie">${mascota.especie}</span>
        <span class="badge badge-edad">${edadTexto}</span>
        <span class="badge badge-especie">${mascota.sexo}</span>
    `;

    // Cargar imagenes en el carrusel
    const carouselContainer = document.getElementById('carousel-3d');
    carouselContainer.innerHTML = '';

    mascota.imagenes.forEach((img, index) => {
        const item = document.createElement('div');
        item.className = 'carousel-item-3d';
        item.onclick = function () { expandImage3D(this); };
        item.innerHTML = `<img src="${img}" alt="${mascota.nombre} - Foto ${index + 1}">`;
        carouselContainer.appendChild(item);
    });

    // Resetear rotacion
    carouselContainer.style.transform = 'rotateY(0deg)';

    // Mostrar modal
    setTimeout(() => {
        modal3D.classList.add('open');
        document.body.style.overflow = 'hidden';
    }, 100);
}

// Cerrar galeria 3D
function closeGallery3D() {
    const modal = document.getElementById('galeria-modal-3d');
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
        currentAngle3D = 0;
        const carousel = document.getElementById('carousel-3d');
        if (carousel) {
            carousel.style.transform = 'rotateY(0deg)';
        }
    }
}

// Rotar carrusel 3D
function rotateCarousel3D(direction) {
    currentAngle3D += direction * 60;
    const carousel = document.getElementById('carousel-3d');
    if (carousel) {
        carousel.style.transform = `rotateY(${currentAngle3D}deg)`;
    }
}
function expandImage3D(itemElement) {
    const imgSrc = itemElement.querySelector('img').src;
    const expandedImg = document.getElementById('expanded-img-3d');
    const detailLayer = document.getElementById('detail-layer-3d');

    expandedImg.src = imgSrc;
    currentZoom = 1;
    translateX = 0;
    translateY = 0;
    updateImageTransform();

    detailLayer.classList.add('open');
}

// Cerrar imagen expandida
function closeExpandedImage3D() {
    const detailLayer = document.getElementById('detail-layer-3d');
    detailLayer.classList.remove('open');

    setTimeout(() => {
        const expandedImg = document.getElementById('expanded-img-3d');
        expandedImg.src = '';
        currentZoom = 1;
        translateX = 0;
        translateY = 0;
    }, 400);
}

function resetZoom3D() {
    currentZoom = 1;
    translateX = 0;
    translateY = 0;
    updateImageTransform();
}

function updateImageTransform() {
    const expandedImg = document.getElementById('expanded-img-3d');
    if (expandedImg) {
        expandedImg.style.transform = `scale(${currentZoom}) translate(${translateX}px, ${translateY}px)`;
    }
}

function verDetallesMascota3D() {
    if (currentMascota3D) {
        closeGallery3D();
        setTimeout(() => {
            verMascota(currentMascota3D.id);
        }, 300);
    }
}

function solicitarAdopcion3D() {
    if (currentMascota3D) {
        solicitarAdopcion(currentMascota3D.id);
    }
}

function inicializarEventosTeclado() {
    document.addEventListener('keydown', function (e) {
        const modal = document.getElementById('galeria-modal-3d');
        const detailLayer = document.getElementById('detail-layer-3d');

        // Si el detail layer esta abierto
        if (detailLayer && detailLayer.classList.contains('open')) {
            if (e.key === 'Escape') {
                closeExpandedImage3D();
            } else if (e.key === '0') {
                resetZoom3D();
            }
            return;
        }

        // Si el modal 3D esta abierto
        if (modal && modal.classList.contains('open')) {
            if (e.key === 'Escape') {
                closeGallery3D();
            } else if (e.key === 'ArrowLeft') {
                rotateCarousel3D(1);
            } else if (e.key === 'ArrowRight') {
                rotateCarousel3D(-1);
            }
        }
    });

    // Drag 
    const expandedImgContainer = document.getElementById('expanded-img-container');
    if (expandedImgContainer) {
        expandedImgContainer.addEventListener('mousedown', startDrag);
        expandedImgContainer.addEventListener('mousemove', drag);
        expandedImgContainer.addEventListener('mouseup', endDrag);
        expandedImgContainer.addEventListener('mouseleave', endDrag);

        expandedImgContainer.addEventListener('touchstart', startDragTouch);
        expandedImgContainer.addEventListener('touchmove', dragTouch);
        expandedImgContainer.addEventListener('touchend', endDrag);
    }

    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', function (event) {
        const modal = document.getElementById('galeria-modal-3d');
        const detailLayer = document.getElementById('detail-layer-3d');

        if (event.target === modal) {
            closeGallery3D();
        }
        if (event.target === detailLayer) {
            closeExpandedImage3D();
        }
    });
}

function startDrag(e) {
    if (currentZoom > 1) {
        isDragging = true;
        startX = e.clientX - translateX;
        startY = e.clientY - translateY;
        e.preventDefault();
    }
}

function startDragTouch(e) {
    if (currentZoom > 1 && e.touches.length === 1) {
        isDragging = true;
        startX = e.touches[0].clientX - translateX;
        startY = e.touches[0].clientY - translateY;
    }
}

function drag(e) {
    if (isDragging && currentZoom > 1) {
        translateX = e.clientX - startX;
        translateY = e.clientY - startY;
        updateImageTransform();
    }
}

function dragTouch(e) {
    if (isDragging && currentZoom > 1 && e.touches.length === 1) {
        translateX = e.touches[0].clientX - startX;
        translateY = e.touches[0].clientY - startY;
        updateImageTransform();
        e.preventDefault();
    }
}

function endDrag() {
    isDragging = false;
}

// ============================================
// FILTROS
// ============================================
function inicializarFiltros() {
    const filtroEspecie = document.getElementById('filtroEspecie');
    const filtroEdad = document.getElementById('filtroEdad');
    const filtroTamaños = document.getElementById('filtroTamaños');
    const buscarNombre = document.getElementById('buscarNombre');

    if (filtroEspecie) filtroEspecie.addEventListener('change', aplicarFiltros);
    if (filtroEdad) filtroEdad.addEventListener('change', aplicarFiltros);
    if (filtroTamaños) filtroTamaños.addEventListener('change', aplicarFiltros);
    if (buscarNombre) buscarNombre.addEventListener('input', aplicarFiltros);
}

function aplicarFiltros() {
    const especie = document.getElementById('filtroEspecie')?.value || '';
    const edad = document.getElementById('filtroEdad')?.value || '';
    const tamaños = document.getElementById('filtroTamaños')?.value || '';
    const nombre = document.getElementById('buscarNombre')?.value.toLowerCase() || '';

    mascotasFiltradas = mascotas.filter(mascota => {
        if (especie && mascota.especie !== especie) return false;
        if (edad) {
            if (edad === '1-2' && (mascota.edad < 1 || mascota.edad > 2)) return false;
            if (edad === '3-5' && (mascota.edad < 3 || mascota.edad > 5)) return false;
            if (edad === '6+' && mascota.edad < 6) return false;
        }
        if (tamaños && mascota.tamaños !== tamaños) return false;
        if (nombre && !mascota.nombre.toLowerCase().includes(nombre)) return false;

        return true;
    });

    paginaActual = 1;
    renderizarMascotas();
}

// ============================================
// ESTADISTICA ANIMADA
// ============================================
function inicializarContadores() {
    const contadores = document.querySelectorAll('.counter');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animarContador(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    contadores.forEach(contador => observer.observe(contador));
}

function animarContador(elemento) {
    const target = parseInt(elemento.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            elemento.textContent = target;
            clearInterval(timer);
        } else {
            elemento.textContent = Math.floor(current);
        }
    }, 16);
}
// navbar
function inicializarNavbarScroll() {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// FORMULARIO
// ============================================
function inicializarFormularios() {
    // Formulario de adopcion
    const adopcionForm = document.getElementById('adopcionForm');
    if (adopcionForm) {
        adopcionForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                mostrarAlerta('Solicitud enviada exitosamente! Te contactaremos en 24-48 horas.', 'success');
                const modal = bootstrap.Modal.getInstance(document.getElementById('adopcionModal'));
                if (modal) modal.hide();
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // Formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                mostrarAlerta('Mensaje enviado exitosamente! Te responderemos en las proximas 24 horas.', 'success');
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

// ============================================
// ALERTAS
// ============================================
function mostrarAlerta(mensaje, tipo = 'info') {
    let alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.id = 'alertContainer';
        alertContainer.style.cssText = 'position: fixed; top: 100px; right: 20px; z-index: 9999; max-width: 400px;';
        document.body.appendChild(alertContainer);
    }

    const alertId = 'alert-' + Date.now();
    const alertHTML = `
        <div id="${alertId}" class="alert alert-${tipo} alert-dismissible fade show shadow" role="alert" style="animation: fadeInUp 0.3s ease;">
            <i class="fas fa-${tipo === 'success' ? 'check-circle' : tipo === 'danger' ? 'exclamation-circle' : 'info-circle'}"></i>
            ${mensaje}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    alertContainer.innerHTML += alertHTML;

    // Auto-cerrar despues de 5 segundos
    setTimeout(() => {
        const alert = document.getElementById(alertId);
        if (alert) {
            alert.classList.remove('show');
            setTimeout(() => alert.remove(), 300);
        }
    }, 5000);
}

function abrirGoogleMaps() {
    window.open('https://www.google.com/maps/search/Partido+de+La+Costa,+Buenos+Aires,+Argentina', '_blank');
}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
