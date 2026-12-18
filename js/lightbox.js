function lightbox() {
    const dialog = document.querySelector('.imagen-light');
    if (!dialog) return;

    const projects = {
        megametal: {
            title: 'MegaMetal',
            description: 'MegaMetal es una página web estática desarrollada con Bootstrap como ejercicio práctico de aprendizaje del framework en el ámbito del desarrollo front-end. El proyecto simula un Blog dedicado a la banda de power metal sinfónico Rhapsody of Fire, integrando contenido biográfico, multimedia, navegación estructurada y diseño responsivo.'
        },
        cocina: {
            title: 'Cocina',
            description: 'Proyecto de práctica front-end que simula un Blog de recetas con diseño rústico. Incluye cabecera temática, menú lateral con galería de favoritos, sección de enlaces y un artículo principal (Pastel Selva Negra Clásico) con imagen, descripción y comentarios. Desarrollado con HTML5, CSS3 y Foundation como ejercicio de maquetación y diseño responsivo.'
        },
        turismo: {
            title: 'Turismo',
            description: 'es una página web estática desarrollada con Materialize como ejercicio práctico de aprendizaje en el desarrollo front-end. El proyecto simula un portal turístico y de viajes, presentado sobre un fondo panorámico de playa y cielo despejado, con una interfaz moderna basada en los principios de Material Design y diseño responsivo'
        },
        boletasrifa: {
            title: 'Boletas para rifas',
            description: 'Esta una pequeña aplicación web desarrollada con HTML, CSS, JavaScript y LaTeX orientada a la creación y gestión de boletas para rifas. La aplicación permite configurar los datos de la rifa y genera las boletas en un archivo PDF listo para imprimir y recortar, utilizando LaTeX para la composición tipográfica del documento final.'
        },
        matrices: {
            title: 'Calculadora de matrices',
            description: 'Proyecto de práctica que permite ingresar dos matrices (A y B), definir sus dimensiones y realizar operaciones como suma, resta y multiplicación, mostrando la matriz resultante y datos complementarios. Desarrollado con HTML5, CSS3 y JavaScript como ejercicio para aprender a resolver problemas matemáticos mediante lógica de programación.'
        },
        arkanoid: {
            title: 'Juego clon de Arkanoid',
            description: 'Multiblaster es un juego web tipo Arkanoid (rompe ladrillos) desarrollado como proyecto de práctica, en el que se empleó inteligencia artificial como apoyo para la generación de imágenes. El juego consta de 3 niveles y combina la jugabilidad clásica con elementos educativos: cada victoria otorga un dato curioso sobre la industria de los videojuegos y, al perder una vida, se plantea un desafío de tablas de multiplicar que permite conservar la vida y continuar la partida si se responde correctamente.'
        },
        disruptivas: {
            title: 'Tecnologías disruptivas',
            description: 'MarketSense AI es una aplicación web estática desarrollada como proyecto de aprendizaje sobre tecnologías disruptivas, orientada a la implementación de inteligencia artificial en un caso práctico: un modelo predictivo de ventas de e-books. Para ello se emplearon modelos gratuitos de IA y se diseñó una interfaz que permite ingresar los datos del producto y del contexto de mercado para estimar su potencial de ventas.'
        },
        proyectojs: {
            title: 'ProyectoJS',
            description: 'Este un proyecto web desarrollado con HTML5, CSS3 y JavaScript como ejercicio práctico para fortalecer la comprensión del desarrollo web front-end. El sitio integra componentes dinámicos e interactivos y ofrece tres tipos de apariencia (temas visuales) que demuestran la versatilidad del diseño mediante la combinación de estructuras HTML, hojas de estilo CSS y lógica en JavaScript.',
            images: [
                './img/proyectos/fullstack/projectojs.jpg',
                './img/proyectos/fullstack/projectojs2.jpg',
                './img/proyectos/fullstack/projectojs3.jpg'
            ]
        }
    };

    document.querySelectorAll('.gallery-item').forEach((button) => {
        button.addEventListener('click', () => {
            const project = projects[button.dataset.project];
            if (!project) return;

            dialog.querySelector('#project-title').textContent = project.title;
            dialog.querySelector('#project-description').textContent = project.description;
            const sources = project.images || [button.querySelector('img').getAttribute('src')];
            const images = sources.map((src, index) => {
                const figure = document.createElement('figure');
                const image = document.createElement('img');
                image.src = src;
                image.alt = project.images ? `${project.title}: apariencia ${index + 1}` : project.title;
                figure.append(image);
                if (project.images) {
                    const caption = document.createElement('figcaption');
                    caption.textContent = `Apariencia ${index + 1}`;
                    figure.append(caption);
                }
                return figure;
            });
            dialog.querySelector('.project-images').replaceChildren(...images);
            dialog.showModal();
            dialog.scrollTop = 0;
            document.body.classList.add('project-open');
        });
    });

    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => document.body.classList.remove('project-open'));
}

export { lightbox };
