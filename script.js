// Get DOM elements
const resumeForm = document.getElementById('resumeForm');
const resumePreview = document.getElementById('resume-preview');
const downloadPdfBtn = document.getElementById('download-pdf');

// Dynamic input sections
const addLanguageBtn = document.getElementById('add-language');
const languagesContainer = document.getElementById('languages-container');

const addExperienceBtn = document.getElementById('add-experience');
const experienceContainer = document.getElementById('experience-container');

const addEducationBtn = document.getElementById('add-education');
const educationContainer = document.getElementById('education-container');

// Optional Info Toggle
const addPersonalInfoCheckbox = document.getElementById('add-personal-info');
const optionalInfoFields = document.getElementById('optional-info-fields');

addPersonalInfoCheckbox.addEventListener('change', () => {
    if (addPersonalInfoCheckbox.checked) {
        optionalInfoFields.style.display = 'block';
    } else {
        optionalInfoFields.style.display = 'none';
    }
});

// Event listener for adding languages
addLanguageBtn.addEventListener('click', () => {
    const newLanguageInput = document.createElement('input');
    newLanguageInput.type = 'text';
    newLanguageInput.className = 'language';
    newLanguageInput.placeholder = 'E.g., French (Basic)';
    languagesContainer.appendChild(newLanguageInput);
});

// Event listener for adding experience sections
addExperienceBtn.addEventListener('click', () => {
    const newExperienceGroup = document.createElement('div');
    newExperienceGroup.className = 'experience-group';
    newExperienceGroup.innerHTML = `
        <input type="text" class="exp-title" placeholder="Job Title">
        <input type="text" class="exp-company" placeholder="Company Name">
        <input type="text" class="exp-year" placeholder="Year Range (E.g., 2020-2023)">
        <textarea class="exp-description" placeholder="Responsibilities/Achievements (Use - for bullet points)" rows="3"></textarea>
    `;
    experienceContainer.appendChild(newExperienceGroup);
});

// Event listener for adding education sections
addEducationBtn.addEventListener('click', () => {
    const newEducationGroup = document.createElement('div');
    newEducationGroup.className = 'education-group';
    newEducationGroup.innerHTML = `
        <input type="text" class="edu-degree" placeholder="Degree (E.g., B.Sc. in CSE)">
        <input type="text" class="edu-university" placeholder="University Name">
        <input type="text" class="edu-year" placeholder="Year Range (E.g., 2018-2022)">
        <input type="text" class="edu-gpa" placeholder="GPA (E.g., 3.8/4.0)">
    `;
    educationContainer.appendChild(newEducationGroup);
});

