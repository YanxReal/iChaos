(() => {
  "use strict";

  const translations = {
    "en": {
      "meta.title": "iChaos — Your iOS apps, always ready on iPhone, iPad and Mac",
      "meta.description": "iChaos makes signing, installing and renewing iOS apps effortless on iPhone, iPad and Mac — with preserved entitlements, sponsor JIT, a local JIT server and a powerful LiveContainer companion.",
      "meta.ogLocale": "en_US",
      "meta.imageAlt": "The iChaos Install screen on macOS.",
      "skip": "Skip to content",
      "brand.home": "iChaos home",
      "nav.label": "Primary",
      "nav.menu": "Menu",
      "nav.open": "Open navigation",
      "nav.features": "Features",
      "nav.screens": "Screenshots",
      "nav.signing": "Signing",
      "nav.download": "Download",
      "nav.support": "Support",
      "nav.faq": "FAQ",
      "nav.cta": "Download",
      "lang.label": "Language",
      "hero.eyebrow": "Your iOS apps, always ready",
      "hero.title1": "Sign. Install.",
      "hero.title2": "Forget the rest.",
      "hero.lead": "iChaos puts your favorite apps on your iPhone, iPad or Mac without making you wrestle with certificates, profiles or expiring signatures. Preserve permissions, enable JIT, manage apps from LiveContainer — and let renewals happen on their own.",
      "hero.download": "Download for macOS",
      "hero.more": "See what's inside",
      "hero.support": "Support the project",
      "hero.pillsLabel": "Platform highlights",
      "hero.pill1": "macOS 14+",
      "hero.pill2": "Apple silicon",
      "hero.pill3": "JIT + LiveContainer",
      "hero.pill4": "Entitlements kept",
      "hero.imageAlt": "The iChaos Install screen, with a simple three-step flow to install an app on the selected device.",
      "hero.chipConnected": "Connected",
      "hero.chipDevices": "iPhone · iPad · Mac",
      "hero.chipSigned": "Ready",
      "hero.chipRenew": "Renews itself",
      "highlights.1.title": "Your way",
      "highlights.1.body": "Five ways to sign, one simple app.",
      "highlights.2.title": "Renews itself",
      "highlights.2.body": "Your apps keep working without you having to remember a thing.",
      "highlights.3.title": "Yours alone",
      "highlights.3.body": "Accounts, keys and original entitlements stay with your apps.",
      "highlights.4.title": "Speaks your language",
      "highlights.4.body": "Spanish and English, instantly.",
      "features.eyebrow": "Features",
      "features.title": "Everything you need, without having to think about it.",
      "features.lead": "Everything from signing and permissions to JIT, LiveContainer and self-healing connections — designed to feel like a tap, not a project.",
      "features.1.title": "Signing, your way",
      "features.1.body": "Xcode automatic signing, local or remote Anisette, Ad-hoc and Normal Install — plus a built-in LAN Anisette server for SideStore. Export certificates and profiles whenever you need them.",
      "features.2.title": "Permissions, preserved",
      "features.2.body": "Original entitlements survive every signing method. Review public permissions in a searchable catalog, choose default, on or off, edit values or supply a custom plist.",
      "features.3.title": "JIT + local server",
      "features.3.body": "Active sponsors unlock JIT inside Apps: USB or Wi-Fi, automatic DDI download and mount, Universal/Legacy handlers, custom JS scripts and a built-in SideJITServer / JITStreamer 2.0 local server.",
      "features.4.title": "LiveContainer, supercharged",
      "features.4.body": "Open the redesigned dark sheet in LiveContainer to renew apps, turn the local JIT server on or off, copy its URL and UDID, request JIT for any eligible app and long-press to uninstall.",
      "features.5.title": "Self-healing connections",
      "features.5.body": "Restart CoreDevice, RemotePairing and usbmuxd from the sidebar without rebooting your Mac. When a network iPhone is hidden from JIT, iChaos tells you exactly what to do.",
      "features.6.title": "A world of apps, one tap away",
      "features.6.body": "Browse AltStore, SideStore and LiveContainer sources, find what you want and send it straight to Install. Suggestions, search, caching and updates are built in.",
      "features.7.title": "Always up to date",
      "features.7.body": "See what's installed and when it expires at a glance, then renew one app or all of them — with automatic renewal when 3 days or less remain.",
      "features.8.title": "Beautiful outside, ready inside",
      "features.8.body": "A native Mac app with menu-bar and Dock access, background operation and automatic updates, so you're always on the latest version without hunting around.",
      "features.9.title": "Private by default",
      "features.9.body": "Team IDs stay masked until you reveal them, build outputs strip local paths and sponsor sessions are encrypted for this Mac. No ads, no tracking.",
      "signing.eyebrow": "Ways to sign",
      "signing.title": "However you like it.",
      "signing.lead": "Three ways to sign in with Apple, plus two shortcuts for when you just want to get going. Switch whenever you like — each keeps its own space.",
      "signing.1.title": "Xcode",
      "signing.1.subtitle": "The classic",
      "signing.1.body": "If you already use Xcode, this is the smoothest path. iChaos borrows your account and quietly handles the rest.",
      "signing.1.tag1": "No passwords asked",
      "signing.1.tag2": "Works with more apps",
      "signing.1.tag3": "Zero friction",
      "signing.2.title": "Anisette",
      "signing.2.subtitle": "Just you and your Mac",
      "signing.2.body": "Sign in once and you're set. Everything happens on your Mac, without depending on anyone else.",
      "signing.2.tag1": "On your Mac",
      "signing.2.tag2": "Fast & private",
      "signing.2.tag3": "Your own space",
      "signing.3.title": "Remote",
      "signing.3.subtitle": "A change of scenery",
      "signing.3.body": "Great if you'd rather use a remote server. Your account and apps stay yours, in their own separate space.",
      "signing.3.tag1": "Pick your server",
      "signing.3.tag2": "Totally independent",
      "signing.3.tag3": "No strings",
      "signing.extraTitle": "And a couple of shortcuts",
      "signing.extraBody": "Ad-hoc mode exports an IPA without installing it, and Normal Install drops in an already-signed app untouched. There's a command line version too, if you like living in the terminal.",
      "screens.eyebrow": "Screenshots",
      "screens.title": "Looks good. Feels easy.",
      "screens.lead": "An interface you get at first glance. Open, choose, install — and if anything needs your attention, it says so clearly.",
      "screens.1.title": "Install",
      "screens.1.body": "Pick your IPA and let iChaos do the rest.",
      "screens.1.alt": "The iChaos Install screen on macOS.",
      "screens.2.title": "Sources",
      "screens.2.body": "Find new apps without leaving home.",
      "screens.2.alt": "The iChaos Sources screen with added AltStore, SideStore and LiveContainer sources and a browsable app catalog.",
      "screens.3.title": "Apps",
      "screens.3.body": "Your apps and their expiry, clear as day.",
      "screens.3.alt": "The iChaos Apps screen showing the selected device, automatic renewal, sponsor-only JIT and installed apps with their expiry dates.",
      "screens.4.title": "Settings",
      "screens.4.body": "Everything your way, without endless menus.",
      "screens.4.alt": "The iChaos Settings screen with the sponsor card and sponsorship accounts first, followed by the General section.",
      "download.eyebrow": "Get started",
      "download.title": "You're one click away.",
      "download.lead": "Download iChaos, open it and connect your iPhone, iPad or Mac. The rest is a breeze.",
      "download.appTitle": "iChaos for Mac",
      "download.appMeta": "Free · macOS 14+ · Apple silicon",
      "download.intro": "No accounts, no ads, no surprises. Everything that's yours stays on your Mac.",
      "download.button": "Download for macOS",
      "download.releaseNotes": "See what's new",
      "download.latestFallback": "Latest version on GitHub",
      "download.repo": "Public download page",
      "download.reqTitle": "Requirements",
      "download.req1": "<strong>macOS 14 Sonoma</strong> or later on an <strong>Apple silicon Mac</strong>",
      "download.req2": "<strong>Xcode</strong> only if you choose Xcode signing (iChaos tells you what's missing)",
      "download.req3": "<strong>Your Apple ID</strong> only if you choose to sign with your account",
      "download.req4": "<strong>Your iPhone or iPad</strong> unlocked and trusting this Mac",
      "download.req5": "<strong>Decrypted IPAs</strong> — App Store ones can't be re-signed",
      "support.eyebrow": "Support iChaos",
      "support.title": "Help iChaos keep growing.",
      "support.body1": "No ads, no forced subscriptions, no fine print. iChaos is an independent project made with care — if it makes your life easier, a voluntary contribution helps it keep getting better every day.",
      "support.body2": "Sponsors can also appear inside the app and show off their support. Thank you for being part of it.",
      "support.tierNote": "What you get depends on the tier you choose on GitHub Sponsors or Patreon.",
      "support.github": "Sponsor on GitHub",
      "support.patreon": "Support on Patreon",
      "resources.1.title": "Latest release",
      "resources.1.body": "Grab it and see what's new.",
      "resources.2.title": "Tell us what's wrong",
      "resources.2.body": "A bug? An idea? We're listening.",
      "resources.3.title": "Updates",
      "resources.3.body": "How to keep iChaos fresh without lifting a finger.",
      "resources.4.title": "LiveContainer",
      "resources.4.body": "Renew your apps straight from your iPhone.",
      "faq.eyebrow": "Questions",
      "faq.title": "Good to know.",
      "faq.q1": "Will it work on my Mac?",
      "faq.a1": "If you have an Apple silicon Mac (M1 or later) running macOS 14 Sonoma or newer, you're good to go. It installs on iPhone and iPad over USB, and on the Mac itself as a «Designed for iPad» app.",
      "faq.q2": "Which signing method should I pick?",
      "faq.a2": "If you already use Xcode, that's the most direct route. If you'd rather sign with your Apple ID and skip Xcode, choose Anisette (local or remote). And if you just want to export or install an already-signed IPA, go for Ad-hoc or Normal Install. Switch whenever you like.",
      "faq.q3": "Is my password safe?",
      "faq.a3": "Yes. Your password and verification code are only asked for at that moment and are never saved or written to logs. Your sessions, certificates and keys stay on your Mac; if you use Remote mode, it only talks to the server you pick.",
      "faq.q4": "What are Sources and LiveContainer?",
      "faq.a4": "Sources is your app shop window: browse AltStore and SideStore, add sources and send anything you like straight to Install. The redesigned LiveContainer tweak lets you renew apps, control the local JIT server, copy its URL and UDID, request JIT for eligible apps and long-press to uninstall.",
      "faq.q5": "Why does macOS warn me the first time?",
      "faq.a5": "Because iChaos is an independent project and isn't notarized by Apple yet. If macOS stops you, open System Settings → Privacy & Security and choose «Open Anyway». You only need to do it once.",
      "faq.q6": "How do updates work?",
      "faq.a6": "iChaos checks for a new version every day and lets you know. Whenever you like, hit «Check for Updates»; you'll see what's new and can install it without leaving the app. It never installs anything behind your back.",
      "faq.q7": "Where does my data live?",
      "faq.a7": "On your Mac, in iChaos's data folder. You can open it with one click from Settings. Your signed apps, profiles and renewal copies live there — nothing is uploaded to the cloud.",
      "faq.q8": "How can I help?",
      "faq.a8": "Drop by the public repo, tell us about bugs or ideas clearly, and try out sources and LiveContainer. And if you'd like to support the project, GitHub Sponsors or Patreon are the best way.",
      "footer.tagline": "Your iOS apps, always ready. Right from your Mac.",
      "footer.product": "Product",
      "footer.support": "Support",
      "footer.more": "Explore",
      "footer.legal": "iChaos is an independent, unofficial project and is not affiliated with Apple, SideStore, AltStore, LiveContainer or Xcode.",
      "footer.copyright": "© 2026 YanxReal. All rights reserved.",
      "footer.top": "Back to top",
      "faq.q9": "Can I enable JIT from LiveContainer?",
      "faq.a9": "Yes — with an active sponsor account verified in Settings → Sponsorship. The LiveContainer tweak can control the local JIT server and request JIT for any app signed with get-task-allow while the Mac stays paired and the device is reachable over USB or local Wi-Fi. No cloud server is involved.",
      "faq.q10": "Will re-signing break my app's permissions?",
      "faq.a10": "iChaos reads the original entitlements before patching and carries them over on Xcode, Anisette, Remote and Ad-hoc. App Groups, Keychain groups and get-task-allow are adapted to your team, and the advanced editor lets you review or change individual permissions or supply a custom plist.",
      "download.latestVersion": "Latest version: {version}",
      "download.stepsTitle": "Install in three steps",
      "download.step1Title": "Download and open",
      "download.step1Body": "Download the latest DMG or ZIP from GitHub Releases, open it and move <strong>iChaos</strong> into Applications.",
      "download.step2Title": "Open it the first time",
      "download.step2Body": "Release builds are ad-hoc signed and not notarized. If macOS blocks the first launch, allow it in <strong>System Settings → Privacy &amp; Security → Open Anyway</strong>, or clear the quarantine flag in Terminal:",
      "download.step2Extra": "If macOS still says the app is damaged, clear all extended attributes with <code>xattr -cr /Applications/iChaos.app</code> and open it again.",
      "download.step3Title": "Pick an IPA and go",
      "download.step3Body": "Open iChaos, choose your IPA, pick a signing method and press install. For LiveContainer, use <strong>Install + refresh menu</strong> and pair it from <strong>Settings → LiveContainer</strong>.",
      "download.copy": "Copy",
      "download.copyAria": "Copy command",
      "download.copied": "Copied",
      "download.copiedStatus": "Command copied to clipboard",
      "download.note": "Need more detail? Check the <a href=\"#faq\">FAQ</a> or <a href=\"https://github.com/YanxReal/iChaos/issues\">open an issue</a>."
    },
    "es": {
      "meta.title": "iChaos — Tus apps iOS, siempre listas en tu iPhone, iPad y Mac",
      "meta.description": "iChaos hace que firmar, instalar y renovar apps iOS sea facilísimo en iPhone, iPad y Mac: conserva los entitlements, incluye JIT para patrocinadores, servidor JIT local y un potente complemento para LiveContainer.",
      "meta.ogLocale": "es_ES",
      "meta.imageAlt": "Pantalla de Instalar de iChaos en macOS.",
      "skip": "Saltar al contenido",
      "brand.home": "Inicio de iChaos",
      "nav.label": "Principal",
      "nav.menu": "Menú",
      "nav.open": "Abrir navegación",
      "nav.features": "Funciones",
      "nav.screens": "Capturas",
      "nav.signing": "Firma",
      "nav.download": "Descargar",
      "nav.support": "Apoyar",
      "nav.faq": "Preguntas",
      "nav.cta": "Descargar",
      "lang.label": "Idioma",
      "hero.eyebrow": "Tus apps iOS, siempre listas",
      "hero.title1": "Firma. Instala.",
      "hero.title2": "Olvídate del resto.",
      "hero.lead": "iChaos pone tus apps favoritas en tu iPhone, iPad o Mac sin que tengas que pelearte con certificados, perfiles ni firmas que caducan. Conserva permisos, activa JIT, gestiona tus apps desde LiveContainer y deja que las renovaciones ocurran solas.",
      "hero.download": "Descargar para macOS",
      "hero.more": "Descubre lo que hay dentro",
      "hero.support": "Apoyar el proyecto",
      "hero.pillsLabel": "Puntos destacados",
      "hero.pill1": "macOS 14+",
      "hero.pill2": "Apple silicon",
      "hero.pill3": "JIT + LiveContainer",
      "hero.pill4": "Entitlements conservados",
      "hero.imageAlt": "Pantalla de Instalar de iChaos, con un flujo sencillo de tres pasos para instalar una app en el dispositivo seleccionado.",
      "hero.chipConnected": "Conectado",
      "hero.chipDevices": "iPhone · iPad · Mac",
      "hero.chipSigned": "Lista",
      "hero.chipRenew": "Se renueva sola",
      "highlights.1.title": "A tu manera",
      "highlights.1.body": "Cinco formas de firmar, una sola app sencilla.",
      "highlights.2.title": "Se renueva sola",
      "highlights.2.body": "Tus apps siguen funcionando sin que tengas que acordarte de nada.",
      "highlights.3.title": "Solo tuyo",
      "highlights.3.body": "Tus cuentas, claves y entitlements originales se quedan con tus apps.",
      "highlights.4.title": "Habla tu idioma",
      "highlights.4.body": "Español e inglés, al momento.",
      "features.eyebrow": "Funciones",
      "features.title": "Todo lo que necesitas, sin tener que pensar en nada.",
      "features.lead": "Desde la firma y los permisos hasta JIT, LiveContainer y conexiones que se recuperan solas: todo pensado para ser un gesto, no un proyecto.",
      "features.1.title": "Firma, a tu manera",
      "features.1.body": "Firma automática de Xcode, Anisette local o remoto, Ad-hoc y Normal Install, además de un servidor Anisette local para SideStore en tu red. Exporta certificados y perfiles cuando los necesites.",
      "features.2.title": "Permisos, conservados",
      "features.2.body": "Los entitlements originales sobreviven a todos los métodos de firma. Revisa permisos públicos en un catálogo con búsqueda, elige predeterminado, activado o desactivado, edita valores o usa un plist personalizado.",
      "features.3.title": "JIT + servidor local",
      "features.3.body": "Los patrocinadores activos desbloquean JIT dentro de Apps: USB o Wi-Fi, descarga y montaje automáticos de la DDI, manejadores Universal/Legacy, scripts JS personalizados y un servidor local SideJITServer / JITStreamer 2.0 integrado.",
      "features.4.title": "LiveContainer, a otro nivel",
      "features.4.body": "Abre la hoja oscura rediseñada en LiveContainer para renovar apps, encender o apagar el servidor JIT local, copiar su URL y UDID, pedir JIT para cualquier app elegible y mantener pulsado para desinstalar.",
      "features.5.title": "Conexiones que se recuperan",
      "features.5.body": "Reinicia CoreDevice, RemotePairing y usbmuxd desde la barra lateral sin reiniciar el Mac. Cuando un iPhone en red no aparece en JIT, iChaos te dice exactamente qué hacer.",
      "features.6.title": "Un mundo de apps a un clic",
      "features.6.body": "Explora fuentes de AltStore, SideStore y LiveContainer, encuentra lo que buscas y mándalo directo a Instalar. Con sugerencias, búsqueda, caché y actualizaciones integradas.",
      "features.7.title": "Siempre al día",
      "features.7.body": "Mira de un vistazo qué tienes instalado y cuándo caduca, y renueva una app o todas, con renovación automática cuando quedan 3 días o menos.",
      "features.8.title": "Bonita por fuera, lista por dentro",
      "features.8.body": "Una app nativa para Mac con acceso desde la barra de menús y el Dock, funcionamiento en segundo plano y actualizaciones automáticas para tener siempre la última versión sin buscar nada.",
      "features.9.title": "Privado por defecto",
      "features.9.body": "Los Team IDs se muestran enmascarados hasta que los revelas, las compilaciones eliminan rutas locales y las sesiones de patrocinio se cifran para este Mac. Sin anuncios ni rastreo.",
      "signing.eyebrow": "Formas de firmar",
      "signing.title": "Como tú quieras.",
      "signing.lead": "Tres formas de firmar con tu cuenta de Apple y dos atajos para cuando quieres ir directo al grano. Cambia cuando quieras: cada una guarda lo suyo.",
      "signing.1.title": "Xcode",
      "signing.1.subtitle": "El de siempre",
      "signing.1.body": "Si ya usas Xcode, este es el camino más natural. iChaos aprovecha tu cuenta y prepara todo lo demás por ti.",
      "signing.1.tag1": "Sin contraseñas",
      "signing.1.tag2": "Compatible con más apps",
      "signing.1.tag3": "Cero fricción",
      "signing.2.title": "Anisette",
      "signing.2.subtitle": "Solo tú y tu Mac",
      "signing.2.body": "Inicia sesión una vez y listo. Todo se cocina en tu Mac, sin depender de nadie.",
      "signing.2.tag1": "En tu Mac",
      "signing.2.tag2": "Rápido y privado",
      "signing.2.tag3": "Tu propio espacio",
      "signing.3.title": "Remote",
      "signing.3.subtitle": "Cuando quieras cambiar de aires",
      "signing.3.body": "Ideal si prefieres usar un servidor remoto. Tu cuenta y tus apps siguen siendo tuyas, en un espacio aparte.",
      "signing.3.tag1": "Elige servidor",
      "signing.3.tag2": "Totalmente independiente",
      "signing.3.tag3": "Sin ataduras",
      "signing.extraTitle": "Y un par de atajos",
      "signing.extraBody": "El modo ad-hoc exporta una IPA sin instalarla y Normal Install coloca una app ya firmada sin tocarla ni un pelo. También hay versión de línea de comandos, por si te gusta el modo hacker.",
      "screens.eyebrow": "Capturas",
      "screens.title": "Se ve bien. Se siente fácil.",
      "screens.lead": "Una interfaz que se entiende a la primera. Abres, eliges, instalas; y si algo necesita tu atención, te lo dice con claridad.",
      "screens.1.title": "Instalar",
      "screens.1.body": "Elige tu IPA y deja que iChaos haga el resto.",
      "screens.1.alt": "Pantalla de Instalar de iChaos en macOS.",
      "screens.2.title": "Fuentes",
      "screens.2.body": "Encuentra apps nuevas sin salir de casa.",
      "screens.2.alt": "Pantalla de Fuentes de iChaos con fuentes de AltStore, SideStore y LiveContainer añadidas y un catálogo de apps para explorar.",
      "screens.3.title": "Apps",
      "screens.3.body": "Tus apps y su caducidad, claras como el agua.",
      "screens.3.alt": "Pantalla de Apps de iChaos con el dispositivo seleccionado, la renovación automática, JIT solo para patrocinadores y las apps instaladas con su caducidad.",
      "screens.4.title": "Ajustes",
      "screens.4.body": "Todo a tu manera, sin menús interminables.",
      "screens.4.alt": "Pantalla de Ajustes de iChaos con la tarjeta y las cuentas de patrocinio primero, seguidas de la sección General.",
      "download.eyebrow": "Empieza ya",
      "download.title": "Estás a un clic.",
      "download.lead": "Descarga iChaos, ábrelo y conecta tu iPhone, iPad o Mac. El resto es pan comido.",
      "download.appTitle": "iChaos para Mac",
      "download.appMeta": "Gratis · macOS 14+ · Apple silicon",
      "download.intro": "Sin cuentas, sin anuncios, sin sorpresas. Todo lo tuyo se queda en tu Mac.",
      "download.button": "Descargar para macOS",
      "download.releaseNotes": "Mira las novedades",
      "download.latestFallback": "Última versión en GitHub",
      "download.repo": "Página pública de descargas",
      "download.reqTitle": "Requisitos",
      "download.req1": "<strong>macOS 14 Sonoma</strong> o superior en un <strong>Mac Apple silicon</strong>",
      "download.req2": "<strong>Xcode</strong> solo si eliges firmar con Xcode (iChaos te dice qué instalar si falta algo)",
      "download.req3": "<strong>Tu Apple ID</strong> solo si eliges firmar con tu cuenta",
      "download.req4": "<strong>Tu iPhone o iPad</strong> desbloqueado y con confianza en este Mac",
      "download.req5": "<strong>IPAs desencriptadas</strong>: las de la App Store no se pueden volver a firmar",
      "support.eyebrow": "Apoyar iChaos",
      "support.title": "Ayuda a que iChaos siga creciendo.",
      "support.body1": "Sin anuncios, sin suscripciones obligatorias y sin letra pequeña. iChaos es un proyecto independiente hecho con cariño; si te hace la vida más fácil, una aportación voluntaria ayuda a que siga mejorando cada día.",
      "support.body2": "Los patrocinadores pueden aparecer en la propia app y presumir de apoyo. Gracias por formar parte de esto.",
      "support.tierNote": "Lo que recibes depende del nivel que elijas en GitHub Sponsors o Patreon.",
      "support.github": "Patrocinar en GitHub",
      "support.patreon": "Apoyar en Patreon",
      "resources.1.title": "Última versión",
      "resources.1.body": "Descárgala y mira qué hay nuevo.",
      "resources.2.title": "Cuéntanos qué falla",
      "resources.2.body": "¿Un fallo? ¿Una idea? Te escuchamos.",
      "resources.3.title": "Actualizaciones",
      "resources.3.body": "Cómo mantener iChaos al día sin complicarte.",
      "resources.4.title": "LiveContainer",
      "resources.4.body": "Renueva tus apps directo desde tu iPhone.",
      "faq.eyebrow": "Preguntas",
      "faq.title": "Lo que te interesa saber.",
      "faq.q1": "¿Funciona en mi Mac?",
      "faq.a1": "Si tienes un Mac con Apple silicon (M1 o posterior) y macOS 14 Sonoma o superior, todo listo. Instala en iPhone y iPad por USB, y en el propio Mac como app «Diseñada para iPad».",
      "faq.q2": "¿Qué método de firma elijo?",
      "faq.a2": "Si ya usas Xcode, ese es el más directo. Si prefieres firmar con tu Apple ID sin Xcode, elige Anisette (local o remoto). Y si solo quieres exportar o instalar una IPA ya firmada, tira de Ad-hoc o Normal Install. Puedes cambiar cuando quieras.",
      "faq.q3": "¿Mi contraseña está a salvo?",
      "faq.a3": "Sí. Tu contraseña y tu código de verificación se piden en ese momento y nunca se guardan ni se escriben en los registros. Tus sesiones, certificados y claves se quedan en tu Mac; si usas el modo remoto, solo habla con el servidor que tú elijas.",
      "faq.q4": "¿Qué son Fuentes y LiveContainer?",
      "faq.a4": "Fuentes es tu escaparate de apps: explora AltStore y SideStore, añade fuentes y manda lo que te guste directo a Instalar. El tweak rediseñado de LiveContainer te deja renovar apps, controlar el servidor JIT local, copiar su URL y UDID, pedir JIT para apps elegibles y mantener pulsado para desinstalar.",
      "faq.q5": "¿Por qué me avisa macOS la primera vez?",
      "faq.a5": "Porque iChaos es un proyecto independiente y Apple todavía no lo ha certificado. Si macOS te frena, abre Ajustes del Sistema → Privacidad y seguridad y elige «Abrir de todos modos». Solo hace falta una vez.",
      "faq.q6": "¿Cómo se actualiza?",
      "faq.a6": "iChaos mira si hay una versión nueva cada día y te avisa. Cuando quieras, pulsa «Buscar actualizaciones»: verás las novedades y podrás instalarla sin salir de la app. Nunca instala nada a tus espaldas.",
      "faq.q7": "¿Dónde viven mis datos?",
      "faq.a7": "En tu Mac, en la carpeta de datos de iChaos. Desde Ajustes puedes abrirla en un clic. Ahí viven tus apps firmadas, perfiles y copias para renovar; nada se sube a la nube.",
      "faq.q8": "¿Cómo puedo echar una mano?",
      "faq.a8": "Pásate por el repositorio público, cuéntanos fallos o ideas con claridad y prueba las fuentes y LiveContainer. Y si te apetece apoyar el proyecto, GitHub Sponsors o Patreon son la mejor forma.",
      "footer.tagline": "Tus apps iOS, siempre listas. Directo desde tu Mac.",
      "footer.product": "Producto",
      "footer.support": "Apoyo",
      "footer.more": "Explorar",
      "footer.legal": "iChaos es un proyecto independiente y no oficial, sin afiliación con Apple, SideStore, AltStore, LiveContainer ni Xcode.",
      "footer.copyright": "© 2026 YanxReal. Todos los derechos reservados.",
      "footer.top": "Volver arriba",
      "faq.q9": "¿Puedo activar JIT desde LiveContainer?",
      "faq.a9": "Sí, con una cuenta de patrocinador activa verificada en Ajustes → Patrocinio. El tweak de LiveContainer puede controlar el servidor JIT local y pedir JIT para cualquier app firmada con get-task-allow mientras el Mac siga emparejado y el dispositivo sea accesible por USB o Wi-Fi local. No hay ningún servidor en la nube.",
      "faq.q10": "¿Firmar de nuevo romperá los permisos de mi app?",
      "faq.a10": "iChaos lee los entitlements originales antes de parchear y los conserva en Xcode, Anisette, Remote y Ad-hoc. App Groups, Keychain y get-task-allow se adaptan a tu equipo, y el editor avanzado te deja revisar o cambiar permisos individuales o usar un plist personalizado.",
      "download.latestVersion": "Última versión: {version}",
      "download.stepsTitle": "Instalar en tres pasos",
      "download.step1Title": "Descarga y abre",
      "download.step1Body": "Descarga el último DMG o ZIP desde GitHub Releases, ábrelo y mueve <strong>iChaos</strong> a Aplicaciones.",
      "download.step2Title": "Ábrelo por primera vez",
      "download.step2Body": "Las versiones publicadas llevan firma ad-hoc y no están notarizadas. Si macOS bloquea el primer inicio, permite la app en <strong>Ajustes del Sistema → Privacidad y seguridad → Abrir de todos modos</strong>, o quita el indicador de cuarentena en Terminal:",
      "download.step2Extra": "Si macOS sigue diciendo que la app está dañada, borra todos los atributos extendidos con <code>xattr -cr /Applications/iChaos.app</code> y vuelve a abrirla.",
      "download.step3Title": "Elige una IPA y listo",
      "download.step3Body": "Abre iChaos, elige tu IPA, selecciona un método de firma y pulsa instalar. Para LiveContainer, usa <strong>Instalar + menú de renovación</strong> y empareja el tweak desde <strong>Ajustes → LiveContainer</strong>.",
      "download.copy": "Copiar",
      "download.copyAria": "Copiar comando",
      "download.copied": "Copiado",
      "download.copiedStatus": "Comando copiado al portapapeles",
      "download.note": "¿Necesitas más detalle? Consulta las <a href=\"#faq\">preguntas frecuentes</a> o <a href=\"https://github.com/YanxReal/iChaos/issues\">abre una incidencia</a>."
    }
  }

  const storageKey = "ichaos.site.locale";
  let currentLocale = "en";

  function valueFor(locale, key) {
    const dict = translations[locale] || translations.en;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : translations.en[key];
  }

  function t(key, values, locale = currentLocale) {
    let text = valueFor(locale, key);
    if (typeof text !== "string") return key;
    if (values && typeof values === "object") {
      text = text.replace(/\{(\w+)\}/g, (match, name) =>
        Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match
      );
    }
    return text;
  }

  function applyLocale(locale, { persist = true } = {}) {
    const next = translations[locale] ? locale : "en";
    currentLocale = next;
    document.documentElement.lang = next;
    document.documentElement.dataset.locale = next;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (key) element.textContent = t(key, null, next);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      const key = element.getAttribute("data-i18n-html");
      if (key) element.innerHTML = t(key, null, next);
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
      const spec = element.getAttribute("data-i18n-attr") || "";
      spec.split(";").forEach((entry) => {
        const separator = entry.indexOf(":");
        if (separator === -1) return;
        const attr = entry.slice(0, separator).trim();
        const key = entry.slice(separator + 1).trim();
        if (attr && key) element.setAttribute(attr, t(key, null, next));
      });
    });

    document.querySelectorAll("[data-set-locale]").forEach((button) => {
      const active = button.getAttribute("data-set-locale") === next;
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (typeof valueFor(next, "meta.title") === "string") {
      document.title = t("meta.title", null, next);
    }

    if (persist) {
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        /* Storage can be unavailable in private or restricted contexts. */
      }
    }

    document.dispatchEvent(new CustomEvent("ichaos:locale", { detail: { locale: next } }));
  }

  function initialLocale() {
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (param && translations[param]) return param;
      const stored = localStorage.getItem(storageKey);
      if (stored && translations[stored]) return stored;
    } catch {
      /* Ignore restricted storage/URL contexts. */
    }
    const prefersSpanish =
      (Array.isArray(navigator.languages) && navigator.languages.some((item) => /^es\b/i.test(item))) ||
      /^es\b/i.test(navigator.language || "");
    return prefersSpanish ? "es" : "en";
  }

  document.querySelectorAll("[data-set-locale]").forEach((button) => {
    button.addEventListener("click", () => {
      applyLocale(button.getAttribute("data-set-locale") || "en");
    });
  });

  window.iChaosI18n = {
    applyLocale,
    getLocale: () => currentLocale,
    t,
    translations
  };

  applyLocale(initialLocale(), { persist: false });
})();
