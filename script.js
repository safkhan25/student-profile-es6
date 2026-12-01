

const student = {
    name: "Mahek",
    course: "Web development",
    semester: 3
};



const { name, course, semester } = student;



const generateProfile = () => {
    return `
    Welcome!

    My name is ${name}. I am currently studying ${course}
    and pursuing Semester ${semester}.

    I am passionate about web development, problem solving,
    and continuously improving my technical skills.

    My goal is to become a professional software engineer
    and contribute to innovative technology solutions. 
    `;
};



document.getElementById("studentName").textContent = name;
document.getElementById("studentCourse").textContent = course;
document.getElementById("studentSemester").textContent = semester;



document.getElementById("profileMessage").textContent =
    generateProfile();
