document.addEventListener('DOMContentLoaded', function () {
    var passwordInput = document.getElementById('password');
    var form = document.querySelector('form');
    var eyeBalls = document.querySelectorAll('.eye-ball');
    var btn = document.querySelector('.btn');

    passwordInput.addEventListener('focus', function () {
        form.classList.add('up');
    });

    passwordInput.addEventListener('blur', function () {
        form.classList.remove('up');
    });

    document.addEventListener('mousemove', function (event) {
        var dw = document.documentElement.clientWidth / 15;
        var dh = document.documentElement.clientHeight / 15;
        var x = event.pageX / dw;
        var y = event.pageY / dh;
        eyeBalls.forEach(function (eyeBall) {
            eyeBall.style.width = x + 'px';
            eyeBall.style.height = y + 'px';
        });
    });

    btn.addEventListener('click', function () {
        form.classList.add('wrong-entry');
        setTimeout(function () {
            form.classList.remove('wrong-entry');
        }, 3000);
    });
});
