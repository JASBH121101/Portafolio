<script>
  // Obtener el botón
  const backToTopButton = document.getElementById('backToTop');

  // Mostrar el botón cuando se haga scroll
  window.onscroll = function() {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
      backToTopButton.style.display = "block";
    } else {
      backToTopButton.style.display = "none";
    }
  };

  // Al hacer clic, volver arriba suavemente
  backToTopButton.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
</script>