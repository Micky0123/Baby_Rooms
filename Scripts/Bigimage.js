function show(num) {
    modal = document.getElementById("myModal" + num);
    var smallImage = document.getElementById("smallImage" + num);
    var enlargedImage = document.getElementById("enlargedImage" + num);
    modal.style.display = "block";
    enlargedImage.src = smallImage.src;
    var span = document.getElementById("closeModal" + num);

    span.onclick = function () {
        modal.style.display = "none";
    }

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    window.onclick = closeModalOnClick;
}