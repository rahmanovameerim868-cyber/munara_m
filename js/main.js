function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

const modal = document.getElementById('orderModal');
const modalItemName = document.getElementById('modalItemName');
const toast = document.getElementById('toast');

function openModal(itemName) {
    modalItemName.textContent = itemName;
    modal.classList.remove('invisible', 'opacity-0');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.add('invisible', 'opacity-0');
    document.getElementById('order-name').value = '';
    document.getElementById('order-phone').value = '';
    document.body.style.overflow = '';
}

function submitOrder() {
    const name = document.getElementById('order-name').value;
    const phone = document.getElementById('order-phone').value;

    if (!name || !phone) {
        showToast('Пожалуйста, заполните все поля!');
        return;
    }

    closeModal();
    showToast('Заказ успешно оформлен! Мы свяжемся с вами.');
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');

    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}

function showSuccess() {
    const phone = document.getElementById('form-phone').value;
    const successMsg = document.getElementById('success-msg');
    const form = document.getElementById('callback-form');

    if (!phone) {
        showToast('Введите номер телефона!');
        return;
    }

    form.classList.add('hidden');
    successMsg.classList.remove('hidden');

    setTimeout(() => {
        form.classList.remove('hidden');
        successMsg.classList.add('hidden');
        form.reset();
    }, 5000);
}
