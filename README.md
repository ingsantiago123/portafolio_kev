# Personal Portfolio

Este es un proyecto de portafolio personal construido con React y Tailwind CSS. El objetivo de este portafolio es mostrar mis proyectos, habilidades y proporcionar una forma de contacto.

## Estructura del Proyecto

El proyecto está organizado de la siguiente manera:

```
personal-portfolio
├── src
│   ├── components
│   │   ├── Header.tsx       # Componente de cabecera del portafolio
│   │   ├── Hero.tsx         # Componente de bienvenida
│   │   ├── Projects.tsx      # Componente que lista los proyectos
│   │   ├── About.tsx        # Componente con información personal
│   │   ├── Contact.tsx      # Componente de formulario de contacto
│   │   └── Footer.tsx       # Componente de pie de página
│   ├── pages
│   │   └── App.tsx          # Punto de entrada de la aplicación
│   ├── styles
│   │   └── globals.css      # Estilos globales
│   ├── types
│   │   └── index.ts         # Tipos e interfaces
│   └── main.tsx             # Renderiza el componente App
├── public                    # Archivos públicos
├── package.json              # Configuración de npm
├── tsconfig.json            # Configuración de TypeScript
├── tailwind.config.js       # Configuración de Tailwind CSS
├── postcss.config.js        # Configuración de PostCSS
├── vite.config.ts           # Configuración de Vite
└── README.md                # Documentación del proyecto
```

## Instalación

Para instalar las dependencias del proyecto, ejecuta el siguiente comando en la raíz del proyecto:

```
npm install
```

## Uso

Para iniciar el servidor de desarrollo, utiliza el siguiente comando:

```
npm run dev
```

Esto abrirá la aplicación en `http://localhost:3000`.

## Despliegue en GitHub Pages

Para desplegar el portafolio en GitHub Pages, sigue estos pasos:

1. Asegúrate de que tu proyecto esté configurado correctamente para el despliegue en GitHub Pages. Esto incluye agregar la propiedad `homepage` en el `package.json` con la URL de tu repositorio.

2. Ejecuta el siguiente comando para construir el proyecto:

```
npm run build
```

3. Luego, utiliza el siguiente comando para desplegar en GitHub Pages:

```
npm run deploy
```

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.

## Licencia

Este proyecto está bajo la Licencia MIT.