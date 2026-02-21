/**
 * Gaming Centre - Form Validation Module
 * Uses DOM2 event registration (addEventListener) exclusively.
 * All feedback is provided via DOM manipulation (no alert()).
 */
// Validates that a value is non-empty (after trimming whitespace)
function isNonEmpty(value) {
    return value.trim().length > 0;
}

// Validates an email address format. Checks for non-empty and a reasonable email pattern.
function validateEmail(email) {
    if (!isNonEmpty(email)) {
        return { valid: false, message: "Email address is required." };
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
        return { valid: false, message: "Please enter a valid email address (e.g., user@example.com)." };
    }
    return { valid: true, message: "" };
}

// Validates a nickname: non-empty, only letters, digits, and underscores.
function validateNickname(nickname) {
    // Once we implement data bases, we can probably validate the 'appropiateness' of nicknames thereon 
    if (!isNonEmpty(nickname)) {
        return { valid: false, message: "Nickname is required." };
    }
    var nicknamePattern = /^[A-Za-z0-9_]+$/;
    if (!nicknamePattern.test(nickname.trim())) {
        return { valid: false, message: "Nickname can only contain letters, digits, and underscores (no spaces or punctuation)." };
    }
    return { valid: true, message: "" };
}

/**
 * Validates a password:
 *  - At least 6 characters long
 *  - Must contain at least one non-letter character (digit or symbol)
*/
function validatePassword(password) {
    if (password.length < 6) {
        return { valid: false, message: "Password must be at least 6 characters long." };
    }

    var nonLetterPattern = /[^A-Za-z]/;
    if (!nonLetterPattern.test(password)) {
        return { valid: false, message: "Password must contain at least one non-letter character (e.g., a digit or symbol)." };
    }
    return { valid: true, message: "" };
}


// Validates that confirm password matches the original password.
function validateConfirmPassword(confirmPassword, password) {
    if (!isNonEmpty(confirmPassword)) {
        return { valid: false, message: "Please confirm your password." };
    }
    if (confirmPassword !== password) {
        return { valid: false, message: "Passwords do not match." };
    }
    return { valid: true, message: "" };
}


// Validates an avatar file path:
function validateAvatarPath(avatarPath) {
    if (!isNonEmpty(avatarPath)) {
        return { valid: false, message: "Avatar image is required. Please select an image file." };
    }

    var imageExtPattern = /\.(png|jpg|jpeg|gif)$/i;
    if (!imageExtPattern.test(avatarPath.trim())) {
        return { valid: false, message: "Avatar must be an image file ending with .png, .jpg, .jpeg, or .gif." };
    }
    return { valid: true, message: "" };
}

// Validates a date of birth:
function validateDateOfBirth(dob) {
    if (!isNonEmpty(dob)) {
        return { valid: false, message: "Date of birth is required." };
    }

    // Check YYYY-MM-DD format
    var datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(dob.trim())) {
        return { valid: false, message: "Date must be in YYYY-MM-DD format." };
    }

    // Parse and verify it's a real date
    var parts = dob.trim().split("-");
    var year = parseInt(parts[0], 10);
    var month = parseInt(parts[1], 10);
    var day = parseInt(parts[2], 10);
    var dateObj = new Date(year, month - 1, day);

    if (
        dateObj.getFullYear() !== year ||
        dateObj.getMonth() !== month - 1 ||
        dateObj.getDate() !== day
    ) {
        return { valid: false, message: "Please enter a valid date." };
    }

    // Must be today or in the past
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    dateObj.setHours(0, 0, 0, 0);

    if (dateObj > today) {
        return { valid: false, message: "Date of birth cannot be in the future." };
    }

    return { valid: true, message: "" };
}

/**
 * Shows an error message for a given form field.
 * Creates or updates an error <span> below the input, and adds the 'invalid' CSS class to the input.
*/
function showError(inputElement, message) {
    inputElement.classList.add("invalid");
    inputElement.classList.remove("valid");

    // Find or create the error message span
    var parent = inputElement.parentNode;
    var errorSpan = parent.querySelector(".error-message");
    if (!errorSpan) {
        errorSpan = document.createElement("span");
        errorSpan.className = "error-message";
        parent.appendChild(errorSpan);
    }
    errorSpan.textContent = message;
}

