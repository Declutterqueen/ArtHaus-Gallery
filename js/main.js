const contactForm = document.getElementById("contactForm");
const formResponse = document.getElementById("formResponse");

if(contactForm){
  contactForm.addEventListener("submit", function(e){
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message")
    };

    // You can send this data to a backend API or use a service like Formspree
    console.log("Contact Form Submitted:", data);

    formResponse.textContent = "Thank you! Your message has been sent.";
    contactForm.reset();
  });
}
