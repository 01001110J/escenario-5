export const navigate = (path) => {
  window.history.pushState({}, "", path);
  router();
};

export const router = async () => {
  const routes = {
    "/": "/src/pages/home.html",
    "/service": "/src/pages/services.html",
    "/favorites": "/src/pages/fav.html",
    "/contact": "/src/pages/contact.html",
  };

  const path = window.location.pathname;
  const route = routes[path] || routes["/"];

  const html = await fetch(route).then(r => r.text());
  document.getElementById("app").innerHTML = html;

  window.scrollTo(0, 0);
};

window.onpopstate = router;
