let rowCount = 1;

document.getElementById('add-course').addEventListener('click', () => {
    rowCount++;
    const courseList = document.getElementById('course-list');
    const newRow = document.createElement('div');
    newRow.className = 'course-row';
    newRow.id = `row-${rowCount}`;

    newRow.innerHTML = `
        <div class="input-group">
            <label>Course Name</label>
            <input type="text" placeholder="e.g. Science" class="course-name">
        </div>
        <div class="input-group">
            <label>Grade</label>
            <select class="course-grade">
                <option value="4.0">A (4.0)</option>
                <option value="3.7">A- (3.7)</option>
                <option value="3.3">B+ (3.3)</option>
                <option value="3.0">B (3.0)</option>
                <option value="2.7">B- (2.7)</option>
                <option value="2.3">C+ (2.3)</option>
                <option value="2.0">C (2.0)</option>
                <option value="1.7">C- (1.7)</option>
                <option value="1.3">D+ (1.3)</option>
                <option value="1.0">D (1.0)</option>
                <option value="0.0">F (0.0)</option>
            </select>
        </div>
        <div class="input-group">
            <label>Credit Hours</label>
            <input type="number" step="0.5" min="0" placeholder="3.0" class="course-credits">
        </div>
        <button class="remove-btn" onclick="removeRow('row-${rowCount}')">&times;</button>
    `;

    courseList.appendChild(newRow);
});

function removeRow(rowId) {
    const row = document.getElementById(rowId);
    if (document.querySelectorAll('.course-row').length > 1) {
        row.style.opacity = '0';
        row.style.transform = 'translateY(10px)';
        setTimeout(() => {
            row.remove();
        }, 300);
    } else {
        alert("You need at least one course!");
    }
}

document.getElementById('calculate-btn').addEventListener('click', async () => {
    const rows = document.querySelectorAll('.course-row');
    const courses = [];

    rows.forEach(row => {
        const gp = row.querySelector('.course-grade').value;
        const credits = row.querySelector('.course-credits').value;

        if (gp && credits) {
            courses.push({
                gp: parseFloat(gp),
                credits: parseFloat(credits)
            });
        }
    });

    if (courses.length === 0) {
        alert("Please enter details for at least one course.");
        return;
    }

    try {
        const response = await fetch('/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ courses })
        });

        const data = await response.json();

        if (data.error) {
            alert(data.error);
        } else {
            // Display results
            document.getElementById('cgpa-value').textContent = data.cgpa.toFixed(2);
            document.getElementById('total-credits').textContent = data.total_credits;
            document.getElementById('total-points').textContent = data.total_points.toFixed(2);

            const resultCard = document.getElementById('result-card');
            resultCard.classList.remove('hidden');
            resultCard.scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Error:', error);
        alert("Something went wrong with the calculation.");
    }
});

document.getElementById('reset-btn').addEventListener('click', () => {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => input.value = '');

    document.getElementById('result-card').classList.add('hidden');

    // Reset to one row
    const rows = document.querySelectorAll('.course-row');
    rows.forEach((row, index) => {
        if (index > 0) row.remove();
    });
    rowCount = 1;
});
