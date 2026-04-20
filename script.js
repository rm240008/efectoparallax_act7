document.addEventListener('DOMContentLoaded', function () {

    const layer1 = document.getElementById('layer1');
    const layer2 = document.getElementById('layer2');
    const layer3 = document.getElementById('layer3');
    const layer4 = document.getElementById('layer4');


    const speed1 = 0.04;
    const speed2 = 0.14;
    const speed3 = 0.28;
    const speed4 = 0.45;

    function updateParallax() {
        const scrollY = window.scrollY;

        layer1.style.transform = `translate3d(0, ${scrollY * speed1}px, 0)`;
        layer2.style.transform = `translate3d(0, ${scrollY * speed2}px, 0)`;
        layer3.style.transform = `translate3d(0, ${scrollY * speed3}px, 0)`;
        layer4.style.transform = `translate3d(0, ${scrollY * speed4}px, 0)`;
    }

    window.addEventListener('scroll', updateParallax);

    updateParallax();
});
