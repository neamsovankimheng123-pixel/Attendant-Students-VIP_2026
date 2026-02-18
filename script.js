const APP_URL = "https://script.google.com/macros/s/AKfycbyZaOVNy-0NJ2V2LqfEUNKF3mtZ-6bHMCuC6AX0mRHSk24jCqfysMZA3sZzASavwCu-Dw/exec"; 
let student = {};

function doLogin() {
    const id = document.getElementById('student-id').value.trim();
    const name = document.getElementById('username').value.trim();
    const gender = document.getElementById('gender').value;
    const uClass = document.getElementById('user-class').value.trim();

    if (id && name && gender && uClass) {
        student = { id, name, gender, uClass };
        document.getElementById('login-panel').style.display = 'none';
        document.getElementById('dash-panel').style.display = 'block';
        document.getElementById('display-name').innerText = "សួស្តី " + name;
        document.getElementById('display-detail').innerText = `ID: ${id} | Class: ${uClass}`;
    } else {
        showModal("⚠️ សូមបំពេញព័ត៌មានឱ្យគ្រប់គ្រាន់!");
    }
}

async function sendData(status) {
    const subject = document.getElementById('subject-select').value;
    showModal("⌛ កំពុងផ្ញើទិន្នន័យ...");

    const payload = { ...student, subject, status };

    try {
        await fetch(APP_URL, {
            method: "POST",
            mode: "no-cors",
            body: JSON.stringify(payload)
        });
        showModal(`✅ រួចរាល់!\nវត្តមានក្នុងមុខវិជ្ជា ${subject} ត្រូវបានកត់ត្រា។`);
        setTimeout(() => location.reload(), 3000);
    } catch (e) {
        showModal("❌ មានបញ្ហាអ៊ីនធឺណិត!");
    }
}

function showModal(msg) {
    document.getElementById('modal-msg').innerText = msg;
    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}