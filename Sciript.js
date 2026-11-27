
/* ============================== (Login) ===========================*/
function login() {
    let email = document.getElementById('reg-email').value;
    let password = document.getElementById('password').value;
    let remember=document.getElementById('remember').checked;
    if (email === "") {
        alert("Please enter your email address!");
        return false;
    } else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address!");
        return false;
    }
    else if (password == "") {
        alert("Plz Enter your Password!")
    }
     else if (!remember) {
        alert("Please Check the  Remember Me Box!");
        return false;
    }
    else {
        document.write("your email is: " + email);
    }


}



/* ============================== (Forgot Pasword) ===========================*/
function forgotPasword() {
    let email = document.getElementById('forgot-password-email-input').value;
    if (email === "") {
        alert("Please enter your email address!");
        return false;
    } else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address!");
        return false;
    }
}



/* ============================== (Sign Up) ===========================*/
function SignUp() {
    let name = document.getElementById('register-fullname').value;
    let email = document.getElementById('register-email').value;
    let phone = document.getElementById('register-phone').value;
    let role = document.getElementById('register-role').value;
    let password = document.getElementById('register-password').value;
    let confirmpassword = document.getElementById('register-confirm-password').value;
    let regconfirm=document.getElementById('register-agreement').checked;
    if (name == "") {
        alert("plzz Enter Your  Full Name!")
        return false;
    }
   if (email === "") {
        alert("Please enter your email address!");
        return false;
    } else if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address!");
        return false;
    }
    else if (phone.length !== 11) {
        alert("Please enter a valid 11-digit Contact Number!")
        return false;
    }
    else if (role == "") {
        alert("plzz Select Your Role!")
        return false;
    }
    else if (password != confirmpassword) {
        alert("Password Must Be Same!")
    }
    else if (!regconfirm) {
        alert("Please Check the Terms and Conditions!");
        return false;
    }
}










/*======================( Employee Application  form )======================*/
function employee_application_form() {
    // personal info
    let full_name = document.getElementById('employee-name-input').value.trim();
    let cnic = document.getElementById('employee-cnic-input').value.trim();
    let phone = document.getElementById('employee-phone-input').value.trim();
    let email = document.getElementById('employee-email-input').value.trim();

    // Job Information
    let masjid = document.getElementById('employee-masjid-select').value;
    let job_position = document.getElementById('employee-post-select').value;
    let qualification = document.getElementById('employee-qualification-input').value.trim();
    let experience = document.getElementById('employee-experience-select').value;
    let availability = document.getElementById('employee-availability-select').value;

    // Declaration Checkbox
    let declaration_checked = document.getElementById('employee-declaration-checkbox').checked;

    // Personal Information Checks
    if (full_name === "") {
        alert("Please enter your Full Name!");
        return false;
    } else if (cnic === "" || (cnic.length !== 13 && cnic.length !== 15)) {
        alert("Please enter a valid 13-digit CNIC (XXXXX-XXXXXXX-X or 13 digits)!");
        return false;
    } else if (phone.length !== 11 || isNaN(phone)) {
        alert("Please enter a valid 11-digit Phone Number (03XXXXXXXXX)!");
        return false;
    } else if (email !== "" && (!email.includes("@") || !email.includes("."))) {
        alert("Please enter a valid Email Address!");
        return false;
    }

    // job info checks
    else if (masjid === "") {
        alert("Please select a Masjid!");
        return false;
    } else if (job_position === "") {
        alert("Please select the Job Position you are applying for!");
        return false;
    } else if (qualification === "") {
        alert("Please enter your Qualification!");
        return false;
    } else if (experience === "") {
        alert("Please select your Experience!");
        return false;
    } else if (availability === "") {
        alert("Please select your Availability!");
        return false;
    }

    // declaration checked
    else if (!declaration_checked) {
        alert("Please check the box to confirm your information!");
        return false;
    }
    else {
        alert("Job Application submitted successfully!");
        return true;
    }
}








