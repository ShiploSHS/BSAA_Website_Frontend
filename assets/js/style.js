// Enable Tooltip
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
})




// dropdown global js

$('.sideDropdown').click(function () {
    $(this).siblings('.dropdownMenu').toggle().removeClass('d-none');
})


$('.passwordToogler').click(function () {
    if ($(this).siblings('input').attr('type') == 'password') {
        $(this).siblings('input').attr('type', 'text');
    } else {
        $(this).siblings('input').attr('type', 'password');
    }
})


$('.navUser').click(function () {
    $(this).next().toggle().removeClass('d-none');
})




$(document).ready(function () {

    var $videoSrc;
    $('.video-btn').click(function () {
        $videoSrc = $(this).data("src");
    });

    $('#videoModal').on('shown.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    })

    $('#videoModal').on('hide.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc);
    })
});


