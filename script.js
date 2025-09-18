let selectArea = document.querySelector('.dropdown-bar');
let selectText = document.getElementById('select-text');
let options = document.querySelectorAll('#option');
let list = document.querySelector('.dropdown-list');
let btn = document.getElementById('downBtn');


selectArea.onclick = function () {
    list.classList.toggle('hide');
    btn.classList.toggle('rotate');
};

for (const element of options) {
    element.onclick = function () {
        selectText.innerHTML = this.textContent;
        list.classList.toggle('hide');
        btn.classList.toggle('rotate');

    };
}
