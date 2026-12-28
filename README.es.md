<p align="center">
  <img height="150" src="assets/icon-512.png" alt="Icono de iChaos" />
</p>

<h1 align="center">iChaos</h1>

<p align="center"><strong>Firma, instala, renueva y gestiona apps iOS desde tu Mac.</strong><br />
Firma automática de Xcode o Apple ID con Anisette local/remoto. App nativa SwiftUI, motor Rust, JIT para patrocinadores con servidor JIT local, permisos conservados y un tweak para LiveContainer.</p>

<p align="center">
  <img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-black?logo=apple&logoColor=white" />
  <img alt="Apple silicon" src="https://img.shields.io/badge/Apple%20silicon-arm64-blue" />
  <img alt="SwiftUI" src="https://img.shields.io/badge/UI-SwiftUI-F05138?logo=swift&logoColor=white" />
  <img alt="Motor Rust" src="https://img.shields.io/badge/engine-Rust-000000?logo=rust&logoColor=white" />
  <img alt="Versión 1.0.0" src="https://img.shields.io/badge/versi%C3%B3n-1.0.0-informational" />
  <a href="https://github.com/sponsors/YanxReal"><img alt="Patrocinar a YanxReal" src="https://img.shields.io/badge/Patrocinar-YanxReal-ea4aaa?logo=githubsponsors&logoColor=white" /></a>
  <a href="https://www.patreon.com/YanxReal"><img alt="Patreon YanxReal" src="https://img.shields.io/badge/Patreon-YanxReal-F96854?logo=patreon&logoColor=white" /></a>
</p>

<p align="center"><a href="README.md">English</a> · <strong>Español</strong></p>

<p align="center">
  <a href="#visión-general">Visión general</a> •
  <a href="#funciones">Funciones</a> •
  <a href="#requisitos">Requisitos</a> •
  <a href="#descargar">Descargar</a> •
  <a href="#instalar">Instalar</a> •
  <a href="#actualizaciones-automáticas">Actualizaciones</a> •
  <a href="#sitio-web">Sitio web</a> •
  <a href="#inicio-rápido">Inicio rápido</a> •
  <a href="#solución-de-problemas">Problemas</a> •
  <a href="#apoyar-el-proyecto">Apoyar</a>
</p>

---

## Visión general

**iChaos** es una app para macOS que firma, instala, renueva y organiza apps iOS en un iPhone, iPad o en el propio Mac Apple silicon («Diseñado para iPad»). Combina tres métodos de firma con Apple ID, una interfaz nativa en SwiftUI y un motor Rust de línea de comandos, así que lo mismo que haces desde la app se puede automatizar desde scripts.

