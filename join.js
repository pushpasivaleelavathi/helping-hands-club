
const form = document.getElementById("joinForm");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const status = document.getElementById("formStatus");

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    const formData = new FormData(form);

    formData.append("_subject", "New Helping Hands Volunteer Application");
    formData.append("_template", "table");

    try {
        const response = await fetch(
            "https://formsubmit.co/ajax/bsivaleela5@gmail.com",
            {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        const result = await response.json();

        if (response.ok && result.success) {
            status.style.color = "green";
            status.textContent =
                "🎉 Thank you! Your application has been submitted successfully.";

            form.reset();
        } else {
            throw new Error("Submission failed");
        }

    } catch (error) {
        status.style.color = "red";
        status.textContent =
            "Sorry! Something went wrong. Please try again.";
    }

    submitBtn.disabled = false;
    submitBtn.textContent = "Submit Application →";
});

