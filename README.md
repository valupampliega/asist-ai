# AsistAI: Emergency Response Companion

[![Powered by Next.js](https://img.shields.io/badge/Powered%20by-Next.js-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Built with Firebase](https://img.shields.io/badge/Built%20with-Firebase-orange?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![Styled with Tailwind CSS](https://img.shields.io/badge/Styled%20with-Tailwind%20CSS-blue?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

**AsistAI** es una Progressive Web App (PWA) impulsada por IA, diseñada para ofrecer guía inmediata y paso a paso en emergencias médicas, junto con recursos de aprendizaje interactivos para preparar a los usuarios ante situaciones críticas.

## 📜 Descripción General

En un momento de crisis, tener acceso rápido a la información correcta puede salvar vidas. AsistAI actúa como un compañero de respuesta a emergencias, utilizando el poder de la IA de Gemini para proporcionar instrucciones claras y tranquilizadoras. Además, la aplicación incluye una sección de aprendizaje y gamificación para que los usuarios puedan adquirir y practicar habilidades de primeros auxilios de una manera atractiva y efectiva.

## ✨ Características Principales

-   **🤖 Asistente de Chat IA**: Proporciona instrucciones de emergencia en tiempo real, paso a paso, basadas en la descripción del usuario.
-   **⚡ Acciones de Emergencia Rápidas**: Botones de acceso directo para llamar a servicios de emergencia (107), notificar a contactos y encontrar hospitales cercanos.
-   **📚 Sección de Aprendizaje Offline**: Guías detalladas y visuales para procedimientos como RCP, atragantamiento, convulsiones y desmayos, accesibles sin conexión a internet.
-   **🎮 Gamificación y Quizzes**: Desafíos interactivos y cuestionarios generados por IA para reforzar el aprendizaje y poner a prueba los conocimientos.
-   **👤 Perfil de Usuario**: Permite a los usuarios guardar datos médicos personales, gestionar contactos de emergencia y configurar preferencias de la aplicación.
-   **📋 Registro de Eventos**: Guarda un historial de las interacciones de emergencia para su posterior consulta en el perfil del usuario.

## 🛠️ Stack Tecnológico

-   **Framework**: [Next.js](https://nextjs.org/) (con App Router)
-   **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
-   **Backend y Base de Datos**: [Firebase](https://firebase.google.com/) (Authentication y Firestore)
-   **Inteligencia Artificial**: [Google AI - Gemini](https://ai.google.dev/) a través de [Genkit](https://firebase.google.com/docs/genkit)
-   **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
-   **Componentes UI**: [ShadCN/UI](https://ui.shadcn.com/)
-   **PWA**: [next-pwa](https://www.npmjs.com/package/next-pwa)

## 🚀 Cómo Empezar

Sigue estas instrucciones para configurar y ejecutar el proyecto en tu entorno de desarrollo local.

### Prerrequisitos

-   [Node.js](https://nodejs.org/) (versión 18 o superior)
-   [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)

### Instalación

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/tu-usuario/asist-ai.git
    ```

2.  **Navega al directorio del proyecto:**
    ```bash
    cd asist-ai
    ```

3.  **Instala las dependencias:**
    ```bash
    npm install
    ```

### Ejecución

Una vez instaladas las dependencias, puedes iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:9002`.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.
