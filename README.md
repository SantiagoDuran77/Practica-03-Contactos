# Práctica 03 – Contactos

Aplicación móvil (Expo + React Native + TypeScript) que muestra una agenda de contactos. Permite:
- Listar contactos con avatar o inicial.
- Buscar por nombre o profesión (con normalización de acentos).
- Ver detalles rápidos al tocar un contacto mediante un Alert con acciones (Llamar, Email, Cerrar).
- Visual de tarjetas con soporte para empresa opcional.

Los datos son locales (mock) en `data/contacts.ts`, ideales para práctica o como base de un CRUD real.

## Capturas o demo
Si deseas, puedes añadir capturas en la carpeta `assets/` y enlazarlas aquí.

## Características
- Lista de contactos en tarjetas (componentes reutilizables).
- Búsqueda en tiempo real por nombre/profesión con normalización (quita acentos para coincidencias más flexibles).
- Alert con acciones rápidas al pulsar un contacto:
  - Llamar (actualmente registra en consola; ver Nota técnica para integrarlo con `Linking`).
  - Email (actualmente registra en consola).
- Diseño con NativeWind (Tailwind CSS para React Native) y Safe Area.
- Tipado fuerte con TypeScript (`types/Contact.ts`).

## Estructura del proyecto (resumen)
- `App.tsx`: Pantalla principal. Header, buscador, lista y Alert de acciones.
- `components/ContactCard.tsx`: Tarjeta individual de contacto.
- `data/contacts.ts`: Fuente de datos de ejemplo (mock).
- `types/Contact.ts`: Interface `Contact` con el contrato de datos.
- `tailwind.config.js`, `nativewind-env.d.ts`: Configuración de estilos con NativeWind.
- `package.json`: Scripts y dependencias del proyecto.

## Stack tecnológico
- Expo 54 (React Native 0.81)
- React 19 + TypeScript
- NativeWind 4 + Tailwind CSS 3
- react-native-safe-area-context

## Requisitos
- Node.js 18 o superior (recomendado LTS)
- npm (o yarn/pnpm)
- Dispositivo/emulador Android o iOS, o navegador para modo web
- Opcional: App Expo Go en tu dispositivo para probar por QR

## Instalación y ejecución
1. Instalar dependencias
   - `npm install`
2. Iniciar el proyecto (modo interactivo de Expo)
   - `npm run start`
3. Ejecutar en plataforma específica
   - Android: `npm run android`
   - iOS (solo macOS): `npm run ios`
   - Web: `npm run web`

Expo abrirá una interfaz donde puedes:
- Escanear el QR con Expo Go.
- Elegir plataforma (a, i, w) desde la terminal.

## Uso
- Barra de búsqueda: escribe para filtrar por nombre o profesión. Soporta acentos (p. ej., "García" coincide con "garcia").
- Tocar un contacto: se abre un Alert con opciones Llamar, Email o Cerrar.

## Modificar/Agregar contactos
- Edita `data/contacts.ts`.
- El tipo de dato está definido en `types/Contact.ts`:
  - `id: number`
  - `name: string`
  - `profession: string`
  - `phone: string`
  - `email: string`
  - `avatar: string`
  - `company?: string` (opcional)

## Estilos
- Se usa NativeWind (Tailwind) para clases utilitarias directamente en componentes RN.
- Ajusta tokens/temas en `tailwind.config.js`.

## Nota técnica: Acciones de Llamar/Email
Actualmente las acciones de Alert registran en consola. Para habilitar comportamiento real:
- Llamar: usar `Linking.openURL('tel:+525550101')`.
- Email: usar `Linking.openURL('mailto:correo@ejemplo.com')`.

Ejemplo mínimo:
```
import { Linking } from 'react-native';
Linking.openURL(`tel:${contact.phone}`);
Linking.openURL(`mailto:${contact.email}`);
```

También puedes integrar bibliotecas de terceros para mayor control (p. ej., composición de emails con asunto/cuerpo).

## Posibles mejoras
- Persistencia local (AsyncStorage/SQLite) o backend (API REST/GraphQL).
- Crear/editar/eliminar contactos.
- Ordenar y agrupar por empresa/profesión.
- Tests unitarios y de componentes.

## Licencia
Este proyecto está licenciado bajo la Licencia MIT. Consulta el archivo [LICENSE](./LICENSE) para más detalles.
