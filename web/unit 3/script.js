// Apply Styling (Box Model, Flexbox, CSS Grid, Hover Effect, and Media Query) via JS
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    body {
        background-color: #eef2f7;
        color: #1e293b;
        min-height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 20px;
    }

    .page-wrapper {
        width: 100%;
        display: flex;
        justify-content: center;
    }

    /* CSS Box Model (margin, border, padding) + Flexbox */
    .student-card {
        background-color: #ffffff;
        width: 100%;
        max-width: 680px;
        margin: 16px;
        padding: 28px;
        border: 2px solid #cbd5e1;
        border-radius: 16px;
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 28px;
        transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    }

    /* Card Hover Effect */
    .student-card:hover {
        transform: translateY(-6px);
        box-shadow: 0 14px 28px rgba(37, 99, 235, 0.16);
        border-color: #3b82f6;
    }

    .photo-section {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        flex-shrink: 0;
    }

    .student-photo {
        width: 140px;
        height: 140px;
        border-radius: 50%;
        border: 4px solid #3b82f6;
        padding: 4px;
        background-color: #f8fafc;
        object-fit: cover;
    }

    .status-badge {
        background-color: #dcfce7;
        color: #166534;
        border: 1px solid #86efac;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
    }

    .info-section {
        flex: 1;
        width: 100%;
    }

    .card-header {
        border-bottom: 1px solid #e2e8f0;
        padding-bottom: 12px;
        margin-bottom: 16px;
    }

    .card-header h1 {
        font-size: 1.65rem;
        color: #0f172a;
        margin-bottom: 4px;
    }

    .university-name {
        font-size: 0.95rem;
        color: #475569;
        font-weight: 500;
    }

    /* CSS Grid for Course Details */
    .course-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
        margin-bottom: 18px;
    }

    .detail-item {
        background-color: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        padding: 10px 12px;
    }

    .detail-label {
        display: block;
        font-size: 0.78rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #64748b;
        margin-bottom: 4px;
    }

    .detail-value {
        font-size: 0.95rem;
        font-weight: 600;
        color: #1e293b;
    }

    .btn-primary {
        padding: 9px 16px;
        border-radius: 8px;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        border: none;
        background-color: #2563eb;
        color: #ffffff;
        transition: background-color 0.2s ease;
    }

    .btn-primary:hover {
        background-color: #1d4ed8;
    }

    /* Media Query for Mobile Responsiveness */
    @media (max-width: 600px) {
        .student-card {
            flex-direction: column;
            text-align: center;
            padding: 22px 18px;
            margin: 10px;
        }

        .course-grid {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(styleSheet);

// Student Records for Interactive Switching
const students = [
    {
        name: "Tanmay Mistry",
        university: "Rungta International Skills University",
        course: "B.Tech (CSE)",
        semester: "1st Semester",
        id: "RU2026-1042",
        batch: "2026 – 2030",
        photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tanmay&backgroundColor=b6e3f4"
    },
    {
        name: "Ananya Sharma",
        university: "Rungta International Skills University",
        course: "B.Tech (AI & ML)",
        semester: "3rd Semester",
        id: "RU2025-0819",
        batch: "2025 – 2029",
        photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya&backgroundColor=ffdfbf"
    },
    {
        name: "Rohan Verma",
        university: "Rungta International Skills University",
        course: "BCA (Data Science)",
        semester: "2nd Semester",
        id: "RU2026-0415",
        batch: "2026 – 2029",
        photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan&backgroundColor=c0aede"
    }
];

let currentIndex = 0;

document.getElementById("nextStudentBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % students.length;
    const student = students[currentIndex];

    document.getElementById("studentName").textContent = student.name;
    document.getElementById("universityName").textContent = student.university;
    document.getElementById("studentCourse").textContent = student.course;
    document.getElementById("studentSemester").textContent = student.semester;
    document.getElementById("studentId").textContent = student.id;
    document.getElementById("studentBatch").textContent = student.batch;
    document.getElementById("studentPhoto").src = student.photo;
});