// Event listener for form submission
resumeForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Check file size for image upload
    const photoFile = document.getElementById('profile-photo').files[0];
    if (photoFile && photoFile.size > 10 * 1024 * 1024) { // 10MB limit
        alert("File size exceeds 10MB. Please choose a smaller image.");
        return;
    }

    // Get all user inputs
    const name = document.getElementById('name').value;
    const jobTitle = document.getElementById('job-title').value;
    const profileSummary = document.getElementById('profile-summary').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const website = document.getElementById('website').value;
    const address = document.getElementById('address').value;
    const skills = document.getElementById('skills').value.split(',').map(s => s.trim()).filter(s => s !== '');
    const reference = document.getElementById('reference').value;

    // Get optional personal info
    const fatherName = document.getElementById('father-name').value;
    const motherName = document.getElementById('mother-name').value;
    const maritalStatus = document.getElementById('marital-status').value;
    const nationality = document.getElementById('nationality').value;
    const bloodGroup = document.getElementById('blood-group').value;

    // Get all dynamic inputs
    const languages = Array.from(document.querySelectorAll('.language')).map(input => input.value.trim()).filter(val => val !== '');
    const experiences = Array.from(document.querySelectorAll('.experience-group')).map(group => {
        return {
            title: group.querySelector('.exp-title').value.trim(),
            company: group.querySelector('.exp-company').value.trim(),
            year: group.querySelector('.exp-year').value.trim(),
            description: group.querySelector('.exp-description').value.trim().split('-').map(s => s.trim()).filter(s => s !== '')
        };
    }).filter(exp => exp.title !== '');

    const educations = Array.from(document.querySelectorAll('.education-group')).map(group => {
        return {
            degree: group.querySelector('.edu-degree').value.trim(),
            university: group.querySelector('.edu-university').value.trim(),
            year: group.querySelector('.edu-year').value.trim(),
            gpa: group.querySelector('.edu-gpa').value.trim()
        };
    }).filter(edu => edu.degree !== '');

    // Populate the CV template
    document.getElementById('cv-name').innerText = name;
    document.getElementById('cv-job-title').innerText = jobTitle;
    document.getElementById('cv-profile-summary').innerText = profileSummary;
    document.getElementById('cv-phone').innerText = phone;
    document.getElementById('cv-email').innerText = email;
    document.getElementById('cv-address').innerText = address;
    document.getElementById('cv-website').innerText = website;
    if (website.trim() !== '') {
        document.getElementById('cv-website').href = website.startsWith('http') ? website : `http://${website}`;
    } else {
        document.getElementById('cv-website').href = '#';
    }

    // Photo
    if (photoFile) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('cv-profile-photo').src = event.target.result;
        };
        reader.readAsDataURL(photoFile);
    }

    // Populate optional info in CV
    const optionalInfoSection = document.getElementById('cv-optional-info');
    if (addPersonalInfoCheckbox.checked) {
        optionalInfoSection.style.display = 'block';
        document.getElementById('cv-father-name').innerText = fatherName;
        document.getElementById('cv-mother-name').innerText = motherName;
        document.getElementById('cv-marital-status').innerText = maritalStatus;
        document.getElementById('cv-nationality').innerText = nationality;
        document.getElementById('cv-blood-group').innerText = bloodGroup;
    } else {
        optionalInfoSection.style.display = 'none';
    }

    // Skills
    const skillsList = document.getElementById('cv-skills');
    skillsList.innerHTML = '';
    skills.forEach(skill => {
        const li = document.createElement('li');
        li.innerText = skill;
        skillsList.appendChild(li);
    });

    // Languages
    const languagesList = document.getElementById('cv-languages');
    languagesList.innerHTML = '';
    languages.forEach(lang => {
        const li = document.createElement('li');
        li.innerText = lang;
        languagesList.appendChild(li);
    });
    
    // Reference
    document.getElementById('cv-reference').innerText = reference;

    // Work Experience
    const experienceDiv = document.getElementById('cv-experience');
    experienceDiv.innerHTML = '';
    experiences.forEach(exp => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'work-item';
        itemDiv.innerHTML = `
            <h3><span>${exp.title}</span> <span>${exp.year}</span></h3>
            <p>${exp.company}</p>
            <ul>${exp.description.map(desc => `<li>${desc}</li>`).join('')}</ul>
        `;
        experienceDiv.appendChild(itemDiv);
    });
    
    // Education
    const educationDiv = document.getElementById('cv-education');
    educationDiv.innerHTML = '';
    educations.forEach(edu => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'education-item';
        itemDiv.innerHTML = `
            <h3><span>${edu.degree}</span> <span>${edu.year}</span></h3>
            <p>${edu.university}</p>
            <p>GPA: ${edu.gpa}</p>
        `;
        educationDiv.appendChild(itemDiv);
    });

    resumePreview.style.display = 'block';
});

// PDF download logic
downloadPdfBtn.addEventListener('click', () => {
    const resumeTemplate = document.querySelector('.resume-template');
    
    // Hide download button before generating PDF
    downloadPdfBtn.style.display = 'none';

    html2canvas(resumeTemplate, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 210; 
        const pageHeight = 297; 
        const imgHeight = canvas.height * imgWidth / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save('resume.pdf');
    }).finally(() => {
        // Show download button again
        downloadPdfBtn.style.display = 'block';
    });
});