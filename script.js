const filterButtons = document.querySelectorAll(`[data-filter]`);
const menuSections = document.querySelectorAll(`[data-category]`);
const menuList = document.getElementById(`menu-list`);

if (menuList && filterButtons.length > 0 && menuSections.length > 0) {
    for (const button of filterButtons) {
        button.addEventListener(`click`, function (event) {
            const selectedCategory = event.currentTarget.getAttribute(`data-filter`);
            let selectedSection = null;

            for (const filterButton of filterButtons) {
                filterButton.classList.remove(`active`);
                filterButton.setAttribute(`aria-pressed`, `false`);
            }

            event.currentTarget.classList.add(`active`);
            event.currentTarget.setAttribute(`aria-pressed`, `true`);

            for (const section of menuSections) {
                const sectionCategory = section.getAttribute(`data-category`);

                if (selectedCategory === `all`) {
                    section.classList.remove(`hidden`);
                } else if (selectedCategory === sectionCategory) {
                    section.classList.remove(`hidden`);
                    selectedSection = section;
                } else {
                    section.classList.add(`hidden`);
                }
            }

            if (selectedCategory === `all`) {
                menuList.scrollIntoView({ behavior: `smooth` });
            } else if (selectedSection) {
                selectedSection.scrollIntoView({ behavior: `smooth` });
            }
        });
    }
}

const checkButton = document.querySelector(`[data-form-check]`);
const formMessage = document.getElementById(`form-message`);

if (checkButton && formMessage) {
    checkButton.addEventListener(`click`, function () {
        const nameInput = document.getElementById(`customer-name`);
        const phoneInput = document.getElementById(`customer-phone`);
        const emailInput = document.getElementById(`customer-email`);
        const quantityInput = document.getElementById(`booking-quantity`);
        const nameValue = nameInput.value.trim();
        const phoneValue = phoneInput.value.trim();
        const emailValue = emailInput.value.trim();
        const quantityValue = quantityInput.value.trim();
        let contactIsValid = false;

        if (phoneValue.length >= 10 || emailValue.length >= 6) {
            contactIsValid = true;
        }

        if (nameValue.length === 0) {
            formMessage.textContent = `Please enter your name.`;
        } else if (contactIsValid === false) {
            formMessage.textContent = `Please enter a phone number with at least 10 digits or an email address with at least 6 characters.`;
        } else if (quantityValue.length === 0 || quantityValue < 1) {
            formMessage.textContent = `Please enter a quantity of at least 1.`;
        } else {
            formMessage.textContent = `Thank you. Your inquiry details are ready to review.`;
        }
    });
}
