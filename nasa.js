const apiKey = 'GhwYHXl9QIEEgSAuHBL0RKI7nboMujSB7f0YPif2'; 
const submitButton = document.getElementById('submit');
const eventDetails = document.getElementById('eventDetails');


submitButton.addEventListener('click', async () => {
    const birthdate = document.getElementById('birthdate').value;
    if (!birthdate) {
        alert('Please select a date.');
        return;
    }

 
    const selectedDate = new Date(birthdate + 'T00:00:00'); 


    const formattedDate = selectedDate.toISOString().split('T')[0];

   
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const friendlyDate = selectedDate.toLocaleDateString(undefined, options);

   
    const response = await fetch(`https://api.nasa.gov/planetary/apod?date=${formattedDate}&api_key=${apiKey}`);
    const data = await response.json();

   
    eventDetails.innerHTML = ''; 

   
    if (data.error || !data.title || !data.url || !data.explanation) {
        eventDetails.innerHTML = `<p>Unfortunately, No astronomical events occur on this date :(</p>`;
    } else {
        
        eventDetails.innerHTML = `
            <h2>On this day in ${friendlyDate}</h2>
            <h3>${data.title}</h3>
            <div class="photo-container">
                <img src="${data.url}" alt="${data.title}">
            </div>
            <p>${data.explanation}</p>
        `;
    }
});
