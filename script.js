document.addEventListener('DOMContentLoaded', () => {
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            // Hero Section
            document.getElementById("salon-logo").src = data.branding.logo;
            document.getElementById('salon-name').textContent = data.salon.name;
            document.getElementById('salon-tagline').textContent = data.salon.tagline;
            document.getElementById('whatsapp-cta').href = `https://wa.me/${data.salon.whatsapp}`;
            document.getElementById('call-cta').href = `tel:${data.salon.phone}`;

            // About Us Section
            document.getElementById('about-description').textContent = data.about.description;

            // Services Section
            const servicesGrid = document.getElementById('services-grid');
            data.services.forEach(service => {
                const serviceCard = document.createElement('div');
                serviceCard.classList.add('service-card');
                serviceCard.innerHTML = `
                    <h3>${service.name}</h3>
                    <p>${service.description}</p>
                    <p class="price">${service.price}</p>
                `;
                servicesGrid.appendChild(serviceCard);
            });

            // Why Choose Us Section
            const whyChooseUsList = document.getElementById('why-choose-us-list');
            const icons = ['fas fa-cut', 'fas fa-pump-soap', 'fas fa-hourglass-half', 'fas fa-map-marker-alt']; // Example icons
            data.whyChooseUs.forEach((reason, index) => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `
                    <i class="${icons[index % icons.length]}"></i>
                    <span>${reason}</span>
                `;
                whyChooseUsList.appendChild(listItem);
            });

            // Gallery Section
            const galleryGrid = document.getElementById('gallery-grid');
            data.gallery.forEach(imageUrl => {
                const galleryItem = document.createElement('div');
                galleryItem.classList.add('gallery-item');
                galleryItem.innerHTML = `
                    <img src="${imageUrl}" alt="Salon Gallery Image">
                `;
                galleryGrid.appendChild(galleryItem);
            });

            // Location & Contact Section
            document.getElementById('contact-address').textContent = data.salon.address;
            document.getElementById('contact-phone').textContent = data.salon.phone;
            document.getElementById('contact-phone').href = `tel:${data.salon.phone}`;
            document.getElementById('contact-whatsapp').href = `https://wa.me/${data.salon.whatsapp}`;
            document.getElementById('contact-hours').textContent = data.salon.workingHours;
            document.getElementById('contact-landmark').textContent = `Landmark: ${data.salon.landmark}`;

            // Footer
            document.getElementById('footer-salon-name').textContent = data.salon.name;
            document.getElementById('footer-phone').textContent = data.salon.phone;
            document.getElementById('footer-phone').href = `tel:${data.salon.phone}`;
            document.getElementById('copyright-text').textContent = `© ${new Date().getFullYear()} ${data.salon.name}. All rights reserved.`;
        })
        .catch(error => console.error('Error fetching data:', error));
});
