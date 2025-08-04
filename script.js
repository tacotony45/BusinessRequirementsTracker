const reqForm = document.getElementById('reqForm');
const reqList = document.getElementById('reqList');

reqForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('reqTitle').value;
    const status = document.getElementById('reqStatus').value;

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${title} - Status: ${status}</span>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
    `;
    reqList.appendChild(li);

    reqForm.reset();

    // Delete functionality
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });

    // Edit functionality
    li.querySelector('.edit-btn').addEventListener('click', () => {
        const newTitle = prompt("Edit Requirement Title:", title);
        const newStatus = prompt("Edit Status:", status);
        if (newTitle && newStatus) {
            li.querySelector('span').textContent = `${newTitle} - Status: ${newStatus}`;
        }
    });
});
