document
  .getElementById("admissionForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let gender = document.getElementById("gender").value;
    let course = document.getElementById("course").value;
    let address = document.getElementById("address").value.trim();

    if (
      name === "" ||
      email === "" ||
      phone === "" ||
      gender === "" ||
      course === ""
    ) {
      alert("⚠️ Please fill all required fields!");
      return;
    }

    let output = document.getElementById("output");
    output.style.display = "block";
    output.innerHTML = `    <h3>✅ Admission Form Submitted!</h3>
    <p><b>Name:</b> ${name}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Phone:</b> ${phone}</p>
    <p><b>Gender:</b> ${gender}</p>
    <p><b>Course:</b> ${course}</p>
    <p><b>Address:</b> ${address}</p>
`;
  document.getElementById("admissionForm").reset();

  });
