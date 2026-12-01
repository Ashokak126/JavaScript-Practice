
      // Get input elements
let sname = document.getElementById("s-name");
let scourse = document.getElementById("s-course");
let iname = document.getElementById("i-name");
let cdate = document.getElementById("c-date");

      // Get certificate preview elements
let previewName = document.getElementById("preview-name");
let previewCourse = document.getElementById("preview-course");
let previewInstitute = document.getElementById("preview-institute");
let previewDate = document.getElementById("preview-date");


      // Student Name
sname.oninput = function () {
    if (sname.value == "") {
        previewName.innerHTML = "YOUR NAME";
    }
    else {
        previewName.innerHTML = sname.value.toUpperCase();
    }
};


      // Course Name
scourse.oninput = function () {
    if (scourse.value == "") {
        previewCourse.innerHTML = "Your Course Name";
    }
    else {
        previewCourse.innerHTML = scourse.value;
    }
};


    // Institute Name
iname.oninput = function () {
    if (iname.value == "") {
        previewInstitute.innerHTML = "Your Institute Name";
    }
    else {
        previewInstitute.innerHTML = iname.value;
    }
};


    // Completion Date
cdate.oninput = function () {
    if (cdate.value == "") {
        previewDate.innerHTML = "To be announced";
    }
    else {
        previewDate.innerHTML = cdate.value;
    }
};
