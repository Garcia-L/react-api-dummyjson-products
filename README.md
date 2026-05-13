# React: Busqueda de productos y consumo de API 

Este proyecto es un ejercicio práctico de desarrollo Frontend, desde el consumo de datos de una API externa (DummyJSON).

## 🎯 Objetivos del Proyecto
El propósito de este ejercicio es demostrar el dominio de los Hooks fundamentales de React y la implementación de patrones de optimización para mejorar la experiencia de usuario (UX).

## 🛠️ Tecnologías y Conceptos Aplicados
*   **React (Vite/CDN):** Construcción de interfaces declarativas.
*   **Debounce Pattern:** Implementación de un temporizador con `setTimeout` dentro de un `useEffect` para reducir la carga de peticiones al servidor.
*   **Optimización con `useMemo`:** Memorización de filtros para evitar cálculos innecesarios en cada renderizado.
*   **Gestión de Estados:** Uso de `useState` para controlar datos, estados de carga (loading) y manejo de errores.
*   **CSS Modules:** Estilos encapsulados para evitar colisiones en el scope global y facilitar la mantenibilidad.
*   **Asynchronous JavaScript:** Consumo de APIs mediante `fetch` y `async/await` con manejo de excepciones.

## 🚀 Características
- **Búsqueda Inteligente:** El sistema espera a que el usuario deje de escribir para ejecutar el filtro.
- **Feedback Constante:** Mensajes claros de carga y validación de errores de conexión.
- **Arquitectura Limpia:** Separación de la lógica de obtención de datos (Services/Utils) de la lógica de los componentes.
- **Diseño Flexible:** Contenedores con Flexbox centrados que mantienen la alineación de la última fila.
