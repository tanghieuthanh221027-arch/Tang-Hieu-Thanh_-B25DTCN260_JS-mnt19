let contacts = [];

const form = document.getElementById("contact-form");
const nameCt = document.getElementById("contact-name");
const phone = document.getElementById("contact-phone");
const email = document.getElementById("contact-email");
const contactBody = document.getElementById("contact-tbody");

form.addEventListener("submit", addContact);

function addContact(e) {
    e.preventDefault();

    const nameContact = nameCt.value.trim();
    const phoneContact = phone.value.trim();
    const emailContact = email.value.trim();

    if (!nameContact || !phoneContact || !emailContact) {
        alert("Vui lòng nhập đầy đủ thông tin");
        return;
    }

    let newContact = {
        id: contacts.length > 0 ? contacts[contacts.length - 1].id + 1 : 0,
        name: nameContact,
        phone: phoneContact,
        email: emailContact
    };

    contacts.push(newContact);

    form.reset();

    renderContact();
}

function renderContact() {
    contactBody.innerHTML = "";

    contacts.forEach((contact) => {
        let createTr = document.createElement("tr");

        createTr.innerHTML = `
            <td>${contact.id}</td>
            <td>${contact.name}</td>
            <td>${contact.phone}</td>
            <td>${contact.email}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete" onclick="deleteContact(${contact.id})">Xóa</button>
                </div>
            </td>
        `;

        contactBody.appendChild(createTr);
    });
}

function deleteContact(id) {
    contacts = contacts.filter(contact => contact.id !== id);
    renderContact();
}