// Clears the error message for a given form field and marks it valid.
function clearError(inputElement) {
    inputElement.classList.remove("invalid");
    inputElement.classList.add("valid");

    var parent = inputElement.parentNode;
    var errorSpan = parent.querySelector(".error-message");
    if (errorSpan) {
        errorSpan.textContent = "";
    }
}

// Sign-up page validation
function initSignUpValidation() {
    var form = document.querySelector(".signup-wrapper .form-card");
    if (!form) return;

    var emailInput = document.getElementById("email");
    var nicknameInput = document.getElementById("nname");
    var passwordInput = document.getElementById("pwd");
    var confirmInput = document.getElementById("pwd1");

    // Real-time validation on blur for each field
    emailInput.addEventListener("blur", function () {
        var result = validateEmail(emailInput.value);
        if (!result.valid) {
            showError(emailInput, result.message);
        } else {
            clearError(emailInput);
        }
    });

    nicknameInput.addEventListener("blur", function () {
        var result = validateNickname(nicknameInput.value);
        if (!result.valid) {
            showError(nicknameInput, result.message);
        } else {
            clearError(nicknameInput);
        }
    });

    passwordInput.addEventListener("blur", function () {
        var result = validatePassword(passwordInput.value);
        if (!result.valid) {
            showError(passwordInput, result.message);
        } else {
            clearError(passwordInput);
        }

        // Re-validate confirm if it has a value
        if (confirmInput.value.length > 0) {
            var confirmResult = validateConfirmPassword(confirmInput.value, passwordInput.value);
            if (!confirmResult.valid) {
                showError(confirmInput, confirmResult.message);
            } else {
                clearError(confirmInput);
            }
        }
    });

    confirmInput.addEventListener("blur", function () {
        var result = validateConfirmPassword(confirmInput.value, passwordInput.value);
        if (!result.valid) {
            showError(confirmInput, result.message);
        } else {
            clearError(confirmInput);
        }
    });

    // Clear error styling on input (as user types)
    emailInput.addEventListener("input", function () {
        if (emailInput.classList.contains("invalid")) {
            var result = validateEmail(emailInput.value);
            if (result.valid) clearError(emailInput);
        }
    });

    nicknameInput.addEventListener("input", function () {
        if (nicknameInput.classList.contains("invalid")) {
            var result = validateNickname(nicknameInput.value);
            if (result.valid) clearError(nicknameInput);
        }
    });

    passwordInput.addEventListener("input", function () {
        if (passwordInput.classList.contains("invalid")) {
            var result = validatePassword(passwordInput.value);
            if (result.valid) clearError(passwordInput);
        }
    });

    confirmInput.addEventListener("input", function () {
        if (confirmInput.classList.contains("invalid")) {
            var result = validateConfirmPassword(confirmInput.value, passwordInput.value);
            if (result.valid) clearError(confirmInput);
        }
    });

    // Validate all on submit
    form.addEventListener("submit", function (event) {
        var isValid = true;

        var emailResult = validateEmail(emailInput.value);
        if (!emailResult.valid) {
            showError(emailInput, emailResult.message);
            isValid = false;
        } else {
            clearError(emailInput);
        }

        var nicknameResult = validateNickname(nicknameInput.value);
        if (!nicknameResult.valid) {
            showError(nicknameInput, nicknameResult.message);
            isValid = false;
        } else {
            clearError(nicknameInput);
        }

        var passwordResult = validatePassword(passwordInput.value);
        if (!passwordResult.valid) {
            showError(passwordInput, passwordResult.message);
            isValid = false;
        } else {
            clearError(passwordInput);
        }

        var confirmResult = validateConfirmPassword(confirmInput.value, passwordInput.value);
        if (!confirmResult.valid) {
            showError(confirmInput, confirmResult.message);
            isValid = false;
        } else {
            clearError(confirmInput);
        }

        if (!isValid) {
            event.preventDefault();
            var firstError = form.querySelector(".invalid");
            if (firstError) {
                firstError.focus();
            }
        }
    });
}

