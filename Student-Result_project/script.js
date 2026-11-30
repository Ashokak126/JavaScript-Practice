
alert("Welcome to Student Result Portal!");


// Function to announce result
function showResult() {

    // Ask user for confirmation
    let choice = confirm("Do you want to view your examination result?");

    if (choice == true) {

        // Display success message
        alert("Your result is ready!");

        // Display message in console
        console.info("Student result requested successfully.");

        // Display result report
        document.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Student Result Report</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background-color: #f3f6fb;
                        text-align: center;
                        padding: 50px;
                    }

                    .result-card {
                        background-color: white;
                        max-width: 500px;
                        margin: auto;
                        padding: 30px;
                        border-radius: 12px;
                        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                    }

                    h1 {
                        color: #142b50;
                    }

                    .pass {
                        color: green;
                        font-size: 30px;
                        font-weight: bold;
                    }

                    p {
                        font-size: 16px;
                        margin: 15px;
                    }
                </style>
            </head>

            <body>

                <div class="result-card">
                <h1>STUDENT RESULT REPORT</h1>     <hr>

                    <p>Student Name: Bharath kumar Talluri</p>
                    <p>Course: Java Full Stack</p>
                    <p>Examination: Final Assessment</p>
                    <p>Institute: Naresh IT</p>

                    <hr>
                    <p>RESULT STATUS</p>

                 <div class="pass">PASS</div>

                </div>

            </body>
            </html>
        `);

    }
    else {

        // Display cancellation message
        alert("Result viewing cancelled!");

        // Display warning in console
        console.warn("Student cancelled the result request.");

        // Display cancellation page
        document.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Result Cancelled</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        background-color: #f3f6fb;
                        text-align: center;
                        padding: 100px 20px;
                    }
                     h1 {
                        color: #dc2626;
                    }

                    p {
                        font-size: 18px;
                        color: #475569;
                    }
                </style>
            </head>

            <body>

                <h1>RESULT VIEWING CANCELLED</h1>
                <p>You have cancelled your result request.</p>

            </body>
            </html>
        `);

    }

}
