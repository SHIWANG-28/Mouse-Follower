addEventListener('mousemove', (e) => {
    const mouseFollower = document.querySelector('.mouse-follower');
    mouseFollower.style.left = e.pageX + 'px';
    mouseFollower.style.top = e.pageY + 'px';
});
function far(){
    mouseFollower.style.transform = 'scale(0.5)';
    requestAnimationFrame(far);
}
far();