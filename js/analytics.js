/* Google Analytics por Tag Manager. Va en un archivo propio porque la CSP no permite scripts en línea.
   Solo corre en el sitio publicado: ni en local, ni en las vistas previas de Netlify, ni en claude.ai. */
(function () {
  if (location.hostname !== "gluten.gustavguez.com") return;
  const dl = window.dataLayer = window.dataLayer || [];
  function gtag() { dl.push(arguments); }
  // solo estadísticas: nada de publicidad
  gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  gtag("js", new Date());
  dl.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true; s.src = "https://www.googletagmanager.com/gtm.js?id=GTM-WCH5G2MV";
  document.head.append(s);
})();
