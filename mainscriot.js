//testing
console.log(localStorage.getItem("reports"));
console.log(sessionStorage.getItem("lastReport"));

console.log(localStorage.getItem("contacts"));
console.log(sessionStorage.getItem("lastContact"));

const reportForm = document.querySelector("form");

if (document.title === "Report" && reportForm) {
    reportForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const foundRadio = reportForm.querySelector('input[name="found"]');

        if (!foundRadio.checked) {
            alert("This report is not marked as found.");
            return;
        }

        const inputs = reportForm.querySelectorAll("input");
        const selects = reportForm.querySelectorAll("select");

        const report = {
            name: inputs[2].value,
            category: selects[0].value,
            location: selects[1].value,
            date: inputs[3].value,
            description: inputs[4].value,
            status: "found"
        };

        let reports = JSON.parse(localStorage.getItem("reports")) || [];

        reports.push(report);

        localStorage.setItem("reports", JSON.stringify(reports));

        alert("Found item reported successfully!");
        reportForm.reset();
    });
}

// REPORT PAGE

let forms = document.forms;

// The report form
let reportform = forms[0];

if (reportForm && document.title === "Report") {

    reportForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let status = "";

        if (reportForm.elements[0].checked) {
            status = "Lost";
        }
        else if (reportForm.elements[1].checked) {
            status = "Found";
        }

        let itemName = reportForm.elements[2].value;
        let category = reportForm.elements[3].value;
        let location = reportForm.elements[4].value;
        let date = reportForm.elements[5].value;
        let description = reportForm.elements[6].value;
        let phone = reportForm.elements[7].value;

        let report = {
            status: status,
            itemName: itemName,
            category: category,
            location: location,
            date: date,
            description: description,
            phone: phone
        };

        let reports = JSON.parse(localStorage.getItem("reports")) || [];

        reports.push(report);

        localStorage.setItem("reports", JSON.stringify(reports));

        sessionStorage.setItem("lastReport", JSON.stringify(report));

        alert("Your report has been submitted!");

        reportForm.reset();

    });

}


// FAQ / CONTACT PAGE

if (document.title === "FAQ//Contact Page") {

    let contactForm = document.forms[0];

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let userName = contactForm.elements[0].value;
        let email = contactForm.elements[1].value;
        let message = contactForm.elements[2].value;

        let contact = {
            name: userName,
            email: email,
            message: message
        };

        let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

        contacts.push(contact);

        localStorage.setItem("contacts", JSON.stringify(contacts));

        sessionStorage.setItem("lastContact", JSON.stringify(contact));

        alert("Your message has been sent!");

        contactForm.reset();

    });

}







// HOME PAGE - SEARCH


if (document.title === "Campus Find") {

    let searchForm = document.querySelector('input[type="search"]');

    if (searchForm) {

        searchForm.addEventListener("change", function() {

            let search = searchForm.value.toLowerCase();

            if (search !== "") {
                alert("You searched for: " + search);
            }

        });

    }

}



// LOST ITEMS PAGE - SEARCH AND FILTER


if (document.title === "Lost Items!") {

    let searchBox = document.querySelector('input[placeholder="searched.."]');
    let category = document.getElementById("categoryfilter");
    let location = document.getElementById("locationFilter");
    let apply = document.getElementById("apply");

    if (apply) {

        apply.addEventListener("click", function() {

            let reports = JSON.parse(localStorage.getItem("reports")) || [];

            let results = reports.filter(function(report) {

                return report.status === "Lost" &&
                    report.category === category.value &&
                    report.location === location.value;

            });

            if (searchBox && searchBox.value !== "") {

                results = results.filter(function(report) {
                    return report.itemName.toLowerCase().includes(
                        searchBox.value.toLowerCase()
                    );
                });

            }

            alert("Matching lost items: " + results.length);

            sessionStorage.setItem("searchResults", JSON.stringify(results));

        });

    }

}



// LOST ITEMS PAGE - SEARCH AND FILTER

