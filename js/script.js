if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname);
  }
 //This is added because we found that while refreshing the page, the work section is getting loaded and not the hero(starting)
