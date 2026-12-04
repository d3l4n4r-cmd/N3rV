const idcard = document.getElementById("idcard");
const workername = document.getElementById("workername");
const place = document.getElementById("place");
const some = document.getElementById("some");
const error = document.getElementById("error");

form.addEventListener("submit", (e) => {
    const errors = [];

    if(workername.value.length <= 1){
        errors.push("Неправильно вказане ім'я")
    }

    if(idcard.value.length < 4){
        errors.push("Id картки повинно бути більше 4 символів")
    }

    if(some.value.length < 1){
        errors.push("Ви повинні вказати ваш відділ")
    }

    if(errors.length > 0) {
        e.preventDefault();
        error.toggleAttribute('hidden');
        error.innerHTML = errors.join(', <br>');
    }

})

