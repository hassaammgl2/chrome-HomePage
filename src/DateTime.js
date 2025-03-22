export const updateDateTime = () => {
    const timeElement = document.querySelector(".date-time .time");
    const dateElement = document.querySelector(".date-time .date");

    if (!timeElement || !dateElement) return;

    const now = new Date();

    // Format time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // Convert 24-hour format to 12-hour
    minutes = minutes.toString().padStart(2, "0");

    timeElement.innerHTML = `${hours}:${minutes}<span class="ampm">${ampm}</span> `;

    // Format date
    const options = { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' };
    dateElement.textContent = now.toLocaleDateString('en-US', options);
}


