// Select Top Button
let btn = document.getElementById("topBtn");

// Show or Hide Top Button
window.onscroll = function () {

    if (document.body.scrollTop > 200 ||
        document.documentElement.scrollTop > 200) {

        btn.style.display = "block";

    }
    else {

        btn.style.display = "none";

    }
};

// Scroll to Top
btn.onclick = function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

};

// Welcome Message
window.onload = function () {

    alert("Welcome to Muhammad Umair Abdullah's Personal Portfolio!");

};

// Card Hover Effect
let cards = document.querySelectorAll(".card");

cards.forEach(function(card){

    card.addEventListener("mouseenter", function(){

        card.style.transform = "scale(1.03)";
        card.style.transition = "0.4s";

    });

    card.addEventListener("mouseleave", function(){

        card.style.transform = "scale(1)";

    });

});

// Navigation Active Color
let links = document.querySelectorAll("nav a");

links.forEach(function(link){

    link.addEventListener("click", function(){

        links.forEach(function(item){

            item.style.backgroundColor = "";

            item.style.color = "";

        });

        this.style.backgroundColor = "#ffffff";
        this.style.color = "#0d6efd";

    });

});

// Contact Form Validation
let form = document.querySelector("form");

form.addEventListener("submit", function(event){

    let name = document.querySelector("input[name='name']").value;
    let email = document.querySelector("input[name='email']").value;
    let message = document.querySelector("textarea").value;

    if(name=="" || email=="" || message==""){

        alert("Please fill all fields.");

        event.preventDefault();

    }
    else{

        alert("Thank you! Your message has been submitted.");

    }

});