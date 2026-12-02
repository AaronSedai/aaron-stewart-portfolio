const projectCards = document.querySelectorAll(".projectGallery a");
const cardLightbox = document.getElementById("cardLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

if (cardLightbox && lightboxImage) {
	projectCards.forEach(function(card) {
		card.addEventListener("click", function(event) {
			event.preventDefault();
			
			lightboxImage.src = card.href;
			cardLightbox.showModal();
		});
	});
}
if (closeLightbox && cardLightbox) {
	closeLightbox.addEventListener("click", function() {
		cardLightbox.close();
	});
}

const contactForm = document.getElementById("contactForm");
const messageConfirmation = document.getElementById("messageConfirmation");
const closeConfirmation = document.getElementById("closeConfirmation");

if(contactForm) {
	contactForm.addEventListener("submit", async function(event) {
		event.preventDefault();
		
		const formData = new FormData(contactForm);
		try {
			const response = await fetch(contactForm.action, {
				method: "POST",
				body: formData,
				headers: {
					Accept: "application/json"
				}
			});
			
			if (response.ok) {
				contactForm.reset();
				messageConfirmation.showModal();
			}else {
				alert("Your message could not be sent. Please try again.");
			}
		}catch (error) {
			alert("There was a problem sending your message. Please try again.");
		}
	});
}
if (closeConfirmation) {
	closeConfirmation.addEventListener("click", function() {
		messageConfirmation.close();
	});
}

if (messageConfirmation) {
	messageConfirmation.addEventListener("click", function(event) {
		if (event.target === messageConfirmation) {
			messageConfirmation.close();
			}
	});
}	