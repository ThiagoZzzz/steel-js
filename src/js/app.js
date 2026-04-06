document.addEventListener('DOMContentLoaded', () => {
  const modules = [initCart(), initProducts(), initContact(), initMenu(), initAuth(), initCarousel()];

  for (const module of modules) {
    try {
      module;
    } catch (error) {
      console.error('Error initializing module:', error);
    }
  }

});
