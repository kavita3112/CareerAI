import * as pdfjsLib from "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.min.mjs";
pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/pdf.worker.min.mjs";
console.log("CareerAI started!");

const resumeInput = document.getElementById("resume");
const fileName = document.getElementById("file-name");

resumeInput.addEventListener("change", function () {
    const file = resumeInput.files[0];

    if (file) {
        console.log("Selected file:", file.name);
        fileName.textContent = file.name;
    }
});

const analyzeButton = document.getElementById("analyze-btn");

analyzeButton.addEventListener("click", function () {
    const file = resumeInput.files[0];

    if (!file) {
        alert("Please select a resume first.");
        return;
    }

    if (file.type !== "application/pdf") {
        alert("Please select a PDF file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = async function () {
        const typedArray = new Uint8Array(reader.result);


        const pdf = await pdfjsLib.getDocument(typedArray).promise;

        console.log("Total pages:", pdf.numPages);

        let resumeText = "";

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const textContent = await page.getTextContent();

            const pageText = textContent.items
                .map(item => item.str)
                .join(" ");

            resumeText += pageText + "\n";
        }


        console.log("Extracted Resume Text:");
        console.log(resumeText);

        const resumeTextElement = document.getElementById("resume-text");
        resumeTextElement.textContent = resumeText;

        const response = await fetch("http://localhost:8080/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "text/plain"
            },
            body: resumeText
        });

        const result = await response.text();

        console.log("Backend response:", result);


        const skills = [
            "Java",
            "Python",
            "SQL",
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Node.js",
            "DBMS",
            "Data Structures",
            "OOP"
        ];

        const foundSkills = [];
        const missingSkills = [];

        const resumeLowerCase = resumeText.toLowerCase();

        for (const skill of skills) {
            if (resumeLowerCase.includes(skill.toLowerCase())) {
                foundSkills.push(skill);
            } else {
                missingSkills.push(skill);
            }
        }

        const foundSkillsList = document.getElementById("found-skills");
        const missingSkillsList = document.getElementById("missing-skills");

        foundSkillsList.innerHTML = "";
        missingSkillsList.innerHTML = "";

        for (const skill of foundSkills) {
            const listItem = document.createElement("li");
            listItem.textContent = skill;
            foundSkillsList.appendChild(listItem);
        }

        for (const skill of missingSkills) {
            const listItem = document.createElement("li");
            listItem.textContent = skill;
            missingSkillsList.appendChild(listItem);
        }


        const careerRecommendation = document.getElementById("career-recommendation");
        const recommendedSteps = document.getElementById("recommended-steps");

        recommendedSteps.innerHTML = "";

        const recommendations = [];

        if (missingSkills.some(skill =>
            ["Java", "Python", "JavaScript"].includes(skill)
        )) {
            recommendations.push(
                "Practice programming basics and solve beginner coding problems."
            );
        }

        if (missingSkills.some(skill =>
            ["SQL", "DBMS"].includes(skill)
        )) {
            recommendations.push(
                "Learn database concepts and practise SQL queries."
            );
        }

        if (missingSkills.some(skill =>
            ["HTML", "CSS", "React", "Node.js"].includes(skill)
        )) {
            recommendations.push(
                "Explore web development by building a small website or web application."
            );
        }

        if (missingSkills.some(skill =>
            ["OOP", "Data Structures"].includes(skill)
        )) {
            recommendations.push(
                "Strengthen OOP concepts and practise basic data structures."
            );
        }

        if (recommendations.length === 0) {
            recommendations.push(
                "Build a project using your listed skills and practise interview questions."
            );
            careerRecommendation.textContent =
                "Your resume contains all the skills checked by CareerAI. Keep building projects and preparing for interviews!";
        } else {
            careerRecommendation.textContent =
                "Based on the skills not detected in your resume, consider these learning areas.";
        }

        recommendations.forEach(step => {
            const listItem = document.createElement("li");
            listItem.textContent = step;
            recommendedSteps.appendChild(listItem);
        });


        const totalSkills = skills.length;
        const matchedSkills = foundSkills.length;

        const score = Math.round(
            (matchedSkills / totalSkills) * 100
        );

        document.getElementById("score-value").textContent = score;

        const feedback = document.getElementById("score-feedback");

        if (score >= 80) {
            feedback.textContent =
                "Great! Your resume matches many of the listed skills.";
        } else if (score >= 50) {
            feedback.textContent =
                "Good start! Consider learning the missing skills.";
        } else {
            feedback.textContent =
                "Keep improving your skills and updating your resume.";
        }


        document.getElementById("upload-screen").style.display = "none";
        document.getElementById("analysis-screen").style.display = "block";


    };

    reader.readAsArrayBuffer(file);
});


const backButton = document.getElementById("back-btn");

backButton.addEventListener("click", function () {
    document.getElementById("analysis-screen").style.display = "none";
    document.getElementById("upload-screen").style.display = "block";
});
