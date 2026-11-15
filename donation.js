function showForm(type) {
    const forms = document.querySelectorAll('.donation-form');
    forms.forEach(f => f.style.display = 'none');
    const selectedForm = document.getElementById(type + '-form');
    if (selectedForm) {
        selectedForm.style.display = 'block';
        selectedForm.scrollIntoView({ behavior: 'smooth' });
    }
}

const moneyForm = document.getElementById('money-form');
if (moneyForm) {
    const paymentSelect = moneyForm.querySelector('select[name="payment"]');
    if (paymentSelect) {
        // Create payment details section below dropdown
        let detailsDiv = document.getElementById('payment-details');
        if (!detailsDiv) {
            detailsDiv = document.createElement('div');
            detailsDiv.id = 'payment-details';
            paymentSelect.insertAdjacentElement('afterend', detailsDiv);
        }
        paymentSelect.addEventListener('change', function () {
            detailsDiv.innerHTML = '';
            // UPI PAYMENT
            if (this.value === 'UPI') {
                detailsDiv.innerHTML = `
                    <div class="payment-option-details">
                        <h3>UPI Payment</h3>
                        <p>Scan the QR code below to complete your payment.</p>
                        <img src="upi-qr.jpg"
                             alt="UPI QR Code"
                             class="upi-qr">
                        <p><b>After completing your payment:</b></p>
                        <p>
                            Please take a screenshot of your successful
                            payment and send it to our email address.
                        </p>
                        <p>
                            <b>Email: YOUR_ACTIVATED_EMAIL@gmail.com</b>
                        </p>
                        <p>
                            Thank you for supporting Helping Hands! ❤️
                        </p>
                    </div>
                `;
            }
            // BANK TRANSFER
            else if (this.value === 'Bank Transfer') {
                detailsDiv.innerHTML = `
                    <div class="payment-option-details">
                        <h3>Bank Transfer</h3>
                        <p>
                            Please contact our Helping Hands team
                            to receive verified bank account details.
                        </p>
                        <p>
                            After completing the transfer, please
                            send your payment screenshot to our email.
                        </p>
                        <p>
                            <b>Email: YOUR_ACTIVATED_EMAIL@gmail.com</b>
                        </p>
                    </div>
                `;
            }
            // CARD PAYMENT
            else if (this.value === 'Card - Payment Gateway') {
                detailsDiv.innerHTML = `
                    <div class="payment-option-details">
                        <h3>Card Payment</h3>
                        <p>
                            You can pay using your Credit Card
                            or Debit Card through a secure payment gateway.
                        </p>
                        <button type="button" onclick="openPaymentGateway()">
                            Pay Securely
                        </button>
                        <p>
                            Your card number, expiry date and CVV
                            should only be entered on the secure
                            payment gateway.
                        </p>
                    </div>
                `;
            }
            // CASH PAYMENT
            else if (this.value === 'Cash') {
                detailsDiv.innerHTML = `
                    <div class="payment-option-details">
                        <h3>Cash Donation</h3>
                        <p>
                            Please hand over your donation
                            at our local Helping Hands office.
                        </p>
                        <p>
                            Our team will contact you with further details.
                        </p>
                    </div>
                `;
            }

        });
    }
}

function openPaymentGateway() {
    alert('Secure payment gateway is not connected yet.');

}

async function sendDonationEmail(event, donationType) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.form-status');
    formData.append(
        '_subject',
        'New Donation Request - ' + donationType
    );
    formData.append('_template', 'table');

    // Never send sensitive card details through email.
    formData.delete('cardnumber');
    formData.delete('expiry');
    formData.delete('cvv');

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';
    }

    if (status) {
        status.textContent = 'Submitting your donation request...';
        status.style.color = '#164734';
    }

    try {

        const response = await fetch(
            'https://formsubmit.co/ajax/bsivaleela5@gmail.com',
            {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            }
        );

        const result = await response.json();

        if (
            response.ok &&
            (result.success === true || result.success === 'true')
        ) {

            if (status) {
                status.style.color = 'green';
                status.textContent =
                    '❤️ Thank you! Your donation request has been submitted successfully. Our team will contact you soon.';
            }

            form.reset();

            // Clear payment details after successful submission
            if (form.id === 'money-form') {

                const detailsDiv =
                    document.getElementById('payment-details');

                if (detailsDiv) {
                    detailsDiv.innerHTML = '';
                }
            }

        } else {

            throw new Error('Email submission failed');

        }

    } catch (error) {

        if (status) {
            status.style.color = 'red';
            status.textContent =
                'Sorry! Something went wrong. Please try again.';
        }

        console.error('Donation Email Error:', error);

    } finally {

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = 'Submit Donation →';
        }

    }
}


// ======================================
// 5. INDIVIDUAL DONATION FUNCTIONS
// ======================================

function processMoneyDonation(event) {
    sendDonationEmail(event, 'Money Donation');
}

function processFoodDonation(event) {
    sendDonationEmail(event, 'Food Donation');
}

function processClothsDonation(event) {
    sendDonationEmail(event, 'Clothes Donation');
}

function processGroceryDonation(event) {
    sendDonationEmail(event, 'Grocery Donation');
}

function processBooksDonation(event) {
    sendDonationEmail(event, 'Books Donation');
}

function processElderlyDonation(event) {
    sendDonationEmail(event, 'Elderly Care Donation');
}

function processEducationDonation(event) {
    sendDonationEmail(event, 'Education Support Donation');
}

function processWomenDonation(event) {
    sendDonationEmail(event, 'Women Empowerment Donation');
}

function processHealthcareDonation(event) {
    sendDonationEmail(event, 'Healthcare Donation');
}


// ======================================
// 6. CONNECT ALL 9 FORMS TO EMAIL
// ======================================

const donationForms = [
    ['money-form', processMoneyDonation],
    ['food-form', processFoodDonation],
    ['clothes-form', processClothsDonation],
    ['grocery-form', processGroceryDonation],
    ['books-form', processBooksDonation],
    ['elderly-form', processElderlyDonation],
    ['education-form', processEducationDonation],
    ['women-form', processWomenDonation],
    ['healthcare-form', processHealthcareDonation]
];

donationForms.forEach(function (item) {

    const form = document.getElementById(item[0]);

    if (form) {
        form.addEventListener('submit', item[1]);
    }

});