if (document.title === "Lost Items!") {

    let searchBox = document.querySelector('input[placeholder="searched.."]');
    let category = document.getElementById("categoryfilter");
    let location = document.getElementById("locationFilter");
    let apply = document.getElementById("apply");

    if (apply) {

        apply.addEventListener("click", function() {

            let reports = JSON.parse(localStorage.getItem("reports")) || [];

            let results = reports.filter(function(report) {

                return report.status.toLowerCase() === "lost" &&
                    report.category === category.value &&
                    report.location === location.value;

            });

            if (searchBox && searchBox.value !== "") {

                results = results.filter(function(report) {
                    return report.itemName.toLowerCase().includes(
                        searchBox.value.toLowerCase()
                    );
                });

            }

            let itemFieldsets = document.querySelectorAll("form fieldset");

            itemFieldsets.forEach(function(fieldset, index) {

                let inputs = fieldset.querySelectorAll("input");
                let report = results[index];

                if (report) {
                    inputs[1].value = report.date || "";
                    inputs[2].value = report.itemName || "";
                    inputs[3].value = report.location || "";
                    inputs[4].value = report.description || "";
                } else {
                    inputs[1].value = "";
                    inputs[2].value = "";
                    inputs[3].value = "";
                    inputs[4].value = "";
                }

            });

            console.log("Matching lost items:", results);

        });

    }

}



//  ITEM DETAILS PAGE - CLAIM ITEM


if (document.title === "Details") {

    let claimButton = document.querySelector("button");

    if (claimButton) {

        claimButton.addEventListener("click", function(event) {

            event.preventDefault();

            alert("Your claim has been submitted!");

            sessionStorage.setItem("itemClaimed", "true");

        });

    }

}


// ITEM DETAILS PAGE - DISPLAY REPORT

