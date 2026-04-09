(function (Drupal, once) {
  Drupal.behaviors.menuToggle = {
    attach: function (context) {
      once('menu-toggle', context.querySelectorAll('.menu-toggle')).forEach(function (button) {

        button.addEventListener('click', function () {
          const target = document.getElementById('main-menu');
          if (target) {
            target.classList.toggle('hidden');
          }
        });

      });

    }
  };
})(Drupal, once);
