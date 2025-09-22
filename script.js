let button = document.querySelectorAll("#btn");

button.forEach((btn) => {
  btn.addEventListener('click', () => {
    const url = this.getAttribute('data-url');
    window.location.href = url;  });
});
