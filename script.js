function celebrate() {

    let age = document.getElementById("age").value;

    if (age === "" || age < 1 || age > 120) {
        document.getElementById("message").innerHTML =
            "Please enter a valid age!";
        return;
    }

    document.getElementById("message").innerHTML =

        "🎉 HAPPY BIRTHDAY WANGO! 🎉<br><br>" +

        "You are now " + age + " years old! 🎂<br><br>" +

        "May God protect you and keep you safe. ❤️<br><br>" +

        "For all these " + age +
        " years God has been with you, may you continue making great progress!<br><br>" +

        "🎈 HAVE A WONDERFUL BIRTHDAY! 🎈";
}