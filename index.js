$(document).ready(function() {
     $('.hamburger').click(function() {
        $('.nav-links').toggleClass('active');
    });

    $('.nav-links a').click(function(e) {
        e.preventDefault(); 

        var target = $(this).attr('href'); 

        $('html, body').animate({
            scrollTop: $(target).offset().top
        }, 800);

        $('.nav-links').removeClass('active');
    });


    function fadeAbout() {
        $('.about p').each(function() {
            var elemTop = $(this).offset().top;
            var windowBottom = $(window).scrollTop() + $(window).height();

            if (windowBottom > elemTop + 50) { 
                $(this).animate({opacity: 1, top: 0}, 800);
            }
        });
    }

   
    $('.about p').css({opacity: 0, position: 'relative', top: '20px'});

 
    $(window).on('scroll', fadeAbout);
    fadeAbout(); 
});


AOS.init();

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