// -- User-Info page Validation
function initUserInfoValidation() {
    var form = document.querySelector(".profile-card");
    if (!form || !document.querySelector(".avatar-section")) return;

    var nicknameInput = form.querySelector(".form-group .form-input[type='text']");
    var dobInput = form.querySelector(".form-group .form-input[type='date']");
    var avatarInput = document.getElementById("avatar-upload");
    var saveBtn = form.querySelector(".btn-primary");

    var avatarSection = document.querySelector(".avatar-section");
    if (nicknameInput) {
        nicknameInput.addEventListener("blur", function () {
            var result = validateNickname(nicknameInput.value);
            if (!result.valid) {
                showError(nicknameInput, result.message);
            } else {
                clearError(nicknameInput);
            }
        });

        nicknameInput.addEventListener("input", function () {
            if (nicknameInput.classList.contains("invalid")) {
                var result = validateNickname(nicknameInput.value);
                if (result.valid) clearError(nicknameInput);
            }
        });
    }

    if (dobInput) {
        dobInput.addEventListener("blur", function () {
            var result = validateDateOfBirth(dobInput.value);
            if (!result.valid) {
                showError(dobInput, result.message);
            } else {
                clearError(dobInput);
            }
        });

        dobInput.addEventListener("change", function () {
            var result = validateDateOfBirth(dobInput.value);
            if (!result.valid) {
                showError(dobInput, result.message);
            } else {
                clearError(dobInput);
            }
        });
    }

    if (avatarInput) {
        avatarInput.addEventListener("change", function () {
            var filePath = avatarInput.value;
            var fileName = filePath.split("\\").pop().split("/").pop();
            var result = validateAvatarPath(fileName);
            var errorSpan = avatarSection.querySelector(".error-message");

            if (!errorSpan) {
                errorSpan = document.createElement("span");
                errorSpan.className = "error-message";
                avatarSection.appendChild(errorSpan);
            }

            if (!result.valid) {
                errorSpan.textContent = result.message;
                avatarSection.classList.add("avatar-invalid");
                avatarSection.classList.remove("avatar-valid");
            } else {
                errorSpan.textContent = "";
                avatarSection.classList.remove("avatar-invalid");
                avatarSection.classList.add("avatar-valid");

                var uploadLink = avatarSection.querySelector(".upload-link");
                if (uploadLink) {
                    uploadLink.textContent = fileName;
                }
            }
        });
    }

    if (saveBtn) {
        saveBtn.addEventListener("click", function (event) {
            event.preventDefault();
            var isValid = true;

            if (nicknameInput) {
                var nicknameResult = validateNickname(nicknameInput.value);
                if (!nicknameResult.valid) {
                    showError(nicknameInput, nicknameResult.message);
                    isValid = false;
                } else {
                    clearError(nicknameInput);
                }
            }

            if (avatarInput) {
                var filePath = avatarInput.value;
                var fileName = filePath.split("\\").pop().split("/").pop();
                var avatarResult = validateAvatarPath(fileName);

                var errorSpan = avatarSection.querySelector(".error-message");
                if (!errorSpan) {
                    errorSpan = document.createElement("span");
                    errorSpan.className = "error-message";
                    avatarSection.appendChild(errorSpan);
                }

                if (!avatarResult.valid) {
                    errorSpan.textContent = avatarResult.message;
                    avatarSection.classList.add("avatar-invalid");
                    avatarSection.classList.remove("avatar-valid");
                    isValid = false;
                } else {
                    errorSpan.textContent = "";
                    avatarSection.classList.remove("avatar-invalid");
                    avatarSection.classList.add("avatar-valid");
                }
            }

            if (dobInput) {
                var dobResult = validateDateOfBirth(dobInput.value);
                if (!dobResult.valid) {
                    showError(dobInput, dobResult.message);
                    isValid = false;
                } else {
                    clearError(dobInput);
                }
            }

            if (isValid) {
                var successMsg = form.querySelector(".success-message");
                if (!successMsg) {
                    successMsg = document.createElement("div");
                    successMsg.className = "success-message";
                    form.appendChild(successMsg);
                }
                successMsg.textContent = "Changes saved successfully!";
                setTimeout(function () {
                    successMsg.textContent = "";
                }, 3000);
            } else {
                var firstInvalid = form.querySelector(".invalid");
                if (firstInvalid) {
                    firstInvalid.focus();
                } else if (avatarSection.classList.contains("avatar-invalid")) {
                    avatarInput.focus();
                }
            }
        });
    }
}

// create func here to init login page

// add ur function here to initialize login page :)
document.addEventListener("DOMContentLoaded", function () {
    initSignUpValidation();
    initUserInfoValidation();
});