if (document.title === "Details") {

    const selectedReport = JSON.parse(
        sessionStorage.getItem("selectedReport")
    );

    if (selectedReport) {

        document.getElementById("detailName").textContent =
            selectedReport.itemName || "";

        document.getElementById("detailStatus").textContent =
            selectedReport.status || "";

        document.getElementById("detailCategory").textContent =
            selectedReport.category || "";

        document.getElementById("detailLocation").textContent =
            selectedReport.location || "";

        document.getElementById("detailDate").textContent =
            selectedReport.date || "";

        document.getElementById("detailDescription").textContent =
            selectedReport.description || "";

    } else {
        console.log("No selected report found.");
    }
}
// found page
if (document.title === "Found Items!") {
    let searchBox = document.querySelector('input[placeholder="searched.."]');
    let category = document.getElementById("categoryfilter");
    let location = document.getElementById("Locationfilter");
    let apply = document.querySelector('input[value="Apply"]');

    let itemFieldset = document.querySelector("body > fieldset:last-of-type");
    let detailsLink = document.querySelector('a[href*="Item Details.html"]');

    let selectedReport = null;

    if (apply) {
        apply.addEventListener("click", function() {
            let reports = JSON.parse(localStorage.getItem("reports")) || [];

            let results = reports.filter(function(report) {
                return report.status &&
                    report.status.toLowerCase() === "found" &&
                    report.category === category.value &&
                    report.location === location.value;
            });

            if (searchBox && searchBox.value.trim() !== "") {
                results = results.filter(function(report) {
                    return (report.itemName || report.name || "")
                        .toLowerCase()
                        .includes(searchBox.value.trim().toLowerCase());
                });
            }

            selectedReport = results.length > 0 ? results[0] : null;

            if (!itemFieldset) return;

            let inputs = itemFieldset.querySelectorAll("input");
            let labels = itemFieldset.querySelectorAll("label");

            if (selectedReport) {
                if (inputs[1]) {
                    inputs[1].value = selectedReport.date
                        ? selectedReport.date.substring(0, 10)
                        : "";
                }

                if (inputs[2]) {
                    inputs[2].value =
                        selectedReport.itemName || selectedReport.name || "";
                }

                if (inputs[3]) {
                    inputs[3].value = selectedReport.location || "";
                }

                if (labels[0]) labels[0].textContent = "Found item";
                if (labels[1]) labels[1].textContent = "Date";
                if (labels[2]) labels[2].textContent = "Item name";
                if (labels[3]) labels[3].textContent = "Location";

                sessionStorage.setItem(
                    "selectedReport",
                    JSON.stringify(selectedReport)
                );

                console.log("Matching found item:", selectedReport);
            } else {
                if (inputs[1]) inputs[1].value = "";
                if (inputs[2]) inputs[2].value = "";
                if (inputs[3]) inputs[3].value = "";

                if (labels[0]) labels[0].textContent = "";
                if (labels[1]) labels[1].textContent = "";
                if (labels[2]) labels[2].textContent = "";
                if (labels[3]) labels[3].textContent = "";

                sessionStorage.removeItem("selectedReport");
                alert("No matching found items.");
            }
        });
    }

    if (detailsLink) {
        detailsLink.addEventListener("click", function(event) {
            if (!selectedReport) {
                event.preventDefault();
                alert("Please apply the filters and select a found item first.");
                return;
            }

            sessionStorage.setItem(
                "selectedReport",
                JSON.stringify(selectedReport)
            );
        });
    }
}
if (document.title === "Details") {
    let mineButton = document.getElementById("thisIsMine");

    if (mineButton) {
        mineButton.addEventListener("click", function() {
            document.getElementById("detailName").textContent = "";
            document.getElementById("detailStatus").textContent = "";
            document.getElementById("detailCategory").textContent = "";
            document.getElementById("detailLocation").textContent = "";
            document.getElementById("detailDate").textContent = "";
            document.getElementById("detailDescription").textContent = "";

            sessionStorage.removeItem("selectedReport");

            alert("Item claimed successfully!");
        });
    }
}
if (document.title === "FAQ//Contact Page") {
    let contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            alert("Your message has been sent successfully!");

            contactForm.reset();
        });
    }
}
//login and sign up
function validateForm(event) {

    const form = event.currentTarget;

    if (!form.checkValidity()) {

        event.preventDefault();
        form.reportValidity();

        return;
    }

    // This validates the fields only.
    // Actual account authentication requires a backend.
}
function handleLogin(event){
    event.preventDefault();
    const email=document.getElementById("Email").value.trim();
    const password=document.getElementById("Password").value;
    const savedEmail=localStorage.getItem("userEmail");
    const savedPassword=localStorage.getItem("userPassword");
    if (email ===""||password===""){
        alert("Please Fill in All Fields.");
        return;
    }
    if(email===savedEmail&&password===savedPassword){
        sessionStorage.setItem("loggedIn", "true");
        alert("Login Successful!");
        window.location.href="home page.html";
    }
    else{
        alert("Incorrect email or password.");
    }
}
function handleSignup(event) {

    event.preventDefault();

    const email=document.getElementById("emailSign").value.trim();
    const password=document.getElementById("passwordSign").value;
    if (email===""||password==="") {
        alert("please fill in all fields");
        return;
    }
    localStorage.setItem("userEmail",email);
    localStorage.setItem("userPassword",password);
    sessionStorage.setItem("loggedIn", "true");
    alert("Account Created Successfully");
    window.location.href="home page.html";
}
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
    
}

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", handleSignup);
}
if (document.title === "Campus Find") {
    let searchForm = document.getElementById("homeSearchForm");

    if (searchForm) {
        searchForm.addEventListener("submit", function(event) {
            event.preventDefault();
            event.stopPropagation();

            let searchValue = document.getElementById("search").value.trim().toLowerCase();

            if (searchValue === "") {
                alert("Please enter an item name.");
                return;
            }

            let reports = JSON.parse(localStorage.getItem("reports")) || [];

            let results = reports.filter(function(report) {
                let name = (report.itemName || report.name || "").toLowerCase();
                return name.includes(searchValue);
            });

            let lostResults = results.filter(function(report) {
                return (report.status || "").toLowerCase() === "lost";
            });

            let foundResults = results.filter(function(report) {
                return (report.status || "").toLowerCase() === "found";
            });

            if (results.length === 0) {
                alert("No matching items were found.");
                return;
            }

            let destination;

            if (lostResults.length > 0 && foundResults.length > 0) {
                let choice = prompt("Matches found in both lists. Type Lost or Found:");

                if (!choice || !["lost", "found"].includes(choice.toLowerCase())) {
                    return;
                }

                destination = choice.toLowerCase();
            } else {
                destination = lostResults.length > 0 ? "lost" : "found";
            }

            sessionStorage.setItem("homeSearchTerm", searchValue);

            window.location.href = destination === "lost"
                ? "/BIT 381/lost page.html"
                : "/BIT 381/found page.html";
        });
    }
}
if (document.title === "Account") {
    let email = localStorage.getItem("userEmail");

    document.getElementById("accountEmail").textContent =
        email || "No email found";

    let logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {
        logoutButton.addEventListener("click", function() {
            sessionStorage.removeItem("loggedIn");
            sessionStorage.removeItem("selectedReport");

            alert("You have logged out successfully!");

            window.location.href = "LoginPage.html";
        });
    }
}