/*=====================================( Masjid Reg )==================*/
function masjidReg() {
    // 01. basic info
    let masjidName = document.getElementById('masjid-name-input').value;
    let registrationType = document.getElementById('masjid-registration-type-select').value;
    let masjidType = document.getElementById('masjid-type-select').value;

    // 02. location detail
    let country = document.getElementById('masjid-country-input').value;
    let province = document.getElementById('masjid-province-select').value;
    let city = document.getElementById('masjid-city-input').value;
    let district = document.getElementById('masjid-district-input').value;
    let area = document.getElementById('masjid-area-input').value;
    let completeAddress = document.getElementById('masjid-street-address-input').value;
    let location_type = document.getElementById('masjid-location-type-select').value;

    // 03. land capicaty
    let total_land_area = document.getElementById('masjid-total-land-input').value;
    let land_unit = document.getElementById('masjid-land-unit-select').value;
    let covered_area = document.getElementById('masjid-covered-area-input').value;
    let capacity = document.getElementById('masjid-capacity-input').value;

    // 04. constraction detail
    let construction_status = document.getElementById('masjid-construction-status-select').value;

    // 05. contact info
    let contact_person = document.getElementById('masjid-contact-person-input').value;
    let phone = document.getElementById('masjid-phone-input').value;
    let email = document.getElementById('masjid-email-input').value;

    // 06. imaam info
    let imam_name = document.getElementById('masjid-imam-name-input').value;
    let imam_phone = document.getElementById('masjid-imam-phone-input').value;

    // Declaration Checkbox
    let declaration_checked = document.getElementById('masjid-declaration-checkbox').checked;

    // ============ validation check===============

   // 01. basic info
    if (masjidName === "") {
        alert("Please enter the Masjid Name!");
        return false;
    } else if (registrationType === "") {
        alert("Please select a Registration Type!");
        return false;
    } else if (masjidType === "") {
        alert("Please select a Masjid Type!");
        return false;
    }

     // 02. location detail
    else if (country === "") {
        alert("Please enter the Country!");
        return false;
    } else if (province === "") {
        alert("Please select a Province!");
        return false;
    } else if (city === "") {
        alert("Please enter the City!");
        return false;
    } else if (district === "") {
        alert("Please enter the District!");
        return false;
    } else if (area === "") {
        alert("Please enter the Area / Town!");
        return false;
    } else if (completeAddress === "") {
        alert("Please enter the Complete Address!");
        return false;
    } else if (location_type === "") {
        alert("Please select a Location Type!");
        return false;
    }

      // 03. land capicaty
    else if (total_land_area === "") {
        alert("Please enter a valid Total Land Area!");
        return false;
    } else if (land_unit === "") {
        alert("Please select an Area Unit!");
        return false;
    } else if (covered_area == "") {
        alert(" Enter the Covered Area !");
        return false;
    } else if (capacity === "") {
        alert("Please enter a valid Maximum Capacity!");
        return false;
    }

     // 04. constraction detail
    else if (construction_status === "") {
        alert("Please select the Construction Status!");
        return false;
    }

      // 05. contact info
    else if (contact_person === "") {
        alert("Please enter the Contact Person's name!");
        return false;
    } else if (phone.length !== 11) {
        alert("Please enter a valid 11-digit Contact Number!");
        return false;
    } else if (email !== "" && (!email.includes("@") || !email.includes("."))) {
        alert("Please enter a valid Email Address!");
        return false;
    }

     // 06. imaam info
    else if (imam_name === "") {
        alert("Please enter the Imam's Full Name!");
        return false;
    } else if (imam_phone !== "" && (imam_phone.length !== 11 )) {
        alert("Please enter a valid 11-digit Imam Contact Number!");
        return false;
    }

    // Declaration Check
    else if (!declaration_checked) {
        alert("Please check  Box ofThe  Information Provided Above is Correct!");
        return false;
    }

    // Success
    else {
        alert("Masjid Registration submitted successfully!");
        return true;
    }
}
