document.addEventListener("DOMContentLoaded", function() {
    if (document.body.id === 'home-page') {
    }
    
    var carousels = document.querySelectorAll('.carousel');
    carousels.forEach(function(carousel) {
        new bootstrap.Carousel(carousel);
    });
});