Este repositorio público aloja la **[web oficial de iChaos](https://yanxreal.github.io/iChaos/)**, las descargas, las notas de versión y el **[feed de actualizaciones de Sparkle](https://raw.githubusercontent.com/YanxReal/iChaos/main/appcast.xml)**. El código fuente de la aplicación se mantiene en un repositorio privado.

| Método | Cómo firma |
| --- | --- |
| **Xcode** | Usa la cuenta Apple ID ya iniciada en Xcode. Un proyecto auxiliar mínimo hace que Xcode registre el App ID, el dispositivo y el perfil; iChaos parchea el contenido de la app, firma con `codesign`, verifica y guarda un workspace para renovar la firma más adelante. iChaos no pide contraseña ni 2FA. |
| **Anisette (local)** | Inicias sesión una vez con Apple ID (SRP + 2FA) usando datos Anisette generados localmente con el motor CoreADI de macOS incluido. Registra el dispositivo, crea o reutiliza el certificado Apple Development, registra el App ID y el perfil, firma e instala. |
| **Remote** | El mismo flujo de Apple ID, pero los datos Anisette vienen de un servidor remoto elegido en tiempo de ejecución desde un catálogo JSON. Su sesión, claves, identidad Anisette e instalaciones gestionadas son independientes de Anisette local. |

En **Instalar** también están **Ad-hoc** (sin Apple ID) y **Normal Install** (instala una IPA ya firmada sin volver a firmarla).

iChaos añade además:

- **Fuentes AltStore/SideStore** (`Fuentes`): añadir URLs de repositorios, explorar fuentes sugeridas y propias e instalar actualizaciones solo de apps gestionadas por iChaos.
- **Editor de permisos y entitlements**: los entitlements originales se leen antes de parchear y se conservan en Xcode, Anisette, Remote y Ad-hoc; un catálogo con búsqueda de permisos públicos permite ajustar valores predeterminados y valores o usar un plist personalizado.
- **JIT para patrocinadores**: los patrocinadores activos verificados desbloquean una sección **JIT** desplegable en **Apps** para apps instaladas fuera de la App Store con `get-task-allow` (USB o Wi-Fi, descarga y montaje automáticos de la DDI, manejadores Universal/Legacy y scripts JS personalizados), además de un servidor JIT local compatible con **SideJITServer / JITStreamer 2.0**.
- **Integración con LiveContainer**: un tweak empaquetado opcional añade a LiveContainer (independiente o con SideStore) una hoja oscura rediseñada con pestañas **Renovar / JIT**. Renueva apps gestionadas por Bonjour, controla el servidor JIT local, copia su URL/UDID, pide JIT para cualquier app elegible y permite desinstalar manteniendo pulsado con confirmación.
- **Servidor Anisette local** para SideStore por LAN, con catálogo `/servers.json`.
- **Gestión de apps**: renovación automática de firmas, refrescar todas las apps, certificados, perfiles de aprovisionamiento y exportación de IPA.
- **Recuperación de conexión**: reinicia CoreDevice, RemotePairing y usbmuxd de macOS desde la barra lateral sin reiniciar el Mac cuando un iPhone en red no aparece en usbmuxd ni en JIT.
- **Actualizaciones automáticas** (Sparkle 2, firmadas con EdDSA): comprueba y descarga nuevas versiones de iChaos desde GitHub Releases desde la barra de menús, Sobre iChaos o Ajustes.
- **Interfaz bilingüe** (español/inglés) con cambio de idioma en vivo y un motor CLI completo bajo `bin/ichaos` en compilaciones desde el código fuente.

> **Sin afiliación** con Apple, SideStore, AltStore, LiveContainer ni Xcode. Úsalo solo con apps y cuentas que tengas permitido firmar.

## Funciones

| | |
| --- | --- |
| **Tres métodos Apple ID** | Firma automática de Xcode, Anisette local y Remote independiente. |
| **Ad-hoc y Normal Install** | Firmar sin Apple ID o instalar una IPA ya firmada sin modificarla. |
| **Instalación desde IPA o fuentes** | Elige un archivo `.ipa` o explora repositorios AltStore/SideStore en `Fuentes`. |
| **Fuentes** | Sugerencias (SideStore Community, AltStore, LiveContainer), URLs propias, caché, búsqueda, filtros y detección de actualizaciones para apps gestionadas. |
| **Panel de Apps** | Apps instaladas y firmas por dispositivo, caducidad, auto-renovación, refrescar todas, abrir, desinstalar y exportar IPA. |
| **Permisos y entitlements** | Entitlements originales conservados en Xcode, Anisette, Remote y Ad-hoc; catálogo con búsqueda, controles predeterminado/activado/desactivado, editor de valores y plist personalizado. |
| **Tweak de LiveContainer 2.0** | Hoja oscura rediseñada inspirada en la introducción con pestañas **Renovar / JIT**: renueva una app o todas, controla el servidor JIT local, copia su URL/UDID, pide JIT para cualquier app elegible, muestra la sesión activa y permite desinstalar manteniendo pulsado con confirmación. |
| **Servidor Anisette local** | Servidor V1/V3 en la Mac para SideStore, con `/servers.json`. |
| **Certificados y perfiles** | Exporta certificados Apple Development como `.p12`, `.cer` o `.pem` y perfiles `.mobileprovision`. |
| **Recuperación de conexión** | Reinicia CoreDevice, RemotePairing y usbmuxd desde la barra lateral para recuperar iPhones en red sin reiniciar el Mac. |
| **App nativa macOS** | SwiftUI, barra de menús, menú del Dock, segundo plano, abrir al inicio, actualizaciones Sparkle y consola de registro. |
| **Verificación opcional de patrocinio** | Inicia sesión en **Ajustes → Patrocinio** con GitHub Sponsors o Patreon para verificar una membresía activa; la sesión se guarda cifrada en este Mac y los patrocinadores verificados ven una tarjeta de agradecimiento. No hace falta cuenta para el uso normal; los patrocinadores verificados también desbloquean JIT en **Apps** y en el tweak de LiveContainer. |
| **JIT solo para patrocinadores** | Los patrocinadores activos verificados pueden activar la compilación Just-In-Time en apps instaladas fuera de la App Store desde la sección **JIT** desplegable en **Apps** (cerrada por defecto) o desde el tweak emparejado de LiveContainer: USB/Wi-Fi, descarga y montaje automáticos de la DDI, manejadores nativos Universal/Legacy, scripts JS personalizados opcionales, control para detener y un servidor local **SideJITServer / JITStreamer 2.0** integrado. Consulta las [preguntas frecuentes](https://yanxreal.github.io/iChaos/#faq). |
| **Motor Rust** | Motor nativo de firma en Rust detrás de la app; las compilaciones desde el código fuente también lo exponen como CLI (`bin/ichaos`) con salida JSON para scripting. |

## Requisitos

- **macOS 14 o superior en Apple silicon** (el destino Mac «Diseñado para iPad» requiere Apple silicon).
- **Xcode** instalado y abierto al menos una vez para el modo **Xcode**, con tu Apple ID en *Xcode → Ajustes → Cuentas*. Xcode gestiona el certificado, los App IDs y los perfiles de ese modo.
- **Apple ID con verificación en dos pasos** para los modos Anisette/Remote (no hace falta añadir la cuenta a Xcode).
- **iPhone/iPad** para destinos iOS: desbloqueado, con el modo desarrollador activado, conectado por USB y confiado en este Mac.
- **IPAs desencriptadas** (no FairPlay/App Store cifradas) para volver a firmar; para los modos Apple ID el binario principal debe ser arm64.

### Límites de la cuenta gratuita

- Los perfiles de aprovisionamiento caducan a los **7 días**.
- Máximo **3 apps activas** por dispositivo/cuenta.
- Máximo **10 App IDs nuevos cada 7 días**.
- No se admiten capacidades de pago (HealthKit, Push, iCloud, etc.); App Groups y Keychain Sharing sí funcionan.
- En modo Anisette las extensiones se firman con el perfil principal por defecto para no gastar App IDs extra.

## Descargar

Consigue la última versión en la [página de Releases](https://github.com/YanxReal/iChaos/releases/latest). Cada versión publica:

- `iChaos-<version>-<build>.dmg` — instalador manual con acceso directo a Aplicaciones y un `README.txt` bilingüe (inglés y español).
- `iChaos-<version>-<build>.dmg.sha256` — checksum SHA-256 del DMG.
- `iChaos-<version>-<build>.zip` — archivo de actualización automática de Sparkle firmado con EdDSA.

Verifica el DMG antes de abrirlo:

```sh
shasum -a 256 -c iChaos-<version>-<build>.dmg.sha256
```

## Instalar

1. Abre el DMG y arrastra **iChaos** a **Aplicaciones** (o descomprime el archivo y mueve `iChaos.app` allí).
2. Abre iChaos desde Aplicaciones.
3. Elige una IPA, selecciona un método de firma y pulsa instalar.

### Primer arranque: firma ad-hoc y cuarentena

Las versiones publicadas están **firmadas ad-hoc y no están notarizadas**, así que macOS Gatekeeper puede bloquear el primer inicio. Usa cualquiera de estas opciones:

- **Abrir de todos modos (recomendado):** abre **Ajustes del Sistema → Privacidad y seguridad**, baja hasta Seguridad, pulsa **Abrir de todos modos** junto al aviso de iChaos y confirma **Abrir**.
- **Quitar la cuarentena desde Terminal:**

  ```sh
  xattr -dr com.apple.quarantine /Applications/iChaos.app
  open /Applications/iChaos.app
  ```

  Si macOS sigue diciendo que la app está dañada, borra todos los atributos extendidos:

  ```sh
  xattr -cr /Applications/iChaos.app
  open /Applications/iChaos.app
  ```

El DMG incluye estas mismas instrucciones en inglés y español en `README.txt`, y las notas generadas de cada versión también las añaden.

## Actualizaciones automáticas

La app usa [Sparkle 2](https://sparkle-project.org/) y lee el feed de actualizaciones desde:

```text
https://raw.githubusercontent.com/YanxReal/iChaos/main/appcast.xml
```

Cada archivo publicado (`iChaos-<version>-<build>.zip`) está firmado con la clave EdDSA de Sparkle; la clave pública va incrustada en iChaos (`SUPublicEDKey`). La acción fija **Buscar actualizaciones… / Check for Updates…** está disponible en la barra de menús, la ventana Acerca de y Ajustes, y las comprobaciones automáticas están activadas por defecto. Las descargas DMG son para instalaciones manuales; Sparkle usa el archivo ZIP firmado.

## Sitio web

La web oficial vive en este repositorio y se publica con GitHub Pages en **[yanxreal.github.io/iChaos](https://yanxreal.github.io/iChaos/)**. Incluye la visión general, métodos de firma, capturas, requisitos, guía de instalación en tres pasos, comando de cuarentena con botón de copiar, preguntas frecuentes, enlaces de apoyo e interfaz bilingüe inglés/español.

```text
├── index.html                      Página web
├── styles.css, app.js, i18n.js     Estilos, interacciones y traducciones inglés/español
├── assets/                         Icono de la app, favicon y capturas
├── llms.txt, robots.txt            Contexto para IA y reglas para rastreadores
├── README.md, README.es.md         README público en inglés y español
├── appcast.xml                     Feed de actualizaciones de Sparkle (lo actualizan las releases)
└── .github/workflows/release.yml   Flujo de publicación manual de releases
```

## Inicio rápido

1. **Abre `iChaos.app`** y completa la breve introducción.
2. **Elige el destino** en la barra lateral (*DESTINO*): un iPhone/iPad conectado o este Mac («Diseñado para iPad»). La cabecera de cada página muestra el estado del dispositivo. Si un iPhone en red aparece en Finder pero JIT no lo ve, pulsa **Reiniciar servicios de conexión** al final de la barra lateral.
3. **Instala una app** desde **Instalar**:
   - elige una IPA (o ve a **Fuentes → Explorar apps**),
   - selecciona el método (**Xcode**, **Anisette**, **Remote**, **Ad-hoc** o **Normal**),
   - revisa Bundle ID, nombre, versión, icono y extensiones; usa **Opciones avanzadas → Permisos y entitlements** para revisar permisos o indicar un plist personalizado,
   - pulsa el botón principal de instalación. Para LiveContainer, el botón principal es **Instalar + menú de renovación**, que añade el tweak; **Instalar** queda como opción secundaria sin el menú.
4. **Gestiona, renueva y amplía** desde **Apps**: apps instaladas y firmas gestionadas del dispositivo, renueva una app o **Refrescar todas las apps**, y despliega **JIT** (patrocinadores activos) para activar la compilación Just-In-Time o su servidor local. La actualización automática comprueba cada 15 minutos y renueva firmas con 3 días o menos.
5. **Extras opcionales**:
   - **Fuentes**: añade repositorios AltStore/SideStore/LiveContainer, explora apps y actualiza solo las gestionadas por iChaos.
   - **Tweak de LiveContainer**: empareja una vez desde **Ajustes → LiveContainer** para renovar apps, controlar el servidor JIT local, pedir JIT para apps elegibles y desinstalar manteniendo pulsado.
   - **Anisette Server**: inicia el servidor Anisette local para SideStore y crea sus archivos de emparejamiento y Anisette.
   - **Certificados**: exporta certificados y perfiles de aprovisionamiento.
   - **Ajustes**: equipo de firma, idioma, inicio/segundo plano y puente de LiveContainer.

## Solución de problemas

- **Gatekeeper bloquea el primer arranque**: usa **Ajustes del Sistema → Privacidad y seguridad → Abrir de todos modos**, o quita la cuarentena con `xattr -dr com.apple.quarantine /Applications/iChaos.app`. Si macOS dice que la app está dañada, ejecuta `xattr -cr /Applications/iChaos.app` y vuelve a abrirla.
- **`-20970` al iniciar sesión con Apple ID**: Apple empezó a exigir identificar la app en `init`/`complete`; iChaos ya lo envía. Para SideStore 0.7.0, usa otro flujo de servidor/cuenta o las notas del IPA parcheado en la documentación privada del código fuente.
- **`-29004` error de identidad**: renueva la identidad Anisette (cerrar/iniciar sesión) o cambia de servidor; el motor reintenta hasta 20 identidades.
- **Una fuente devuelve HTTP 403**: algunos repositorios de terceros están detrás de un reto de navegador. Prueba otra fuente o abre la URL en un navegador para comprobar que es un JSON AltSource.
- **No aparece el botón de LiveContainer**: instala o renueva LiveContainer desde **Instalar → Instalar + menú de renovación** (su botón principal) con esta versión de iChaos.
- **LiveContainer no encuentra el Mac**: mantén iChaos abierto, activa **Ajustes → LiveContainer → Puente de renovación** y usa la misma Wi‑Fi/LAN; permite el acceso a red local si macOS lo pregunta.
- **El JIT de LiveContainer pide patrocinio**: verifica una cuenta de patrocinador activa en **Ajustes → Patrocinio** en el Mac. Las acciones JIT del tweak dependen de ese patrocinio y se detienen cuando caduca.

Encontrarás más respuestas en las [preguntas frecuentes](https://yanxreal.github.io/iChaos/#faq); informa de fallos o pide funciones en [Incidencias](https://github.com/YanxReal/iChaos/issues).

## Apoyar el proyecto

iChaos es un proyecto independiente, sin anuncios, cuentas obligatorias ni versión de pago. El patrocinio es opcional y ayuda a cubrir el desarrollo, las pruebas y la infraestructura de publicación.

- [GitHub Sponsors](https://github.com/sponsors/YanxReal) — mensual o único
- [Patreon](https://www.patreon.com/YanxReal)
- [Discord](https://discord.gg/Mzn8PTGrgx) — comunidad, soporte y discusión

La tarjeta de patrocinio compartida en **Ajustes**, **Sobre iChaos** y el paso 2 de **Instalar** enlaza ambas páginas y la web oficial, [`yanxreal.github.io/iChaos/`](https://yanxreal.github.io/iChaos/). La verificación de patrocinio es opcional: abre **Ajustes → Patrocinio**, inicia sesión con GitHub o Patreon en tu navegador predeterminado y iChaos comprobará si tienes una membresía activa. La sesión se guarda cifrada y vinculada a este Mac; mientras la membresía esté verificada como activa, la tarjeta de apoyo cambia por una tarjeta de agradecimiento y se desbloquea la sección **JIT** solo para patrocinadores en **Apps**. Al cerrar sesión se borra la sesión. Todo lo demás funciona sin cuenta.

¿Prefieres ayudar de otra forma? Dale una estrella al repositorio, informa de un fallo con pasos claros o prueba instalaciones, fuentes y LiveContainer. Escribe a [@YanxReal](https://github.com/YanxReal) o abre una incidencia.

## Créditos

iChaos se apoya en gran trabajo de código abierto:

- [Sideroad](https://github.com/jleroy/sideroad) (MIT) para autenticación Apple ID, firma y empaquetado, incluido con parches locales.
- [Sparkle](https://sparkle-project.org/) 2.11.1 (MIT) para actualizaciones firmadas con EdDSA.
- [idevice](https://github.com/jkcoxson/idevice) (MIT) y [srp](https://github.com/RustCrypto/PAKEs) (MIT/Apache-2.0) para emparejamiento de dispositivos y SRP, incluidos con parches locales.
- [anisette-server-rs](https://github.com/fdkevin0/anisette-server-rs) (GPL-2.0-only) para el servidor Anisette local, ejecutado como binario separado con parches locales.
- iChaos usa las herramientas del sistema de Apple (`devicectl`, `codesign`, `xcodebuild`, etc.) y no empaqueta `libimobiledevice`/`usbmuxd`.

## Contribuir

El código fuente de la aplicación se mantiene en un repositorio privado. Los informes de fallos, peticiones de funciones y mejoras a esta web pública, documentación y flujo de publicación son bienvenidos mediante [Incidencias](https://github.com/YanxReal/iChaos/issues) y pull requests.
