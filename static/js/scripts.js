/*!
* Start Bootstrap - Clean Blog v6.0.9 (https://startbootstrap.com/theme/clean-blog)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-clean-blog/blob/master/LICENSE)
*/
// Listen for the DOMContentLoaded event to ensure the HTML document is fully loaded and parsed before executing JS logic
window.addEventListener('DOMContentLoaded', () => {
    // Keep track of the user's vertical scroll position, initialized to 0
    let scrollPos = 0;
    // Retrieve the navigation bar element by its element ID 'mainNav'
    const mainNav = document.getElementById('mainNav');
    // Store the height of the navigation bar container in pixels to evaluate transition thresholds
    const headerHeight = mainNav.clientHeight;
    // Listen for the scroll event on the window to track user scrolling behavior
    window.addEventListener('scroll', function() {
        // Calculate the distance from the top of the viewport, multiplying by -1 to keep a positive coordinate value
        const currentTop = document.body.getBoundingClientRect().top * -1;
        // Check if the current vertical scroll position is less than the previous scroll position (i.e. scrolling up)
        if ( currentTop < scrollPos) {
            // If the user has scrolled down past the top and the navigation is currently fixed, display the nav bar
            if (currentTop > 0 && mainNav.classList.contains('is-fixed')) {
                // Apply the visual class to slide/fade the navigation bar back into view
                mainNav.classList.add('is-visible');
            } else {
                // Log a test statement to the console when transitioning/restoring classes near the very top of the page
                console.log(123);
                // Remove visibility and fixed positioning classes when close to the top of the viewport
                mainNav.classList.remove('is-visible', 'is-fixed');
            }
        } else {
            // If scrolling down, instantly remove the visibility layout classes to hide the navbar
            mainNav.classList.remove(['is-visible']);
            // When user scrolls down past the header navbar height and the navbar is not yet styled as fixed, fix it to viewport top
            if (currentTop > headerHeight && !mainNav.classList.contains('is-fixed')) {
                // Apply class that holds the navigation bar fixed at the top of the screen
                mainNav.classList.add('is-fixed');
            }
        }
        // Save the current top scroll coordinate to compare against on subsequent scroll cycles
        scrollPos = currentTop;
    });
})

