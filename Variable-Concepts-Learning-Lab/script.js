function runVarLab()
{
    var studentName = document.getElementById("varName").value;
    var studentValue = document.getElementById("varValue").value;

    alert("Variable Name: " + studentName + "\nInitial Value: " + studentValue);

    studentValue = "Updated Value";

    document.write("After Reassignment: " + studentValue);
}

function runLetLab()
{
    let score = Number(document.getElementById("initialScore").value);
    let newScore = Number(document.getElementById("newScore").value);

    alert("Initial Score: " + score);

    score = newScore;

    alert("Updated Score: " + score);
}

function runConstLab()
{
    const courseName = document.getElementById("courseName").value;

    alert("Course Name: " + courseName + "\n\nConst variables cannot be reassigned.");
}

function runUndefinedLab()
{
    var studentAge;

    alert("Student Age: " + studentAge + "\nType: " + typeof studentAge);
}

function runScopeLab()
{
    var message = "Outside the if block";

    if (true)
    {
        var firstValue = "var is accessible outside the block";

        let secondValue = "let is accessible only inside the block";

        alert("Inside Block:\n" + firstValue + "\n" + secondValue);
    }

    alert("Outside Block:\n" + message + "\n" + firstValue);
}

function runHoistingLab()
{
    alert("Before initialization: " + studentAge);

    var studentAge = 25;

    alert("After initialization: " + studentAge);
}
