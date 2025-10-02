console.log("Task 7 script loaded");
const API_URL = 'https://jsonplaceholder.typicode.com/users';

const userContainer = document.getElementById('userContainer');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const reloadBtn = document.getElementById('reloadBtn');

async function fetchUsers() {
    try {
        loadingDiv.style.display = 'block';
        errorDiv.style.display = 'none';
        userContainer.innerHTML = '';

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const users = await response.json();

        loadingDiv.style.display = 'none';
        
        displayUsers(users);
        
    } catch (error) {
        loadingDiv.style.display = 'none';
        errorDiv.style.display = 'block';
        errorDiv.textContent = `Error fetching users: ${error.message}. Please check your internet connection and try again.`;
        console.error('Fetch error:', error);
    }
}

function displayUsers(users) {
    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';

        userCard.innerHTML = `
            <h2>${user.name}</h2>
            <div class="user-info">
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
                <p><strong>Street:</strong> ${user.address.street}</p>
                <p><strong>Suite:</strong> ${user.address.suite}</p>
                <p><strong>Zipcode:</strong> ${user.address.zipcode}</p>
                <p><strong>Company:</strong> ${user.company.name}</p>
            </div>
        `;
        
        userContainer.appendChild(userCard);
    });
}

reloadBtn.addEventListener('click', fetchUsers);

fetchUsers();