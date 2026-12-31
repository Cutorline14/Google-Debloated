// ==UserScript==
// @name         Google Debloated
// @namespace    google-debloated
// @version      1.1.0
// @description  Cleans up Google's results page: no AI, no ads and no distractions.
// @description:es Deja la página de resultados de Google limpia: sin IA, sin anuncios y sin distracciones.
// @author       Cutor
// @icon         data:image/webp;base64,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
// @homepageURL  https://github.com/Cutorline14/Google-Debloated
// @updateURL    https://raw.githubusercontent.com/Cutorline14/Google-Debloated/main/google-debloated.user.js
// @downloadURL  https://raw.githubusercontent.com/Cutorline14/Google-Debloated/main/google-debloated.user.js
// @match        *://www.google.com/search*
// @match        *://www.google.es/search*
// @match        https://consent.google.com/m*
// @match        https://consent.google.es/m*
// @include      /^https?:\/\/www\.google\.(?:com?\.)?[a-z]{2,3}\/search/
// @include      /^https:\/\/consent\.google\.(?:com?\.)?[a-z]{2,3}\/m/
// @run-at       document-start
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_openInTab
// @grant        unsafeWindow
// ==/UserScript==

(function () {
  'use strict';

  /* ======================================================================
   * 1. DATOS GENERALES
   * ==================================================================== */

  const NOMBRE = 'Google Debloated';
  const VERSION = GM_info.script.version;
  const CLAVE_AJUSTES = 'ajustes'; // No cambiar: aquí se guardan tus ajustes.

  // Pestaña en la que estamos. Google recarga la página al cambiar de pestaña.
  const direccion = new URL(location.href);
  const EN_IMAGENES = direccion.searchParams.get('udm') === '2' ||
    direccion.searchParams.get('tbm') === 'isch';
  const BUSQUEDA = direccion.searchParams.get('q') || '';

  /* ======================================================================
   * 2. OPCIONES DEL PANEL
   *    Los textos están al final del archivo, en el apartado 12.
   * ==================================================================== */

  const GRUPOS = {
    gArriba: ['barraLateral', 'logo', 'logoNueva', 'ajustesRapidos', 'compartir', 'aplicaciones',
      'perfil', 'voz'],
    gPestanas: ['pestanasFijas', 'mapas', 'tabNoticias', 'noticiasEnMas', 'tabCortos', 'tabWeb',
      'tabMas', 'herramientas', 'sugerencias'],
    gResultados: ['ia', 'anuncios', 'opiniones', 'preguntas', 'sitios', 'noticias'],
    gPanel: ['verRelacionados', 'publicaciones', 'buscan'],
    gImagenes: ['miniaturas', 'relacionadasFotos', 'favoritos', 'herramientasAntes', 'lupa',
      'guardados'],
    gFinal: ['relacionadas', 'personalizados', 'ayuda'],
    gAspecto: ['temaOscuro'],
    gPrivacidad: ['cookies', 'ubicacion', 'telemetria', 'sinFiltro'],
  };
  const APAGADAS_DE_FABRICA = ['tabMas'];

  /* ======================================================================
   * 3. AJUSTES GUARDADOS
   * ==================================================================== */

  const ajustes = { general: true };
  for (const clave of Object.values(GRUPOS).flat()) ajustes[clave] = !APAGADAS_DE_FABRICA.includes(clave);
  Object.assign(ajustes, GM_getValue(CLAVE_AJUSTES, {}));

  const activo = (clave) => ajustes.general && ajustes[clave];

  // Tapa la página entera con un color liso. Hay que nombrar también lo de dentro (*):
  // Google deja algunas cosas, como "Traducir esta página", siempre a la vista.
  const NEGRO = '#22242a'; // El fondo oscuro de Google.
  function crearTapa(color) {
    const tapa = document.createElement('style');
    tapa.textContent = `html { color-scheme: light dark; background: ${color} !important; }
      body { opacity: 0 !important; }
      body, body * { visibility: hidden !important; }`;
    return tapa;
  }

  /* ======================================================================
   * AVISO DE COOKIES EN SU PROPIA PÁGINA (consent.google...)
   *    A veces Google manda ahí antes de enseñar la búsqueda. En esa página el
   *    script la tapa, pulsa "Rechazar todo" y termina: no hace nada más.
   * ==================================================================== */

  if (location.hostname.startsWith('consent.')) {
    // Se tapa antes de que se dibuje, para que no se vea ni un instante.
    const tapa = crearTapa(activo('temaOscuro') ? NEGRO : 'Canvas');
    const destapar = () => tapa.remove(); // Si algo falla, que se pueda contestar a mano.

    const rechazar = () => {
      // "Rechazar" es el formulario que lleva este dato; no depende del idioma.
      const boton = document.querySelector('form[action*="/save"]:has(input[name="set_eom"][value="true"]) button');
      if (!boton || sessionStorage.getItem('gd-cookies')) {
        destapar();
        return;
      }
      sessionStorage.setItem('gd-cookies', '1'); // Una sola vez, por si volviera aquí.
      boton.click();
      setTimeout(destapar, 6000);
    };
    // Con cuenta iniciada se espera a que la página esté lista del todo, para que
    // sea Google quien envíe la respuesta con los datos de la cuenta.
    if (activo('cookies')) {
      const tapar = () => {
        if (!document.documentElement) return false;
        document.documentElement.append(tapa);
        return true;
      };
      if (!tapar()) {
        const espera = new MutationObserver(() => { if (tapar()) espera.disconnect(); });
        espera.observe(document, { childList: true });
      }
      const empezar = () => {
        const lista = document.readyState === 'complete';
        if (lista || document.querySelector('a[href*="ServiceLogin"]')) rechazar();
        else addEventListener('load', () => setTimeout(rechazar, 500));
      };
      if (document.readyState === 'loading') addEventListener('DOMContentLoaded', empezar);
      else empezar();
    }
    return;
  }

  /* ======================================================================
   * 4. DATOS QUE VAN EN LA DIRECCIÓN DE LA BÚSQUEDA
   *    - safe=off: sin filtrar ni desenfocar. Google lo arrastra él solo.
   *    La zona no se toca: Google decide de dónde eres por su cuenta.
   *    Con cuenta iniciada no se añade nada: Google puede contestar con un error
   *    403, y además ahí manda el filtro que tenga puesto la cuenta.
   *    Solo se recarga si falta alguno, como al buscar desde la barra de Firefox.
   * ==================================================================== */

  const ZONA_ANTIGUA = 'w CAIQICIFU3BhaW4'; // "España", que ponían las versiones viejas. Se quita.

  // Google deja estas marcas en el navegador al iniciar sesión.
  const HAY_CUENTA = /(?:^|; )(?:SAPISID|__Secure-[13]PAPISID)=/.test(document.cookie);

  // Si Google ha rechazado una dirección completada, no se insiste en un día.
  const MARCA_RECHAZO = 'gd-rechazo';
  const huboRechazo = () => {
    try { return Date.now() - Number(localStorage.getItem(MARCA_RECHAZO) || 0) < 864e5; } catch (e) { return false; }
  };
  const PUEDE_COMPLETAR = !HAY_CUENTA && !huboRechazo();
  const PONER_SIN_FILTRO = PUEDE_COMPLETAR && activo('sinFiltro');

  // Seguro: si aun así sale el error 403, se repite la búsqueda sin lo añadido.
  function revisarRechazo() {
    const url = new URL(location.href);
    const datos = url.searchParams;
    if (!/\b403\b/.test(document.title) || !datos.has('safe')) return;
    try { localStorage.setItem(MARCA_RECHAZO, String(Date.now())); } catch (e) { return; }
    datos.delete('safe');
    location.replace(url.href);
  }
  // Esa página es tan corta que puede haber terminado antes de llegar aquí.
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', revisarRechazo);
  else revisarRechazo();

  // Añade a una dirección lo que le falte. Dice si ha cambiado algo.
  function completar(url) {
    const datos = url.searchParams;
    const antes = datos.toString();
    if (PONER_SIN_FILTRO && datos.get('safe') !== 'off') datos.set('safe', 'off');
    if (!PUEDE_COMPLETAR && datos.get('safe') === 'off') datos.delete('safe');
    if (datos.get('uule') === ZONA_ANTIGUA) datos.delete('uule');
    return datos.toString() !== antes;
  }

  let cambiandoDireccion = false;
  try {
    const MARCA = 'gd-direccion';
    if (!completar(direccion)) {
      sessionStorage.removeItem(MARCA);
    } else if (sessionStorage.getItem(MARCA) !== direccion.href) {
      // Seguro: si Google no lo acepta, no se insiste con la misma búsqueda.
      sessionStorage.setItem(MARCA, direccion.href);
      cambiandoDireccion = true;
      // El resto del script sigue, para que no se vea nada durante el cambio.
      location.replace(direccion.href);
    }
  } catch (e) { /* Sin permiso para guardar la marca: se deja la página como está. */ }

  // Los enlaces a otras búsquedas (pestañas, páginas...) se completan al pulsarlos.
  function completarEnlace(evento) {
    const enlace = evento.target.closest && evento.target.closest('a[href]');
    if (!enlace || enlace.pathname !== '/search' || enlace.hostname !== location.hostname) return;
    const url = new URL(enlace.href);
    if (completar(url)) enlace.href = url.href;
  }
  for (const tipo of ['pointerdown', 'click']) addEventListener(tipo, completarEnlace, true);

  /* ======================================================================
   * 5. ESTILOS: LO QUE SE OCULTA
   *    Se aplican antes de que se dibuje la página, para que no parpadee.
   * ==================================================================== */

  // Una pestaña, según a dónde lleva su enlace. También dentro del menú "Más".
  const pestana = (...partes) => {
    const enlace = partes.map((p) => `a[href*="${p}&"],a[href$="${p}"]`).join(',');
    return `[role="navigation"] [role="listitem"]:not(:has([role="listitem"])):has(${enlace}),` +
      `[role="navigation"] [role="none"]:has(> [role="listitem"]):has(${enlace})`;
  };

  // La IA ya escrita y el hueco de "Generando" que Google reserva mientras la prepara.
  const MARCAS_IA = '[data-aim-bootstrapper], [data-aioc], [data-xid^="aim-"]';
  const HUECO_IA = '[data-aim], [data-async-type="folsrch"]';
  // Las fotos normales que Google pone en el mismo bloque, encima de la IA. Esas se quedan.
  const FOTOS = '[data-attrid^="VisualDigest"]:not([data-aim-bootstrapper] *)';
  const MARCAS_ANUNCIO = '[data-text-ad], [data-pla], [data-dsktp-pla-or-su]';

  // Fila de debajo de las pestañas: sugerencias en Todo y miniaturas en Imágenes.
  const FILA_FILTROS = '#cnt [role="navigation"]:has(#hdtb-sc)';

  // "Ver resultados relacionados", encima de los resultados. Se esconde desde el principio
  // y pasa al panel de la derecha; si la página no tiene panel, vuelve a verse arriba.
  const TITULO_VER = '[role="list"] > [role="heading"][aria-label]';
  const FILA_VER = `[data-st-tgt="appbar"] > div:has(${TITULO_VER})`;

  // Pestañas que nunca van en la barra (Libros, Finanzas, Productos...). Se reconocen por
  // su enlace para esconderlas desde el principio, antes de que lleguen a verse.
  // Las que tienen su propia casilla (Noticias, Web...) no entran aquí.
  const conocidas = (dato, valores) => valores.map((v) => `[href*="${dato}=${v}&"], [href$="${dato}=${v}"]`).join(', ');
  const PESTANA_DE_MAS = '[role="navigation"] [role="list"] > [role="listitem"]:not([role="none"] *):not([data-gd-mapas])' +
    `:has(> a:is([href*="udm="]:not(${conocidas('udm', ['2', '7', 'vids', '14', 'web', '39', 'short_vids', '50'])}),` +
    ` [href*="tbm="]:not(${conocidas('tbm', ['isch', 'vid', 'nws'])}),` +
    ' [href]:not([href*="/search?"])))';

  const OCULTAR = {
    // Arriba
    barraLateral: '[data-lhsr]', // Su logo suelto se trata aparte, con el del buscador.
    compartir: '#searchform [role="button"]:has([data-csrsve])',
    aplicaciones: '#gbwa',
    perfil: '#gb [data-ogsr-up], #gb a[href*="accounts.google."]',
    ajustesRapidos: '#searchform #og-te',
    voz: 'form[role="search"] [jsname="F7uqIe"]',

    // Pestañas
    pestanasFijas: PESTANA_DE_MAS,
    // Además se marcan una a una las que sobran, en el apartado 6.
    mapas: '', // Solo la pestaña Maps de Google, si la trae: ya se pone otra.
    tabNoticias: '[role="navigation"] [role="listitem"]:not([role="none"] *):not(:has([role="listitem"])):has(a[href*="tbm=nws"])',
    tabCortos: pestana('udm=short_vids', 'udm=39'),
    tabWeb: pestana('udm=web', 'udm=14'),
    tabMas: '[role="navigation"] [role="listitem"]:has(> [aria-expanded])',
    herramientas: EN_IMAGENES ? '' : '[role="navigation"] :has(> #hdtb-tls)',
    sugerencias: EN_IMAGENES ? '' : FILA_FILTROS,

    // Resultados
    ia: `[role="main"] > :not(#center_col, #rhs) > div:has(${MARCAS_IA}, ${HUECO_IA}),` +
      `#rso :is(${HUECO_IA}),` +
      `#rso > :has(${MARCAS_IA}):not(:has(${FOTOS})),` +
      `#rso > :has(${FOTOS}) div:has(${MARCAS_IA}, ${HUECO_IA}):not(:has(${FOTOS})),` +
      // En la columna de la derecha: su bloque entero, o solo su parte si lleva algo más.
      `#rhs [data-rrhs]:has(${MARCAS_IA}, ${HUECO_IA}):not(:has([data-attrid])),` +
      `#rhs [data-vdb]:has(${MARCAS_IA}, ${HUECO_IA}):not(:has(${FOTOS})),` +
      `#rhs :is(${HUECO_IA}),` +
      ':is(#rso, #rhs) [role="progressbar"]:is([data-vdb] *, [aria-label="Generando"], [aria-label="Generating"]),' +
      `${pestana('udm=50')},` +
      'form[role="search"] [jsname="B6rgad"],' +
      'form[role="search"] [role="button"][jsname="oYxtQd"],' +
      '#searchform a:is([href*="udm=50"], [aria-label*="Modo IA"], [aria-label*="AI Mode"])',
    anuncios: '#tads, #tadsb, #bottomads, #tvcap, #atvcap, #bGmlqc,' +
      `#rso > :has(${MARCAS_ANUNCIO}):not([data-id="mosaic"], :has([data-id="mosaic"])),` +
      '[data-id="mosaic"] [data-snc] > :has([data-hb])', // Los sueltos entre las imágenes.
    opiniones: '[data-crust-trigger="158133"]',
    preguntas: '[data-initq]',
    sitios: '', // Se reconoce por su título, en el apartado 6.

    // Panel de la derecha
    verRelacionados: `:root:not([data-gd-sin-panel]) ${FILA_VER}`,

    // Imágenes
    miniaturas: EN_IMAGENES ? FILA_FILTROS : '',
    lupa: EN_IMAGENES ? 'form[role="search"] button[type="submit"]' : '',
    relacionadasFotos: '[data-id="mosaic"] [data-snc] > :has([data-igr])',
    favoritos: '[data-id="mosaic"] [role="button"]:is(' +
      ['Guardar', 'Save', 'Salvar', 'Salva', 'Enregistrer', 'Opslaan', 'Zapisz', 'Сохранить', 'حفظ', 'Simpan', '保存', '儲存']
        .map((palabra) => `[aria-label^="${palabra}"]`).join(', ') +
      ', [aria-label$="speichern"], [aria-label$="kaydet"], [aria-label$="저장"], [aria-label$="を保存"])',
    guardados: '[role="navigation"] a[href*="/interests/saved"], [role="navigation"] a[href*="google.com/save"]',

    // Final de la página
    relacionadas: '', // Se reconoce por su título, en el apartado 6.
    personalizados: '#fbar > div > :not(.fbar, :has(.fbar))',
    ayuda: '#fsl > :not(a), #fsl > a[href*="support.google."]',

    // Privacidad (el aviso vuelve a verse si no se ha podido rechazar)
    cookies: ':root:not([data-gd-aviso]) :is(#xe7COe, #KjcHPc)',
    ubicacion: '#fbar div:has(> div > update-location), #oFNiHe',
  };

  // Logo junto al buscador. Google ya trae los dos en la página: el completo, que
  // en Todo deja escondido, y la "G" suelta de la barra lateral.
  // Por debajo de este ancho el completo no cabe y se ve solo la "G".
  const ANCHO_LOGO = 1450;
  const LOGO_COMPLETO = 'form[role="search"] div:has(> a[href*="/webhp"]):not(:has(textarea))';
  const LOGO_SUELTO = 'body:has([data-lhsr]) [data-below-delight] div:has(> a[href*="/webhp"])';
  const LOGO_G = '[jsname="DPgPjf"]';

  function estiloLogo() {
    if (!activo('logo')) return activo('barraLateral') ? `${LOGO_SUELTO} { display: none !important; }` : '';
    return `
      ${LOGO_SUELTO}:not(${LOGO_G}) { display: none !important; }
      ${LOGO_SUELTO}${LOGO_G} { opacity: 1 !important; visibility: visible !important; transform: none !important; }
      @media (min-width: ${ANCHO_LOGO}px) {
        ${LOGO_COMPLETO} { display: block !important; }
        ${LOGO_SUELTO} { display: none !important; }
      }`;
  }

  // Panel de la derecha: los bloques plegados van al final, detrás de "Ver más".
  const PLEGABLES = ['verRelacionados', 'publicaciones', 'buscan'];

  function estiloPlegados() {
    const activos = PLEGABLES.filter(activo).map((clave) => `[data-gd-plegado="${clave}"]`);
    if (!activos.length) return '[data-gd-boton] { display: none !important; }';
    const bloques = activos.join(', ');
    return `
      [data-gd-columna] { display: flex !important; flex-direction: column !important; }
      [data-gd-columna] > :is(${bloques}) { order: 2; }
      [data-gd-columna]:not([data-gd-abierta]) > :is(${bloques}) { display: none !important; }
      [data-gd-columna]:not(:has(> :is(${bloques}))) > [data-gd-boton] { display: none !important; }
      [data-gd-plegado="verRelacionados"] { display: flex; flex-wrap: wrap; gap: 12px; padding-bottom: 24px; }
      [data-gd-plegado="verRelacionados"] > * { margin: 0 !important; }
      [data-gd-plegado="verRelacionados"] > [role="heading"] { width: 100%; font: 400 20px/24px "Google Sans", Arial, sans-serif; }
      [data-gd-boton] { order: 1; padding: 20px 16px; }
      [data-gd-boton] button {
        display: block; width: 100%; height: 40px; border: 0; border-radius: 20px; cursor: pointer;
        background: color-mix(in srgb, currentColor 8%, transparent); color: inherit;
        font: 500 14px/20px "Google Sans", Arial, sans-serif;
      }
      [data-gd-boton] button:hover { background: color-mix(in srgb, currentColor 14%, transparent); }`;
  }

  // En Imágenes, "Herramientas" antes de "Más". Google los tiene en cajas distintas.
  const HERRAMIENTAS = ':is(#hdtb-tls, [data-gd-herramientas])'; // El botón de Google o el provisional.
  const CAJA_PESTANAS = `[role="navigation"] :has(> * > ${HERRAMIENTAS})`;
  // La fila ocupa al principio todo el ancho y repartía las pestañas: se juntan a la izquierda.
  // Los 4 px son el margen que la lista pierde aquí; así no se mueven respecto a "Todo".
  const ESTILO_HERRAMIENTAS = `
    ${CAJA_PESTANAS} { justify-content: flex-start !important; margin-left: -4px !important; }
    ${CAJA_PESTANAS} > [role="list"] { display: contents !important; }
    ${CAJA_PESTANAS} > :has(> ${HERRAMIENTAS}) { order: 1; }
    ${CAJA_PESTANAS} > [role="list"] > [role="listitem"]:has(> [aria-expanded]) { order: 2; }`;

  // Noticias destacadas: todas en filas iguales, con foto pequeña.
  const NOTICIA = '#rso [data-news-doc-id]:not([role="listitem"] *)';
  const ESTILO_NOTICIAS = `
    ${NOTICIA} > a { height: auto !important; }
    ${NOTICIA} > a > div {
      display: flex !important; flex-direction: row-reverse !important;
      align-items: flex-start !important; gap: 14px !important; width: 100% !important;
      height: auto !important; min-height: 0 !important;
      padding: 10px 0 !important; box-sizing: border-box !important;
    }
    ${NOTICIA} > a > div > div:first-child:not(:last-child) {
      flex: 0 0 60px !important; min-width: 0 !important; width: 60px !important; height: 60px !important;
      margin: 0 !important; padding: 0 !important;
      border-radius: 10px !important; overflow: hidden !important;
    }
    ${NOTICIA} > a > div > div:first-child:not(:last-child) :is(div, img) {
      width: 60px !important; height: 60px !important;
      margin: 0 !important; padding: 0 !important; object-fit: cover !important;
    }
    ${NOTICIA} > a > div > div:last-child {
      flex: 1 1 0 !important; min-width: 0 !important; width: auto !important;
      height: auto !important; margin: 0 !important; padding: 0 !important;
    }
    ${NOTICIA} [role="heading"] {
      font-size: 14px !important; line-height: 20px !important;
      margin: 0 0 2px !important; padding: 0 !important;
    }
    ${NOTICIA} [role="heading"] ~ *, ${NOTICIA} [role="heading"] ~ * * { position: static !important; }
    g-section-with-header:has([data-news-doc-id]) > div:first-child > div > div:not(:has([role="heading"])) {
      display: none !important;
    }`;

  const hoja = document.createElement('style');
  hoja.id = 'google-debloated';

  function aplicarEstilos() {
    const selectores = [];
    for (const [clave, selector] of Object.entries(OCULTAR)) {
      if (!activo(clave)) continue;
      if (selector) selectores.push(selector);
      selectores.push(`[data-gd="${clave}"]`); // Lo que marca el apartado 6.
    }
    // Cada selector va en su regla: si uno falla, los demás siguen.
    let css = selectores.map((s) => `${s} { display: none !important; }`).join('\n');
    if (activo('cookies')) css += '\n:root:not([data-gd-aviso]) body:has(#xe7COe) { overflow: visible !important; }';
    if (!activo('pestanasFijas')) css += '\n[data-gd-fija] { display: none !important; }';
    css += estiloLogo() + estiloPlegados();
    if (activo('noticias')) css += ESTILO_NOTICIAS;
    if (EN_IMAGENES && activo('herramientasAntes')) css += ESTILO_HERRAMIENTAS;
    if (!activo('mapas')) css += '\n[data-gd-mapas] { display: none !important; }';
    if (!activo('noticiasEnMas')) css += '\n[data-gd-noticias] { display: none !important; }';
    hoja.textContent = css;
  }

  function ponerHoja() {
    const sitio = document.head || document.documentElement;
    if (sitio && !hoja.isConnected) sitio.append(hoja);
  }

  /* ======================================================================
   * 6. BLOQUES QUE SOLO SE RECONOCEN POR SU TÍTULO
   *    Se marcan en cuanto aparecen y los oculta el apartado 5.
   * ==================================================================== */

  // Las palabras de la página van en el idioma en el que la escribe Google, que no
  // tiene por qué ser el del panel. Orden de los idiomas: es, en, pt, fr, de, it, nl,
  // pl, tr, ru, ar, hi, id, ja, ko, zh.
  const idiomaPagina = () => (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  const titulos = (...lista) => new RegExp(`^(?:${lista.join('|')})$`, 'i');

  const TITULOS = [
    ['opiniones', titulos('opiniones de usuarios.*', 'publicaciones y conversaciones populares.*', 'what people are saying.*',
      'o que as pessoas estão dizendo.*', 'avis des internautes.*', 'nutzermeinungen.*', 'cosa dicono le persone.*', 'wat mensen zeggen.*')],
    ['preguntas', titulos('más preguntas', 'otras preguntas de los usuarios', 'people also ask', 'as pessoas também perguntam',
      'autres questions(?: posées)?', 'ähnliche fragen', 'weitere fragen', 'nutzer fragen auch', 'le persone hanno chiesto anche',
      'altre domande', 'mensen vragen ook', 'podobne pytania', 'więcej pytań', 'diğer sorular', 'kullanıcılar bunları da sordu',
      'похожие вопросы', 'люди также спрашивают', 'أسئلة أخرى', 'लोग यह भी पूछते हैं', 'orang lain juga bertanya',
      '関連する質問', '他の人はこちらも質問', '관련 질문', '相关问题', '用户还问了以下问题', '其他人也問了')],
    ['anuncios', titulos('resultados? patrocinados?', 'productos patrocinados', 'busca productos y servicios relacionados',
      'sponsored(?: results?| products?)?', 'produtos patrocinados', '(?:résultats? |produits )?sponsorisés?', 'gesponsert(?:e ergebnisse|e produkte)?',
      '(?:risultat[oi] |prodotti )?sponsorizzat[oi]', 'gesponsord(?:e resultaten|e producten)?', '(?:wyniki? |produkty )?sponsorowan[ey]', 'sponsorlu(?: sonuçlar| ürünler)?',
      'реклама', 'प्रायोजित', 'bersponsor', 'スポンサー', '스폰서', '赞助(?:内容|商品|商搜索结果)?', '贊助(?:商品)?')],
    ['ia', titulos('vista creada con ia', 'ai overview', 'visão geral criada por ia', 'vista geral de ia', 'aperçu (?:ia|généré par ia)',
      'übersicht mit ki', 'panoramica (?:ai|creata dall.ai)', 'ai-overzicht', 'przegląd od ai', 'yapay zeka(?: ile)?(?: genel bakışı| özeti)',
      'обзор от ии', 'نبذة باستخدام الذكاء الاصطناعي', 'एआई की खास जानकारी', 'ringkasan ai', 'ai による概要', 'ai 개요', 'ai 概览', 'ai 摘要')],
  ];
  // Con estas palabras en la búsqueda, el mapa y los sitios se quedan.
  const COMIDA = /\b(restauran\w*|ristorant\w*|restoran\w*|restaurac\w*|bar|bares|bars|cafe\w*|caffe|coffee|pizz\w*|hamburgues\w*|burgers?|marisquerias?|asador\w*|tabernas?|bodegas?|trattori\w*|osteri\w*|tapas|brunch|sushi|kebab|food|eat|lunch|dinner|breakfast|takeaway|takeout|comer|cenar|almorzar|desayunar|manger|diner|dejeuner|essen|mangiare|cena|pranzo|eten|jantar|almoco|makan)\b/;
  const COMIDA_OTRAS = /ресторан|кафе|مطعم|مطاعم|रेस्टोरेंट|रेस्तरां|レストラン|食堂|カフェ|ランチ|居酒屋|식당|맛집|레스토랑|카페|餐厅|餐廳|美食|咖啡/;
  const BUSCA_COMIDA = COMIDA_OTRAS.test(BUSQUEDA) ||
    COMIDA.test(BUSQUEDA.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
  if (!BUSCA_COMIDA) {
    TITULOS.push(['sitios', titulos('sitios', 'sitios web relacionados', 'places', 'places sites', 'locais', 'lugares', 'lieux',
      'orte', 'luoghi', 'plaatsen', 'miejsca', 'yerler', 'места', 'أماكن', 'जगहें', 'tempat', '場所', '장소', '地点', '地點')]);
  }

  const TITULO_BUSCAN = titulos('otras personas también buscan', 'people also search for', 'as pessoas também pesquisam',
    'recherches associées', 'autres recherches', 'wird auch oft gesucht', 'andere suchten auch nach', 'ricerche correlate',
    'mensen zoeken ook naar', 'podobne wyszukiwania', 'kullanıcılar bunları da aradı', 'люди также ищут', 'похожие запросы',
    'عمليات بحث أخرى', 'लोग यह भी खोजते हैं', 'orang lain juga menelusuri', '他の人はこちらも検索', '함께 찾은 검색어',
    '用户还搜索了', '其他人也搜尋了');
  const TITULO_RELACIONADAS = titulos('búsquedas relacionadas', 'related searches');
  const AVISO_PERSONALIZADOS = /^(los )?resultados (no )?están personalizados|^results are (not )?personalized/i;
  const TITULO_GUARDADOS = titulos('elementos guardados', 'saved', 'itens salvos', 'éléments enregistrés', 'gespeichert', 'elementi salvati');

  // Palabras que el script escribe en la página: Imágenes, Vídeos, Herramientas, Ver más, Ver menos.
  const PALABRAS = {
    es: ['Imágenes', 'Vídeos', 'Herramientas', 'Ver más', 'Ver menos'],
    en: ['Images', 'Videos', 'Tools', 'See more', 'See less'],
    pt: ['Imagens', 'Vídeos', 'Ferramentas', 'Ver mais', 'Ver menos'],
    fr: ['Images', 'Vidéos', 'Outils', 'Voir plus', 'Voir moins'],
    de: ['Bilder', 'Videos', 'Suchfilter', 'Mehr anzeigen', 'Weniger anzeigen'],
    it: ['Immagini', 'Video', 'Strumenti', 'Mostra altro', 'Mostra meno'],
    nl: ['Afbeeldingen', "Video's", 'Tools', 'Meer tonen', 'Minder tonen'],
    pl: ['Grafika', 'Wideo', 'Narzędzia', 'Pokaż więcej', 'Pokaż mniej'],
    tr: ['Görseller', 'Videolar', 'Araçlar', 'Daha fazla göster', 'Daha az göster'],
    ru: ['Картинки', 'Видео', 'Инструменты', 'Показать ещё', 'Свернуть'],
    ar: ['صور', 'فيديوهات', 'الأدوات', 'عرض المزيد', 'عرض أقل'],
    hi: ['इमेज', 'वीडियो', 'टूल', 'और देखें', 'कम देखें'],
    id: ['Gambar', 'Video', 'Alat', 'Lihat lainnya', 'Lihat lebih sedikit'],
    ja: ['画像', '動画', 'ツール', 'もっと見る', '一部を表示'],
    ko: ['이미지', '동영상', '도구', '더 보기', '간략히 보기'],
    zh: ['图片', '视频', '工具', '查看更多', '收起'],
  };
  const palabra = (numero) => (PALABRAS[idiomaPagina()] || PALABRAS.en)[numero];

  const vistos = new WeakSet();

  // Bloque entero de resultados, con su margen, para no dejar huecos.
  function bloqueDe(elemento) {
    const bloque = elemento.closest('#rso > *');
    if (bloque && bloque.querySelectorAll('[data-rpos]').length <= 1) return bloque;
    return elemento.closest('[data-rpos]');
  }

  // Fila del rótulo "Vista creada con IA": lo más grande que no incluya el nombre
  // de lo buscado, las fotos ni otros resultados, que se quedan.
  function rotuloIA(titulo) {
    const seQueda = `[data-attrid="title"], ${FOTOS}`;
    let fila = titulo;
    for (let caja = fila.parentElement; caja && !caja.matches('[role="main"], #rso'); caja = caja.parentElement) {
      if (caja.querySelector(seQueda) || caja.querySelectorAll('[data-rpos]').length > 1) break;
      fila = caja;
    }
    return fila;
  }

  // En un idioma cuyo rótulo no conozcamos: es el título que va justo antes del nombre
  // de lo buscado, y solo cuando en la página hay IA.
  function buscarRotuloIA() {
    if (['es', 'en'].includes(idiomaPagina()) || !document.querySelector(`${MARCAS_IA}, ${HUECO_IA}`)) return;
    for (const nombre of document.querySelectorAll('[role="main"] > :not(#center_col) [data-attrid="title"], #rhs [data-attrid="title"]')) {
      const caja = nombre.closest('[data-rrhs], [role="main"] > *');
      const rotulo = caja && caja.querySelector('[role="heading"]:not([data-attrid])');
      const vaAntes = rotulo && rotulo.compareDocumentPosition(nombre) & Node.DOCUMENT_POSITION_FOLLOWING;
      if (vaAntes && !rotulo.closest('[data-gd="ia"]')) marcar(rotuloIA(rotulo), 'ia');
    }
  }

  function marcar(elemento, clave) {
    if (elemento && elemento.getAttribute('data-gd') !== clave) elemento.setAttribute('data-gd', clave);
  }

  // Cambia el texto de una pestaña sin tocar su aspecto.
  function escribirEn(elemento, texto) {
    let hoja = elemento;
    while (hoja.firstElementChild) hoja = hoja.firstElementChild;
    hoja.textContent = texto;
  }

  // Copia una pestaña de Google con otro texto y otro destino, para que se vea igual.
  function copiarPestana(modelo, texto, destino) {
    const copia = modelo.cloneNode(true);
    for (const pieza of [copia, ...copia.querySelectorAll('*')]) {
      for (const dato of ['id', 'jsname', 'jsaction', 'jscontroller', 'jsdata', 'ping', 'data-ved', 'data-hveid', 'data-gd', 'data-gd-noticias']) {
        pieza.removeAttribute(dato);
      }
    }
    const enlace = copia.querySelector('a');
    enlace.href = destino;
    escribirEn(enlace, texto);
    return copia;
  }

  // Qué pestaña es, según a dónde lleva su enlace. Así da igual el idioma.
  const TIPOS = {
    udm: { 2: 'imagenes', 7: 'videos', vids: 'videos', 14: 'web', web: 'web', 39: 'cortos', short_vids: 'cortos', 50: 'ia' },
    tbm: { isch: 'imagenes', vid: 'videos', nws: 'noticias' },
  };
  function tipoDeUrl(url) {
    if (/^maps\.google\./.test(url.hostname) || url.pathname.startsWith('/maps')) return 'maps';
    if (url.pathname !== '/search') return '';
    for (const dato of ['udm', 'tbm']) {
      const valor = url.searchParams.get(dato);
      if (valor) return TIPOS[dato][valor] || '';
    }
    return 'todo';
  }
  function tipoDe(pieza) {
    const enlace = pieza.querySelector('a[href]');
    if (enlace) return tipoDeUrl(new URL(enlace.href));
    return pieza.querySelector('[aria-current]') ? tipoDeUrl(direccion) : ''; // Donde estás no hay enlace.
  }
  const nombreDe = (pieza) => pieza.textContent.trim().toLowerCase();
  const sonIguales = (una, otra) => (tipoDe(una) ? tipoDe(una) === tipoDe(otra) : nombreDe(una) === nombreDe(otra));

  // Google cambia las pestañas de sitio según la búsqueda. Aquí se dejan a la vista
  // Todo, Imágenes, Vídeos y Maps, y lo que Google saque de más va al menú "Más".
  function colocarPestanas() {
    const lista = document.querySelector('[role="navigation"] [role="list"]:has(> [role="listitem"] a[href*="/search?"])');
    // Cuando ya está "Más", que va la última, han llegado todas las pestañas.
    const mas = lista && lista.querySelector(':scope > [role="listitem"]:has(> [aria-expanded])');
    if (!mas || lista.hasAttribute('data-gd-lista')) return;
    const enBarra = [...lista.children].filter((pieza) => pieza !== mas);
    // La pestaña en la que estás no tiene enlace: se copia el aspecto de otra.
    const modelo = enBarra.find((pieza) => pieza.querySelector(':scope > a[href*="/search?"]'));
    if (!modelo) return;
    lista.setAttribute('data-gd-lista', '');

    const buscar = (tipo) => enBarra.find((pieza) => tipoDe(pieza) === tipo);

    if (activo('pestanasFijas')) {
      // Las principales que falten en la barra.
      let anterior = buscar('todo') || enBarra[0];
      for (const [tipo, udm, texto] of [['imagenes', '2', palabra(0)], ['videos', '7', palabra(1)]]) {
        let pestana = buscar(tipo);
        if (!pestana) {
          const url = new URL('/search', location.origin);
          url.searchParams.set('q', BUSQUEDA);
          url.searchParams.set('udm', udm);
          completar(url);
          pestana = copiarPestana(modelo, texto, url.href);
          pestana.setAttribute('data-gd-fija', '');
          anterior.after(pestana);
          enBarra.push(pestana);
        }
        anterior = pestana;
      }
    }

    // En Europa Google no trae la pestaña de Maps. Donde sí la trae, se cambia por esta.
    if (activo('mapas')) {
      const maps = copiarPestana(modelo, 'Maps',
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSQUEDA)}`);
      maps.setAttribute('data-gd-mapas', '');
      const videos = buscar('videos');
      if (videos) videos.after(maps);
      else mas.before(maps);
    }
  }

  // Google deja vacío el sitio de "Herramientas" y lo rellena al final de la carga, y al
  // aparecer empujaba a "Más". Mientras tanto se pone uno provisional, copiado de "Más",
  // que Google sustituye por el suyo. Si se pulsa antes, el clic se guarda para el bueno.
  let herramientasPulsado = false;
  function adelantarHerramientas() {
    const lista = document.querySelector('[data-gd-lista]');
    const sitio = lista && lista.parentElement.querySelector(':scope > [data-noaftde]');
    if (!sitio) return;
    const bueno = document.getElementById('hdtb-tls');
    const provisional = sitio.querySelector('[data-gd-herramientas]');
    if (bueno) {
      if (provisional) provisional.remove();
      if (herramientasPulsado) setTimeout(() => bueno.click(), 300); // Google tarda un poco en atenderlo.
      herramientasPulsado = false;
    } else if (!sitio.firstElementChild && document.readyState !== 'complete') {
      const copia = lista.querySelector(':scope > [role="listitem"] > [aria-expanded]').cloneNode(true);
      for (const pieza of [copia, ...copia.querySelectorAll('*')]) {
        for (const dato of ['id', 'jsname', 'jsaction', 'jscontroller', 'aria-controls', 'aria-label', 'data-ved', 'data-hveid']) {
          pieza.removeAttribute(dato);
        }
      }
      escribirEn(copia, palabra(2));
      copia.setAttribute('data-gd-herramientas', '');
      copia.addEventListener('click', () => { herramientasPulsado = true; });
      sitio.append(copia);
      // Por si en esta página Google no trae el suyo.
      addEventListener('load', () => setTimeout(() => copia.remove(), 4000));
    }
  }

  // Quita de la barra cualquier otra pestaña y la deja en "Más", y quita de "Más" las que
  // se han subido a la barra. Se repasa siempre, porque Google puede añadirlas tarde o
  // rellenar el menú después.
  function mandarSobrantesAMas() {
    const lista = document.querySelector('[data-gd-lista]');
    if (!lista) return;
    const mas = lista.querySelector(':scope > [role="listitem"]:has(> [aria-expanded])');
    const menu = mas && mas.querySelector('[role="list"]');
    for (const subida of lista.querySelectorAll(':scope > [data-gd-fija]')) {
      const original = menu && [...menu.children].find((opcion) => sonIguales(opcion, subida));
      if (!original) continue;
      marcar(original, 'pestanasFijas');
      // El nombre que le da Google manda sobre el que se puso mientras llegaba.
      const nombre = original.textContent.trim();
      if (nombre && subida.textContent.trim() !== nombre) escribirEn(subida, nombre);
    }
    for (const pieza of lista.children) {
      if (pieza === mas || !nombreDe(pieza) || pieza.hasAttribute('data-gd-mapas')) continue;
      const tipo = tipoDe(pieza);
      if (tipo && (tipo !== 'maps' || activo('mapas'))) continue; // Tiene su sitio o su casilla.
      if (pieza.querySelector('[aria-current]')) continue; // Es la pestaña en la que estás.
      marcar(pieza, 'pestanasFijas');

      const enlace = pieza.querySelector('a[href]');
      const opciones = menu ? [...menu.children].filter((opcion) => opcion.querySelector('a')) : [];
      if (!enlace || !opciones.length || opciones.some((opcion) => sonIguales(opcion, pieza))) continue;
      const copia = copiarPestana(opciones[0], pieza.textContent.trim(), enlace.href);
      copia.setAttribute('data-gd-fija', '');
      menu.append(copia);
    }
  }

  // Donde Google ya trae su propia pestaña de Maps, para que no salga dos veces.
  function quitarMapsDeGoogle() {
    const lista = document.querySelector('[data-gd-lista]:has([data-gd-mapas])');
    for (const enlace of lista ? lista.querySelectorAll('a[href*="/maps"], a[href*="//maps."]') : []) {
      if (enlace.closest('[data-gd-mapas]') || tipoDeUrl(new URL(enlace.href)) !== 'maps') continue;
      marcar(enlace.closest('[role="none"]') || enlace.closest('[role="listitem"]'), 'mapas');
    }
  }

  // Pone "Noticias" la primera del menú "Más", copiando el aspecto de las demás.
  function ponerNoticiasEnMas() {
    const menu = document.querySelector('[role="navigation"] [role="listitem"] [role="list"]:has(> [role="none"])');
    if (!menu || menu.querySelector('[data-gd-noticias]')) return;
    // Hasta que no ha llegado lo que va detrás, el menú puede estar a medias.
    if (document.readyState === 'loading' && !document.getElementById('hdtb-tls')) return;
    const enlace = menu.closest('[role="navigation"]').querySelector('a[href*="tbm=nws"]');
    if (!enlace) return; // Aún se está cargando, o ya estamos en Noticias.

    let opcion = enlace.closest('[role="none"]');
    if (!opcion) {
      const modelo = menu.querySelector(':scope > [role="none"]');
      if (!modelo.querySelector('a')) return;
      opcion = copiarPestana(modelo, enlace.textContent.trim(), enlace.href);
      opcion.setAttribute('data-gd-noticias', '');
    }
    if (menu.firstElementChild !== opcion) menu.prepend(opcion);
  }

  const TITULOS_PLEGABLES = [
    ['publicaciones', titulos('últimas publicaciones', 'latest posts(?: from.*)?', 'últimas postagens', 'derniers posts',
      'neueste beiträge', 'ultimi post', 'nieuwste posts', 'najnowsze posty')],
    ['buscan', TITULO_BUSCAN],
  ];

  // Esconde un bloque detrás del botón "Ver más" de su columna.
  function plegar(bloque, clave, columna) {
    bloque.setAttribute('data-gd-plegado', clave);
    if (columna.hasAttribute('data-gd-columna')) return;
    columna.setAttribute('data-gd-columna', '');
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = palabra(3);
    boton.addEventListener('click', () => {
      const abierta = columna.toggleAttribute('data-gd-abierta');
      boton.textContent = abierta ? palabra(4) : palabra(3);
    });
    const caja = document.createElement('div');
    caja.setAttribute('data-gd-boton', '');
    caja.append(boton);
    columna.append(caja);
  }

  function plegarPanel() {
    for (const titulo of document.querySelectorAll('#rhs [role="heading"]')) {
      const texto = titulo.textContent.trim();
      const encontrado = TITULOS_PLEGABLES.find(([, patron]) => patron.test(texto));
      const bloque = encontrado && titulo.closest('[data-rrhs]');
      if (bloque && !bloque.hasAttribute('data-gd-plegado')) plegar(bloque, encontrado[0], bloque.parentElement);
    }
  }

  // Lleva "Ver resultados relacionados" al panel de la derecha, el primero de "Ver más".
  function llevarRelacionados() {
    const titulo = document.querySelector(`${FILA_VER} ${TITULO_VER}`);
    if (!titulo) return;
    const cargando = document.readyState === 'loading';
    const vecino = document.querySelector('#rhs [data-rrhs]');
    const columna = vecino ? vecino.parentElement : !cargando && document.getElementById('rhs');
    if (!columna) {
      if (!cargando) document.documentElement.setAttribute('data-gd-sin-panel', '');
      return;
    }
    marcar(titulo.closest('[data-st-tgt="appbar"] > div'), 'verRelacionados'); // La fila, ya vacía.
    const bloque = document.createElement('div');
    bloque.append(...titulo.parentElement.children);
    titulo.textContent = titulo.getAttribute('aria-label');
    columna.prepend(bloque);
    plegar(bloque, 'verRelacionados', columna);
  }

  function revisar() {
    plegarPanel();
    if (activo('verRelacionados')) llevarRelacionados();
    colocarPestanas();
    if (EN_IMAGENES && activo('herramientasAntes')) adelantarHerramientas();
    if (activo('pestanasFijas')) mandarSobrantesAMas();
    if (activo('mapas')) quitarMapsDeGoogle();
    if (activo('cookies')) rechazarCookies();
    if (activo('temaOscuro')) revisarTema();
    if (activo('noticiasEnMas')) ponerNoticiasEnMas();

    for (const titulo of document.querySelectorAll('#rso [role="heading"], #rhs [role="heading"], [role="main"] > :not(#center_col) [role="heading"]')) {
      if (vistos.has(titulo)) continue;
      const texto = titulo.textContent.trim();
      if (!texto) continue; // Aún se está cargando.
      vistos.add(titulo);
      const encontrado = TITULOS.find(([, patron]) => patron.test(texto));
      if (!encontrado) continue;
      const [clave] = encontrado;
      if (clave === 'ia') marcar(rotuloIA(titulo), clave);
      else if (titulo.closest('#rso')) marcar(bloqueDe(titulo), clave);
    }

    if (activo('ia')) buscarRotuloIA();

    for (const titulo of document.querySelectorAll('#bres [role="heading"]')) {
      const texto = titulo.textContent.trim();
      const bloque = titulo.closest('#bres > *');
      // En otros idiomas se reconoce porque es una lista de búsquedas.
      const esLista = bloque && bloque.querySelectorAll('a[href*="/search?"]').length > 3;
      if (TITULO_RELACIONADAS.test(texto) || TITULO_BUSCAN.test(texto) || esLista) marcar(bloque, 'relacionadas');
    }

    // El aviso va en una fila del pie distinta de la de los enlaces (#fsl).
    for (const fila of document.querySelectorAll('#sfooter :has(~ * #fsl)')) {
      if (AVISO_PERSONALIZADOS.test(fila.textContent.trim())) marcar(fila, 'personalizados');
    }

    const herramientas = EN_IMAGENES && document.getElementById('hdtb-tls');
    if (herramientas) {
      const barra = herramientas.closest('[role="navigation"]');
      for (const enlace of barra ? barra.querySelectorAll('a') : []) {
        if (vistos.has(enlace)) continue;
        vistos.add(enlace);
        if (!TITULO_GUARDADOS.test(enlace.textContent.trim())) continue;
        let caja = enlace;
        while (caja.parentElement && !caja.parentElement.contains(herramientas)) caja = caja.parentElement;
        marcar(caja, 'guardados');
      }
    }
  }

  /* ======================================================================
   * 7. TELEMETRÍA, IA, COOKIES Y UBICACIÓN
   * ==================================================================== */

  // Cambia una función de la página, también si el script va en modo aislado.
  const pagina = typeof unsafeWindow === 'undefined' ? window : unsafeWindow;
  function cambiar(objeto, nombre, nueva) {
    try {
      objeto[nombre] = typeof exportFunction === 'function' ? exportFunction(nueva, pagina) : nueva;
    } catch (e) { /* Si no se puede cambiar, se deja como estaba. */ }
  }

  function bloquearTelemetria() {
    const RASTREO = /^https?:\/\/(?:www\.google\.[a-z.]+\/(?:gen_204|client_204|csi)\b|play\.google\.com\/log\b|(?:www\.)?googleadservices\.com\/|csi\.gstatic\.com\/)/;
    const esRastreo = (url) => {
      try { return RASTREO.test(new URL(String(url), location.href).href); } catch (e) { return false; }
    };

    const { navigator: nav, XMLHttpRequest: Xhr } = pagina;
    const avisar = nav.sendBeacon;
    cambiar(nav, 'sendBeacon', function (url, datos) {
      return esRastreo(url) ? true : avisar.call(nav, url, datos);
    });

    const pedir = pagina.fetch;
    cambiar(pagina, 'fetch', function (recurso, opciones) {
      const url = recurso && recurso.url ? recurso.url : recurso;
      if (esRastreo(url)) return pagina.Promise.resolve(new pagina.Response('[]'));
      return pedir.call(pagina, recurso, opciones);
    });

    const abrir = Xhr.prototype.open;
    cambiar(Xhr.prototype, 'open', function (metodo, url, ...resto) {
      if (esRastreo(url)) return abrir.call(this, 'GET', 'data:application/json,[]', true);
      return abrir.call(this, metodo, url, ...resto);
    });

    // Al pulsar un enlace: sin aviso a Google y, si se puede, directo a la web.
    const limpiarEnlace = (evento) => {
      const enlace = evento.target.closest && evento.target.closest('a[href]');
      if (!enlace || !activo('telemetria')) return;
      enlace.removeAttribute('ping');
      if (enlace.pathname !== '/url' || enlace.hostname !== location.hostname) return;
      const partes = new URL(enlace.href).searchParams;
      const real = partes.get('url') || partes.get('q') || '';
      if (/^https?:\/\//.test(real)) enlace.href = real;
    };
    for (const tipo of ['pointerdown', 'click']) addEventListener(tipo, limpiarEnlace, true);
  }

  // La IA se pide aparte, con la página ya abierta. Esa petición se queda sin salir.
  function bloquearIA() {
    const PETICION_IA = /\/async\/(?:folsrch|folif)\b/;
    const pedir = pagina.fetch;
    cambiar(pagina, 'fetch', function (recurso, opciones) {
      const url = recurso && recurso.url ? recurso.url : recurso;
      // Una carrera sin corredores no acaba nunca: Google espera sin dar error.
      if (PETICION_IA.test(String(url))) return pagina.Promise.race(new pagina.Array());
      return pedir.call(pagina, recurso, opciones);
    });
  }

  // Aviso de cookies encima de la búsqueda: está oculto y se pulsa "Rechazar todo".
  let rechazando = false;
  function rechazarCookies() {
    if (rechazando || !document.getElementById('W0wltc')) return;
    rechazando = true;
    let intentos = 0;
    let abierto = false;
    const probar = () => {
      const aviso = document.getElementById('xe7COe');
      const sigue = aviso && aviso.style.display !== 'none';
      if (abierto && !sigue) return; // Rechazado.
      if (sigue) {
        abierto = true;
        document.getElementById('W0wltc').click();
      }
      intentos += 1;
      if (intentos < 30) setTimeout(probar, 200);
      else if (sigue) document.documentElement.setAttribute('data-gd-aviso', ''); // Que se pueda contestar.
    };
    probar();
  }

  function bloquearUbicacion() {
    const geo = pagina.navigator.geolocation;
    if (!geo) return;
    const negar = function (bien, mal) {
      if (typeof mal === 'function') setTimeout(() => mal({ code: 1, message: '' }), 0);
      return 0;
    };
    cambiar(geo, 'getCurrentPosition', negar);
    cambiar(geo, 'watchPosition', negar);
  }

  /* ======================================================================
   * 8. EL LOGO LLEVA A LA NUEVA PESTAÑA
   *    Firefox no deja abrir esa página desde un script, pero sí volver a ella.
   *    Las pestañas que abres tú empiezan ahí, así que se vuelve al principio.
   * ==================================================================== */

  function irANuevaPestana() {
    // Pestaña abierta desde un enlace: no hay principio al que volver.
    if (history.length < 2) {
      GM_openInTab('about:blank', { active: true });
      return;
    }
    // Retroceder de más no hace nada. Se prueba de más a menos, y el primer salto
    // que funciona es justo el del principio de la pestaña.
    let saltos = history.length - 1;
    let espera = 0;
    const probar = () => {
      history.go(-saltos);
      saltos -= 1;
      if (saltos > 0) espera = setTimeout(probar, 250);
    };
    addEventListener('pagehide', () => clearTimeout(espera), { once: true });
    probar();
  }

  addEventListener('click', (evento) => {
    // Solo el clic normal: con Ctrl o la rueda, el enlace funciona como siempre.
    if (evento.button !== 0 || evento.ctrlKey || evento.shiftKey || evento.metaKey) return;
    const logo = evento.target.closest && evento.target.closest('a[href*="/webhp"]');
    if (!logo || !activo('logoNueva')) return;
    evento.preventDefault();
    evento.stopImmediatePropagation();
    irANuevaPestana();
  }, true);

  /* ======================================================================
   * 9. TEMA NEGRO SIN CUENTA
   *    Google guarda el tema en el navegador. Si no hay cuenta y la página sale
   *    clara, se le pide una vez que guarde el negro y se recarga. A partir de
   *    ahí sale negra ella sola.
   * ==================================================================== */

  let temaRevisado = cambiandoDireccion;

  function revisarTema() {
    if (temaRevisado || !document.body) return;
    const cabecera = document.querySelector('#gb a[href*="accounts.google."]');
    if (!cabecera) return; // Aún no ha llegado el botón de la cuenta.
    temaRevisado = true;
    const sinCuenta = cabecera.href.includes('ServiceLogin');
    if (sinCuenta && !paginaOscura()) guardarNegro();
  }

  async function guardarNegro() {
    const MARCA = 'gd-tema';
    let tapa = null;
    try {
      if (sessionStorage.getItem(MARCA)) return; // Ya se intentó en esta pestaña.
      sessionStorage.setItem(MARCA, '1');

      // Se tapa la página clara mientras tanto, para que no dé un fogonazo.
      tapa = crearTapa(NEGRO);
      document.documentElement.append(tapa);
      setTimeout(() => tapa.remove(), 4000);

      // La portada trae la firma que Google pide para guardar un ajuste.
      // Se pide en el idioma de la página, para no cambiárselo a nadie.
      const idioma = encodeURIComponent(document.documentElement.lang || 'en');
      const portada = await (await fetch(`/?hl=${idioma}`)).text();
      const firma = portada.match(/\/setprefs\?[^"']*?sig=([^&"']+)/);
      if (!firma) throw new Error('sin firma');
      const volver = encodeURIComponent(`${location.origin}/`);
      await fetch(`/setprefs?hl=${idioma}&sig=${firma[1]}&cs=2&prev=${volver}`, { redirect: 'manual' });
      location.reload();
    } catch (e) {
      if (tapa) tapa.remove(); // Si algo falla, la página se queda como estaba.
    }
  }

  /* ======================================================================
   * 10. PANEL DE OPCIONES
   *    Sale en inglés, y arriba se puede elegir otro idioma. No depende de Google.
   * ==================================================================== */

  const ESTILO_PANEL = `
    :host { all: initial; }
    .fondo { position: fixed; inset: 0; z-index: 2147483647; background: #0008;
      display: flex; align-items: center; justify-content: center;
      font: 14px/20px "Google Sans", "Segoe UI", Arial, sans-serif; }
    .panel { --fondo: #fff; --texto: #1f1f1f; --suave: #5f6368; --linea: #e3e3e3; --color: #0b57d0;
      box-sizing: border-box; width: min(420px, 94vw); max-height: 88vh; overflow: auto;
      padding: 20px 24px; border-radius: 20px; background: var(--fondo); color: var(--texto);
      box-shadow: 0 8px 40px #0006; }
    .panel.oscuro { --fondo: #282a2f; --texto: #e8e8e8; --suave: #a4a8ad; --linea: #3f4247; --color: #a8c7fa;
      color-scheme: dark; }
    header { display: flex; align-items: center; gap: 10px; }
    h2 { margin: 0; font-size: 18px; line-height: 24px; font-weight: 500; }
    .version { flex: 1; color: var(--suave); }
    button { width: 32px; height: 32px; border: 0; border-radius: 50%; background: none;
      color: var(--texto); font: inherit; font-size: 18px; cursor: pointer; }
    button:hover { background: var(--linea); }
    h3 { margin: 16px 0 4px; padding-top: 14px; border-top: 1px solid var(--linea);
      font-size: 12px; line-height: 16px; font-weight: 500; color: var(--color); }
    label { display: flex; align-items: center; justify-content: space-between; gap: 16px;
      padding: 5px 0; cursor: pointer; }
    .general { margin-top: 12px; font-weight: 500; }
    select { flex: none; max-width: 60%; padding: 5px 8px; border: 1px solid var(--linea); border-radius: 8px;
      background: var(--fondo); color: var(--texto); font: inherit; cursor: pointer; }
    input { flex: none; width: 17px; height: 17px; margin: 0; accent-color: var(--color); cursor: pointer; }
    .opciones.apagado { opacity: .45; pointer-events: none; }
    p { margin: 14px 0 0; font-size: 12px; line-height: 16px; color: var(--suave); }`;

  const crear = (etiqueta, datos = {}, ...hijos) => {
    const elemento = Object.assign(document.createElement(etiqueta), datos);
    elemento.append(...hijos);
    return elemento;
  };

  function paginaOscura() {
    const color = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [];
    if (color.length < 3 || color[3] === '0') return matchMedia('(prefers-color-scheme: dark)').matches;
    return color.slice(0, 3).reduce((suma, n) => suma + Number(n), 0) < 384;
  }

  const IDIOMAS = textosDelPanel(); // Apartado 12.
  const CLAVE_IDIOMA = 'idioma'; // No cambiar: aquí se guarda el idioma del panel.
  let idioma = GM_getValue(CLAVE_IDIOMA, 'en');
  if (!IDIOMAS[idioma]) idioma = 'en';

  // Texto del panel en el idioma elegido. Las líneas van en el orden de CLAVES.
  const CLAVES = ['menu', 'cerrar', 'general', 'nota', 'idioma',
    ...Object.entries(GRUPOS).flatMap(([grupo, claves]) => [grupo, ...claves])];
  const lineas = (codigo) => IDIOMAS[codigo][1].trim().split('\n').map((linea) => linea.trim());
  const texto = (clave) => lineas(idioma)[CLAVES.indexOf(clave)] || lineas('en')[CLAVES.indexOf(clave)];

  let ordenMenu = null;
  function ponerMenu() {
    if (ordenMenu !== null) GM_unregisterMenuCommand(ordenMenu);
    ordenMenu = GM_registerMenuCommand(texto('menu'), abrirPanel);
  }

  let panelAbierto = null;

  function cerrarPanel() {
    if (panelAbierto) panelAbierto.remove();
    panelAbierto = null;
    removeEventListener('keydown', teclaPanel, true);
  }

  function teclaPanel(evento) {
    if (evento.key !== 'Escape') return;
    evento.stopPropagation();
    cerrarPanel();
  }

  function abrirPanel() {
    if (panelAbierto) return;

    const opciones = crear('div', { className: 'opciones' });
    const atenuar = () => opciones.classList.toggle('apagado', !ajustes.general);

    const casilla = (clave) => {
      const marca = crear('input', { type: 'checkbox', checked: ajustes[clave] });
      marca.addEventListener('change', () => {
        ajustes[clave] = marca.checked;
        GM_setValue(CLAVE_AJUSTES, { ...ajustes });
        atenuar();
        aplicarEstilos();
      });
      return crear('label', {}, texto(clave), marca);
    };

    for (const [grupo, claves] of Object.entries(GRUPOS)) {
      opciones.append(crear('h3', { textContent: texto(grupo) }), ...claves.map(casilla));
    }
    atenuar();

    const general = casilla('general');
    general.className = 'general';

    const selector = crear('select', {},
      ...Object.entries(IDIOMAS).map(([codigo, [nombre]]) => crear('option', { value: codigo, textContent: nombre })));
    selector.value = idioma;
    selector.addEventListener('change', () => {
      idioma = selector.value;
      GM_setValue(CLAVE_IDIOMA, idioma);
      ponerMenu();
      cerrarPanel();
      abrirPanel();
    });

    const cerrar = crear('button', { type: 'button', textContent: '✕', title: texto('cerrar') });
    cerrar.addEventListener('click', cerrarPanel);

    const panel = crear('div', { className: paginaOscura() ? 'panel oscuro' : 'panel', dir: idioma === 'ar' ? 'rtl' : 'ltr' },
      crear('header', {},
        crear('h2', { textContent: NOMBRE }),
        crear('span', { className: 'version', textContent: `v${VERSION}` }),
        cerrar),
      crear('label', {}, `${texto('idioma')}${idioma === 'en' ? '' : ' / Language'}`, selector),
      general,
      opciones,
      crear('p', { textContent: texto('nota') }));

    const fondo = crear('div', { className: 'fondo' }, panel);
    fondo.addEventListener('click', (evento) => { if (evento.target === fondo) cerrarPanel(); });

    // Va en su propia cápsula para no mezclarse con Google ni otras extensiones.
    panelAbierto = document.createElement('div');
    panelAbierto.attachShadow({ mode: 'open' }).append(crear('style', { textContent: ESTILO_PANEL }), fondo);
    document.body.append(panelAbierto);
    addEventListener('keydown', teclaPanel, true);
  }

  /* ======================================================================
   * 11. ARRANQUE
   * ==================================================================== */

  ponerMenu();

  if (activo('telemetria')) bloquearTelemetria();
  if (activo('ia')) bloquearIA();
  if (activo('ubicacion')) bloquearUbicacion();

  aplicarEstilos();
  ponerHoja();
  new MutationObserver(() => {
    ponerHoja();
    revisar();
  }).observe(document, { childList: true, subtree: true });
  revisar();
  document.addEventListener('DOMContentLoaded', revisar);

  /* ======================================================================
   * 12. TEXTOS DEL PANEL
   *    Una línea por texto, todas en el mismo orden: el de CLAVES (apartado 10).
   *    Para añadir un idioma basta con copiar uno y traducir sus líneas.
   * ==================================================================== */

  function textosDelPanel() {
    return {
      en: ['English', `
        Open settings
        Close
        Enable the script *
        * Reload the page to see these changes in full.
        Language
        Top of the page
        Remove the left sidebar
        Put the logo to the left of the search box
        The logo opens the browser's New Tab page
        Remove the Quick settings gear
        Remove the share button
        Remove the Google apps button
        Remove the profile picture
        Remove voice search
        Tabs
        Images and Videos always visible, the rest under More
        Add Maps to the right of Videos
        Remove News from the bar
        Put News in the More menu
        Remove Short videos
        Remove Web
        Remove the More menu
        Remove Tools (except in Images)
        Remove the suggestions below the tabs
        Results
        Remove everything AI *
        Remove ads and sponsored results
        Remove What people are saying
        Remove People also ask
        Remove Places (unless you search for restaurants)
        Smaller Top stories
        Right panel
        See results about, inside See more *
        Latest posts, inside See more
        People also search for, inside See more
        Images
        Remove the thumbnail filters
        Remove Related searches between the photos
        Remove the save button on each photo
        Put Tools to the left of More
        Remove the magnifying glass button
        Remove Saved items
        Bottom of the page
        Remove People also search for
        Remove the personalized results notice
        Remove Help and Send feedback
        Appearance
        Black theme when signed out *
        Privacy and filters
        Always reject cookies, without showing the notice
        Don't share my exact location *
        Block telemetry *
        Show results unfiltered and unblurred (signed out) *`],
      es: ['Español', `
        Abrir opciones
        Cerrar
        Activar el script *
        * Estos cambios se notan del todo al recargar la página.
        Idioma
        Arriba
        Quitar la barra lateral izquierda
        Poner el logo a la izquierda del buscador
        El logo lleva a la Nueva pestaña del navegador
        Quitar la rueda de Ajustes rápidos
        Quitar el botón de compartir
        Quitar las aplicaciones de Google
        Quitar el perfil
        Quitar la búsqueda por voz
        Pestañas
        Imágenes y Vídeos siempre a la vista, y las demás en Más
        Poner Maps a la derecha de Vídeos
        Quitar Noticias de la barra
        Poner Noticias en el menú Más
        Quitar Vídeos cortos
        Quitar Web
        Quitar el menú Más
        Quitar Herramientas (menos en Imágenes)
        Quitar las sugerencias bajo las pestañas
        Resultados
        Quitar todo lo de IA *
        Quitar anuncios y patrocinados
        Quitar Opiniones de usuarios
        Quitar Más preguntas
        Quitar Sitios y Sitios web relacionados (menos si buscas restaurantes)
        Noticias destacadas en pequeño
        Panel de la derecha
        Ver resultados relacionados, dentro de Ver más *
        Últimas publicaciones, dentro de Ver más
        Otras personas también buscan, dentro de Ver más
        Imágenes
        Quitar los filtros con miniatura
        Quitar Búsquedas relacionadas entre las fotos
        Quitar el botón de guardar de cada foto
        Poner Herramientas a la izquierda de Más
        Quitar el botón de la lupa
        Quitar Elementos guardados
        Final de la página
        Quitar Otras personas también buscan
        Quitar el aviso de resultados personalizados
        Quitar Ayuda y Enviar comentarios
        Aspecto
        Tema negro si no hay cuenta iniciada *
        Privacidad y filtros
        Rechazar siempre las cookies, sin que salga el aviso
        No compartir mi ubicación exacta *
        Bloquear la telemetría *
        Ver resultados sin filtrar ni desenfocar (sin cuenta) *`],
      pt: ['Português', `
        Abrir opções
        Fechar
        Ativar o script *
        * Recarregue a página para ver estas mudanças por completo.
        Idioma
        Topo da página
        Remover a barra lateral esquerda
        Pôr o logotipo à esquerda da caixa de pesquisa
        O logotipo abre a página Nova guia do navegador
        Remover a engrenagem de Configurações rápidas
        Remover o botão de compartilhar
        Remover os apps do Google
        Remover o perfil
        Remover a pesquisa por voz
        Guias
        Imagens e Vídeos sempre visíveis, e as outras em Mais
        Pôr Maps à direita de Vídeos
        Remover Notícias da barra
        Pôr Notícias no menu Mais
        Remover Vídeos curtos
        Remover Web
        Remover o menu Mais
        Remover Ferramentas (exceto em Imagens)
        Remover as sugestões abaixo das guias
        Resultados
        Remover tudo de IA *
        Remover anúncios e patrocinados
        Remover O que as pessoas estão dizendo
        Remover As pessoas também perguntam
        Remover Lugares (exceto ao buscar restaurantes)
        Principais notícias em tamanho pequeno
        Painel da direita
        Ver resultados sobre, dentro de Ver mais *
        Últimas postagens, dentro de Ver mais
        As pessoas também pesquisam, dentro de Ver mais
        Imagens
        Remover os filtros com miniatura
        Remover Pesquisas relacionadas entre as fotos
        Remover o botão de salvar de cada foto
        Pôr Ferramentas à esquerda de Mais
        Remover o botão da lupa
        Remover Itens salvos
        Final da página
        Remover As pessoas também pesquisam
        Remover o aviso de resultados personalizados
        Remover Ajuda e Enviar feedback
        Aparência
        Tema preto sem conta conectada *
        Privacidade e filtros
        Rejeitar sempre os cookies, sem mostrar o aviso
        Não compartilhar minha localização exata *
        Bloquear a telemetria *
        Ver resultados sem filtro nem desfoque (sem conta) *`],
      fr: ['Français', `
        Ouvrir les paramètres
        Fermer
        Activer le script *
        * Rechargez la page pour voir tous ces changements.
        Langue
        Haut de la page
        Retirer la barre latérale gauche
        Placer le logo à gauche de la barre de recherche
        Le logo ouvre la page Nouvel onglet du navigateur
        Retirer la roue des Paramètres rapides
        Retirer le bouton de partage
        Retirer les applications Google
        Retirer le profil
        Retirer la recherche vocale
        Onglets
        Images et Vidéos toujours visibles, les autres dans Plus
        Placer Maps à droite de Vidéos
        Retirer Actualités de la barre
        Mettre Actualités dans le menu Plus
        Retirer Vidéos courtes
        Retirer Web
        Retirer le menu Plus
        Retirer Outils (sauf dans Images)
        Retirer les suggestions sous les onglets
        Résultats
        Retirer tout ce qui concerne l'IA *
        Retirer les annonces et résultats sponsorisés
        Retirer Avis des internautes
        Retirer Autres questions
        Retirer Lieux (sauf si vous cherchez un restaurant)
        À la une en petit format
        Panneau de droite
        Voir les résultats sur, dans Voir plus *
        Derniers posts, dans Voir plus
        Recherches associées, dans Voir plus
        Images
        Retirer les filtres avec miniature
        Retirer les recherches associées entre les photos
        Retirer le bouton d'enregistrement de chaque photo
        Placer Outils à gauche de Plus
        Retirer le bouton loupe
        Retirer Éléments enregistrés
        Bas de la page
        Retirer les recherches associées
        Retirer l'avis de résultats personnalisés
        Retirer Aide et Envoyer des commentaires
        Apparence
        Thème noir sans compte connecté *
        Confidentialité et filtres
        Toujours refuser les cookies, sans afficher l'avis
        Ne pas partager ma position exacte *
        Bloquer la télémétrie *
        Voir les résultats sans filtre ni flou (sans compte) *`],
      de: ['Deutsch', `
        Einstellungen öffnen
        Schließen
        Skript aktivieren *
        * Lade die Seite neu, um alle Änderungen zu sehen.
        Sprache
        Seitenanfang
        Linke Seitenleiste entfernen
        Logo links neben das Suchfeld setzen
        Das Logo öffnet die Seite „Neuer Tab“ des Browsers
        Zahnrad der Schnelleinstellungen entfernen
        Teilen-Schaltfläche entfernen
        Google-Apps entfernen
        Profil entfernen
        Sprachsuche entfernen
        Tabs
        Bilder und Videos immer sichtbar, der Rest unter Mehr
        Maps rechts neben Videos setzen
        News aus der Leiste entfernen
        News ins Menü Mehr setzen
        Kurze Videos entfernen
        Web entfernen
        Menü Mehr entfernen
        Suchfilter entfernen (außer bei Bilder)
        Vorschläge unter den Tabs entfernen
        Ergebnisse
        Alles mit KI entfernen *
        Anzeigen und Gesponsertes entfernen
        Nutzermeinungen entfernen
        Ähnliche Fragen entfernen
        Orte entfernen (außer bei der Suche nach Restaurants)
        Schlagzeilen kleiner anzeigen
        Rechte Spalte
        Ergebnisse anzeigen für, unter Mehr anzeigen *
        Neueste Beiträge, unter Mehr anzeigen
        Wird auch oft gesucht, unter Mehr anzeigen
        Bilder
        Filter mit Vorschaubild entfernen
        Ähnliche Suchanfragen zwischen den Fotos entfernen
        Speichern-Schaltfläche auf jedem Foto entfernen
        Suchfilter links neben Mehr setzen
        Lupe entfernen
        Gespeicherte Elemente entfernen
        Seitenende
        Wird auch oft gesucht entfernen
        Hinweis auf personalisierte Ergebnisse entfernen
        Hilfe und Feedback geben entfernen
        Darstellung
        Schwarzes Design ohne Anmeldung *
        Datenschutz und Filter
        Cookies immer ablehnen, ohne den Hinweis zu zeigen
        Meinen genauen Standort nicht teilen *
        Telemetrie blockieren *
        Ergebnisse ungefiltert und unverpixelt zeigen (ohne Anmeldung) *`],
      it: ['Italiano', `
        Apri impostazioni
        Chiudi
        Attiva lo script *
        * Ricarica la pagina per vedere tutte le modifiche.
        Lingua
        Inizio della pagina
        Togli la barra laterale sinistra
        Metti il logo a sinistra della casella di ricerca
        Il logo apre la pagina Nuova scheda del browser
        Togli l'ingranaggio delle Impostazioni rapide
        Togli il pulsante di condivisione
        Togli le app Google
        Togli il profilo
        Togli la ricerca vocale
        Schede
        Immagini e Video sempre visibili, le altre in Altro
        Metti Maps a destra di Video
        Togli Notizie dalla barra
        Metti Notizie nel menu Altro
        Togli Video brevi
        Togli Web
        Togli il menu Altro
        Togli Strumenti (tranne in Immagini)
        Togli i suggerimenti sotto le schede
        Risultati
        Togli tutto ciò che riguarda l'IA *
        Togli annunci e risultati sponsorizzati
        Togli Cosa dicono le persone
        Togli Le persone hanno chiesto anche
        Togli Luoghi (tranne se cerchi ristoranti)
        Notizie principali in piccolo
        Pannello di destra
        Visualizza risultati relativi a, in Mostra altro *
        Ultimi post, in Mostra altro
        Ricerche correlate, in Mostra altro
        Immagini
        Togli i filtri con miniatura
        Togli le ricerche correlate tra le foto
        Togli il pulsante di salvataggio da ogni foto
        Metti Strumenti a sinistra di Altro
        Togli il pulsante della lente
        Togli Elementi salvati
        Fine della pagina
        Togli le ricerche correlate
        Togli l'avviso di risultati personalizzati
        Togli Guida e Invia feedback
        Aspetto
        Tema nero senza account collegato *
        Privacy e filtri
        Rifiuta sempre i cookie, senza mostrare l'avviso
        Non condividere la mia posizione esatta *
        Blocca la telemetria *
        Mostra i risultati senza filtri né sfocature (senza account) *`],
      nl: ['Nederlands', `
        Instellingen openen
        Sluiten
        Script inschakelen *
        * Laad de pagina opnieuw om alle wijzigingen te zien.
        Taal
        Bovenkant van de pagina
        Linkerzijbalk verwijderen
        Logo links van het zoekvak zetten
        Het logo opent de pagina Nieuw tabblad van de browser
        Tandwiel van Snelle instellingen verwijderen
        Deelknop verwijderen
        Google-apps verwijderen
        Profiel verwijderen
        Spraakgestuurd zoeken verwijderen
        Tabbladen
        Afbeeldingen en Video's altijd zichtbaar, de rest onder Meer
        Maps rechts van Video's zetten
        Nieuws uit de balk verwijderen
        Nieuws in het menu Meer zetten
        Korte video's verwijderen
        Web verwijderen
        Menu Meer verwijderen
        Tools verwijderen (behalve bij Afbeeldingen)
        Suggesties onder de tabbladen verwijderen
        Resultaten
        Alles met AI verwijderen *
        Advertenties en gesponsorde resultaten verwijderen
        Wat mensen zeggen verwijderen
        Mensen vragen ook verwijderen
        Plaatsen verwijderen (behalve als je restaurants zoekt)
        Topverhalen kleiner tonen
        Rechterpaneel
        Resultaten bekijken over, onder Meer tonen *
        Nieuwste posts, onder Meer tonen
        Mensen zoeken ook naar, onder Meer tonen
        Afbeeldingen
        Filters met miniatuur verwijderen
        Gerelateerde zoekopdrachten tussen de foto's verwijderen
        Opslaan-knop op elke foto verwijderen
        Tools links van Meer zetten
        Vergrootglasknop verwijderen
        Opgeslagen items verwijderen
        Onderkant van de pagina
        Mensen zoeken ook naar verwijderen
        Melding over gepersonaliseerde resultaten verwijderen
        Help en Feedback sturen verwijderen
        Weergave
        Zwart thema zonder ingelogd account *
        Privacy en filters
        Cookies altijd weigeren, zonder de melding te tonen
        Mijn exacte locatie niet delen *
        Telemetrie blokkeren *
        Resultaten ongefilterd en onvervaagd tonen (zonder account) *`],
      pl: ['Polski', `
        Otwórz ustawienia
        Zamknij
        Włącz skrypt *
        * Odśwież stronę, aby zobaczyć wszystkie zmiany.
        Język
        Góra strony
        Usuń lewy pasek boczny
        Umieść logo po lewej stronie pola wyszukiwania
        Logo otwiera stronę Nowa karta przeglądarki
        Usuń ikonę Szybkich ustawień
        Usuń przycisk udostępniania
        Usuń aplikacje Google
        Usuń profil
        Usuń wyszukiwanie głosowe
        Karty
        Grafika i Wideo zawsze widoczne, reszta w menu Więcej
        Dodaj Mapy po prawej stronie Wideo
        Usuń Wiadomości z paska
        Umieść Wiadomości w menu Więcej
        Usuń Krótkie filmy
        Usuń Sieć
        Usuń menu Więcej
        Usuń Narzędzia (oprócz Grafiki)
        Usuń sugestie pod kartami
        Wyniki
        Usuń wszystko, co dotyczy AI *
        Usuń reklamy i wyniki sponsorowane
        Usuń opinie użytkowników
        Usuń Podobne pytania
        Usuń Miejsca (chyba że szukasz restauracji)
        Mniejsze Najważniejsze artykuły
        Prawy panel
        Zobacz wyniki dotyczące, w sekcji Pokaż więcej *
        Najnowsze posty, w sekcji Pokaż więcej
        Podobne wyszukiwania, w sekcji Pokaż więcej
        Grafika
        Usuń filtry z miniaturami
        Usuń podobne wyszukiwania między zdjęciami
        Usuń przycisk zapisywania z każdego zdjęcia
        Umieść Narzędzia po lewej stronie Więcej
        Usuń przycisk lupy
        Usuń Zapisane elementy
        Dół strony
        Usuń podobne wyszukiwania
        Usuń informację o wynikach spersonalizowanych
        Usuń Pomoc i Prześlij opinię
        Wygląd
        Czarny motyw bez zalogowanego konta *
        Prywatność i filtry
        Zawsze odrzucaj pliki cookie, bez pokazywania komunikatu
        Nie udostępniaj mojej dokładnej lokalizacji *
        Blokuj telemetrię *
        Pokazuj wyniki bez filtrowania i rozmycia (bez konta) *`],
      tr: ['Türkçe', `
        Ayarları aç
        Kapat
        Betiği etkinleştir *
        * Tüm değişiklikleri görmek için sayfayı yenileyin.
        Dil
        Sayfanın üstü
        Sol kenar çubuğunu kaldır
        Logoyu arama kutusunun soluna yerleştir
        Logo, tarayıcının Yeni Sekme sayfasını açar
        Hızlı ayarlar simgesini kaldır
        Paylaş düğmesini kaldır
        Google uygulamalarını kaldır
        Profili kaldır
        Sesli aramayı kaldır
        Sekmeler
        Görseller ve Videolar hep görünsün, diğerleri Daha Fazla menüsünde olsun
        Haritalar'ı Videolar'ın sağına ekle
        Haberler'i çubuktan kaldır
        Haberler'i Daha Fazla menüsüne koy
        Kısa videolar'ı kaldır
        Web'i kaldır
        Daha Fazla menüsünü kaldır
        Araçlar'ı kaldır (Görseller hariç)
        Sekmelerin altındaki önerileri kaldır
        Sonuçlar
        Yapay zekayla ilgili her şeyi kaldır *
        Reklamları ve sponsorlu sonuçları kaldır
        Kullanıcı görüşlerini kaldır
        Diğer soruları kaldır
        Yerleri kaldır (restoran aramaları hariç)
        Öne çıkan haberleri küçült
        Sağ panel
        Şununla ilgili sonuçlar, Daha fazla göster içinde *
        Son gönderiler, Daha fazla göster içinde
        Kullanıcılar bunları da aradı, Daha fazla göster içinde
        Görseller
        Küçük resimli filtreleri kaldır
        Fotoğrafların arasındaki ilgili aramaları kaldır
        Her fotoğraftaki kaydet düğmesini kaldır
        Araçlar'ı Daha Fazla'nın soluna yerleştir
        Büyüteç düğmesini kaldır
        Kaydedilen öğeleri kaldır
        Sayfanın altı
        İlgili aramaları kaldır
        Kişiselleştirilmiş sonuç bildirimini kaldır
        Yardım ve Geri bildirim gönder'i kaldır
        Görünüm
        Oturum açılmamışsa siyah tema *
        Gizlilik ve filtreler
        Çerezleri her zaman reddet, bildirimi gösterme
        Tam konumumu paylaşma *
        Telemetriyi engelle *
        Sonuçları filtresiz ve bulanıklaştırmadan göster (oturum açmadan) *`],
      ru: ['Русский', `
        Открыть настройки
        Закрыть
        Включить скрипт *
        * Перезагрузите страницу, чтобы увидеть все изменения.
        Язык
        Верх страницы
        Убрать левую боковую панель
        Поместить логотип слева от строки поиска
        Логотип открывает новую вкладку браузера
        Убрать значок быстрых настроек
        Убрать кнопку «Поделиться»
        Убрать приложения Google
        Убрать профиль
        Убрать голосовой поиск
        Вкладки
        Картинки и Видео всегда на виду, остальные в меню «Ещё»
        Добавить Карты справа от Видео
        Убрать Новости с панели
        Поместить Новости в меню «Ещё»
        Убрать Короткие видео
        Убрать «Веб»
        Убрать меню «Ещё»
        Убрать Инструменты (кроме Картинок)
        Убрать подсказки под вкладками
        Результаты
        Убрать всё, что связано с ИИ *
        Убрать рекламу и спонсорские результаты
        Убрать мнения пользователей
        Убрать похожие вопросы
        Убрать Места (кроме поиска ресторанов)
        Уменьшить Главные новости
        Правая панель
        Результаты по теме, внутри «Показать ещё» *
        Последние публикации, внутри «Показать ещё»
        Люди также ищут, внутри «Показать ещё»
        Картинки
        Убрать фильтры с миниатюрами
        Убрать похожие запросы между фото
        Убрать кнопку сохранения на каждом фото
        Поместить Инструменты слева от «Ещё»
        Убрать кнопку с лупой
        Убрать сохранённое
        Низ страницы
        Убрать «Люди также ищут»
        Убрать уведомление о персонализированных результатах
        Убрать Справку и отправку отзыва
        Внешний вид
        Чёрная тема без входа в аккаунт *
        Конфиденциальность и фильтры
        Всегда отклонять файлы cookie, не показывая уведомление
        Не сообщать моё точное местоположение *
        Блокировать телеметрию *
        Показывать результаты без фильтра и размытия (без аккаунта) *`],
      ar: ['العربية', `
        فتح الإعدادات
        إغلاق
        تفعيل السكربت *
        * أعد تحميل الصفحة لرؤية كل التغييرات.
        اللغة
        أعلى الصفحة
        إزالة الشريط الجانبي الأيسر
        وضع الشعار على يسار مربع البحث
        الشعار يفتح صفحة علامة التبويب الجديدة في المتصفح
        إزالة رمز الإعدادات السريعة
        إزالة زر المشاركة
        إزالة تطبيقات Google
        إزالة الملف الشخصي
        إزالة البحث الصوتي
        علامات التبويب
        إظهار الصور والفيديوهات دائمًا، والبقية ضمن المزيد
        إضافة خرائط بجانب الفيديوهات
        إزالة الأخبار من الشريط
        وضع الأخبار في قائمة المزيد
        إزالة الفيديوهات القصيرة
        إزالة الويب
        إزالة قائمة المزيد
        إزالة الأدوات (ما عدا في الصور)
        إزالة الاقتراحات أسفل علامات التبويب
        النتائج
        إزالة كل ما يخص الذكاء الاصطناعي *
        إزالة الإعلانات والنتائج الدعائية
        إزالة آراء المستخدمين
        إزالة الأسئلة الأخرى
        إزالة الأماكن (إلا عند البحث عن مطاعم)
        تصغير أهم الأخبار
        اللوحة اليمنى
        النتائج ذات الصلة، ضمن عرض المزيد *
        أحدث المشاركات، ضمن عرض المزيد
        عمليات بحث أخرى، ضمن عرض المزيد
        الصور
        إزالة الفلاتر ذات الصور المصغّرة
        إزالة عمليات البحث ذات الصلة بين الصور
        إزالة زر الحفظ من كل صورة
        وضع الأدوات قبل المزيد
        إزالة زر العدسة المكبّرة
        إزالة العناصر المحفوظة
        أسفل الصفحة
        إزالة عمليات البحث الأخرى
        إزالة إشعار النتائج المخصّصة
        إزالة المساعدة وإرسال الملاحظات
        المظهر
        مظهر أسود عند عدم تسجيل الدخول *
        الخصوصية والفلاتر
        رفض ملفات تعريف الارتباط دائمًا دون إظهار الإشعار
        عدم مشاركة موقعي الدقيق *
        حظر القياس عن بُعد *
        عرض النتائج دون فلترة أو تمويه (دون تسجيل الدخول) *`],
      hi: ['हिन्दी', `
        सेटिंग खोलें
        बंद करें
        स्क्रिप्ट चालू करें *
        * सभी बदलाव देखने के लिए पेज फिर से लोड करें।
        भाषा
        पेज का ऊपरी हिस्सा
        बाईं साइडबार हटाएं
        लोगो को सर्च बॉक्स के बाईं ओर रखें
        लोगो ब्राउज़र का नया टैब पेज खोलता है
        क्विक सेटिंग का आइकॉन हटाएं
        शेयर बटन हटाएं
        Google ऐप्लिकेशन हटाएं
        प्रोफ़ाइल हटाएं
        बोलकर खोजने का बटन हटाएं
        टैब
        इमेज और वीडियो हमेशा दिखें, बाकी सब ज़्यादा में
        Maps को वीडियो के दाईं ओर रखें
        बार से समाचार हटाएं
        समाचार को ज़्यादा मेन्यू में रखें
        छोटे वीडियो हटाएं
        वेब हटाएं
        ज़्यादा मेन्यू हटाएं
        टूल हटाएं (इमेज को छोड़कर)
        टैब के नीचे के सुझाव हटाएं
        नतीजे
        AI से जुड़ा सब कुछ हटाएं *
        विज्ञापन और प्रायोजित नतीजे हटाएं
        लोगों की राय हटाएं
        लोग यह भी पूछते हैं हटाएं
        जगहें हटाएं (रेस्टोरेंट खोजने पर छोड़कर)
        मुख्य खबरें छोटे आकार में
        दायां पैनल
        इनसे जुड़े नतीजे देखें, और देखें के अंदर *
        नई पोस्ट, और देखें के अंदर
        लोग यह भी खोजते हैं, और देखें के अंदर
        इमेज
        थंबनेल वाले फ़िल्टर हटाएं
        फ़ोटो के बीच मिलती-जुलती खोजें हटाएं
        हर फ़ोटो से सेव बटन हटाएं
        टूल को ज़्यादा के बाईं ओर रखें
        आवर्धक लेंस बटन हटाएं
        सेव किए गए आइटम हटाएं
        पेज का निचला हिस्सा
        लोग यह भी खोजते हैं हटाएं
        मनमुताबिक नतीजों की सूचना हटाएं
        सहायता और सुझाव भेजें हटाएं
        दिखावट
        साइन इन न होने पर काली थीम *
        निजता और फ़िल्टर
        कुकी हमेशा अस्वीकार करें, सूचना दिखाए बिना
        मेरी सटीक जगह शेयर न करें *
        टेलीमेट्री ब्लॉक करें *
        नतीजे बिना फ़िल्टर और धुंधलेपन के दिखाएं (साइन इन के बिना) *`],
      id: ['Bahasa Indonesia', `
        Buka setelan
        Tutup
        Aktifkan skrip *
        * Muat ulang halaman untuk melihat semua perubahan.
        Bahasa
        Bagian atas halaman
        Hapus bilah sisi kiri
        Letakkan logo di sebelah kiri kotak penelusuran
        Logo membuka halaman Tab Baru browser
        Hapus ikon Setelan cepat
        Hapus tombol bagikan
        Hapus aplikasi Google
        Hapus profil
        Hapus penelusuran suara
        Tab
        Gambar dan Video selalu terlihat, sisanya di Lainnya
        Tambahkan Maps di sebelah kanan Video
        Hapus Berita dari bilah
        Letakkan Berita di menu Lainnya
        Hapus Video pendek
        Hapus Web
        Hapus menu Lainnya
        Hapus Alat (kecuali di Gambar)
        Hapus saran di bawah tab
        Hasil
        Hapus semua yang terkait AI *
        Hapus iklan dan hasil bersponsor
        Hapus pendapat pengguna
        Hapus Orang lain juga bertanya
        Hapus Tempat (kecuali saat mencari restoran)
        Perkecil Berita populer
        Panel kanan
        Lihat hasil tentang, di dalam Lihat lainnya *
        Postingan terbaru, di dalam Lihat lainnya
        Orang lain juga menelusuri, di dalam Lihat lainnya
        Gambar
        Hapus filter bergambar mini
        Hapus penelusuran terkait di antara foto
        Hapus tombol simpan di setiap foto
        Letakkan Alat di sebelah kiri Lainnya
        Hapus tombol kaca pembesar
        Hapus Item tersimpan
        Bagian bawah halaman
        Hapus Orang lain juga menelusuri
        Hapus pemberitahuan hasil yang dipersonalisasi
        Hapus Bantuan dan Kirim masukan
        Tampilan
        Tema hitam saat tidak login *
        Privasi dan filter
        Selalu tolak cookie, tanpa menampilkan pemberitahuan
        Jangan bagikan lokasi persis saya *
        Blokir telemetri *
        Tampilkan hasil tanpa filter dan tanpa blur (tanpa login) *`],
      ja: ['日本語', `
        設定を開く
        閉じる
        スクリプトを有効にする *
        * すべての変更を反映するには、ページを再読み込みしてください。
        言語
        ページ上部
        左のサイドバーを消す
        ロゴを検索ボックスの左に置く
        ロゴでブラウザの新しいタブページを開く
        クイック設定の歯車を消す
        共有ボタンを消す
        Google アプリを消す
        プロフィールを消す
        音声検索を消す
        タブ
        画像と動画を常に表示し、残りは「もっと見る」に入れる
        動画の右にマップを置く
        バーからニュースを消す
        ニュースを「もっと見る」メニューに入れる
        ショート動画を消す
        ウェブを消す
        「もっと見る」メニューを消す
        ツールを消す（画像を除く）
        タブの下の候補を消す
        検索結果
        AI 関連をすべて消す *
        広告とスポンサーの結果を消す
        ユーザーの意見を消す
        関連する質問を消す
        場所を消す（レストランを検索した場合を除く）
        トップニュースを小さく表示する
        右のパネル
        関連する結果を「もっと見る」の中に入れる *
        最新の投稿を「もっと見る」の中に入れる
        他の人はこちらも検索を「もっと見る」の中に入れる
        画像
        サムネイル付きフィルタを消す
        写真の間の関連する検索を消す
        各写真の保存ボタンを消す
        ツールを「もっと見る」の左に置く
        虫めがねボタンを消す
        保存済みを消す
        ページ下部
        他の人はこちらも検索を消す
        パーソナライズされた結果のお知らせを消す
        ヘルプとフィードバックを消す
        外観
        ログインしていないときは黒いテーマにする *
        プライバシーとフィルタ
        Cookie を常に拒否し、通知を表示しない
        正確な現在地を共有しない *
        テレメトリをブロックする *
        結果をフィルタやぼかしなしで表示する（未ログイン時） *`],
      ko: ['한국어', `
        설정 열기
        닫기
        스크립트 사용 *
        * 모든 변경사항을 보려면 페이지를 새로고침하세요.
        언어
        페이지 상단
        왼쪽 사이드바 제거
        로고를 검색창 왼쪽에 배치
        로고를 누르면 브라우저의 새 탭 페이지 열기
        빠른 설정 톱니바퀴 제거
        공유 버튼 제거
        Google 앱 제거
        프로필 제거
        음성 검색 제거
        탭
        이미지와 동영상은 항상 표시하고 나머지는 더보기에 넣기
        동영상 오른쪽에 지도 추가
        표시줄에서 뉴스 제거
        뉴스를 더보기 메뉴에 넣기
        짧은 동영상 제거
        웹 제거
        더보기 메뉴 제거
        도구 제거(이미지 제외)
        탭 아래 추천 제거
        검색결과
        AI 관련 항목 모두 제거 *
        광고 및 스폰서 결과 제거
        사용자 의견 제거
        관련 질문 제거
        장소 제거(음식점 검색 시 제외)
        주요 뉴스를 작게 표시
        오른쪽 패널
        관련 결과 보기를 더 보기 안에 넣기 *
        최신 게시물을 더 보기 안에 넣기
        함께 찾은 검색어를 더 보기 안에 넣기
        이미지
        미리보기 이미지 필터 제거
        사진 사이의 관련 검색어 제거
        각 사진의 저장 버튼 제거
        도구를 더보기 왼쪽에 배치
        돋보기 버튼 제거
        저장된 항목 제거
        페이지 하단
        함께 찾은 검색어 제거
        맞춤 검색결과 안내 제거
        고객센터 및 의견 보내기 제거
        모양
        로그인하지 않았을 때 검은색 테마 *
        개인정보 보호 및 필터
        알림을 표시하지 않고 항상 쿠키 거부
        내 정확한 위치를 공유하지 않기 *
        원격 분석 차단 *
        필터와 흐림 없이 결과 표시(로그아웃 상태) *`],
      zh: ['中文', `
        打开设置
        关闭
        启用脚本 *
        * 重新加载页面后，这些更改才会完全生效。
        语言
        页面顶部
        移除左侧边栏
        将徽标放在搜索框左侧
        点击徽标打开浏览器的新标签页
        移除快捷设置齿轮
        移除分享按钮
        移除 Google 应用
        移除个人资料
        移除语音搜索
        标签
        始终显示图片和视频，其余放入“更多”
        在视频右侧添加地图
        从栏中移除新闻
        将新闻放入“更多”菜单
        移除短视频
        移除网页
        移除“更多”菜单
        移除工具（图片除外）
        移除标签下方的建议
        搜索结果
        移除所有 AI 内容 *
        移除广告和赞助内容
        移除用户评论
        移除相关问题
        移除地点（搜索餐厅时除外）
        缩小显示焦点新闻
        右侧面板
        将“查看相关结果”放入“查看更多” *
        将“最新帖子”放入“查看更多”
        将“用户还搜索了”放入“查看更多”
        图片
        移除带缩略图的筛选条件
        移除照片之间的相关搜索
        移除每张照片上的保存按钮
        将工具放在“更多”左侧
        移除放大镜按钮
        移除已保存的内容
        页面底部
        移除“用户还搜索了”
        移除个性化搜索结果提示
        移除帮助和发送反馈
        外观
        未登录时使用黑色主题 *
        隐私与筛选
        始终拒绝 Cookie，且不显示通知
        不分享我的精确位置 *
        阻止遥测 *
        显示未经过滤和模糊处理的结果（未登录时） *`],
    };
  }
})();
