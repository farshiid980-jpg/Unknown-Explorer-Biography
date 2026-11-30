
    function changeWelcomeText() {
        // 1. HTML se 'welcome' ID wale element ko pakda
        let myHeading = document.getElementById("welcome");
        
        // 2. JavaScript ki madad se uska text/content badal diya
        myHeading.innerHTML = "<b>🚀 Awesome! You activated JavaScript!</b>";
        console.log(myHeading)
    }


// --- 1. Home Page ke Subscribe Form ke liye logic ---
const form = document.getElementById('myForm');
const homeSuccess = document.getElementById('homeSuccess');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        let name = document.getElementById("fullName").value;
        let submitBtn = form.querySelector('button[type="submit"]');
        let originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = "<b><h3>Sending...</h3></b>";
        
        console.log(name)
        console.log(submitBtn)
        console.log(originalText)

        let formData = new FormData(form);
        console.log(formData);

        fetch("https://formspree.io/f/mqpqople", {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        }).then(response => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;

            if (response.ok) {
                if (homeSuccess) {
                    homeSuccess.style.display = 'block';
                    homeSuccess.textContent = "Thanks 😍 " + name + " ! To Subscribeing Our Website.";
                }
                form.reset(); 
            } else {
                alert("Oops! Kuch galat ho gaya.");
            }
        }).catch(error => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            alert("Error: " + error);
        });
    });
}


// --- 2. Second Page ke Feedback Form ke liye logic ---
const feedbackForm = document.getElementById('feedbackForm');
const feedbackSuccess = document.getElementById('feedbackSuccess');

if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault(); 

        let submitBtn = feedbackForm.querySelector('button[type="submit"]');
        let originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = "<b>Sending...</b>";

        let formData = new FormData(feedbackForm);

        fetch("https://formspree.io/f/mqpqople", {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
            
        }).then(response => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;

            if (response.ok) {
                if (feedbackSuccess) {
                    feedbackSuccess.style.display = 'block';
                    feedbackSuccess.textContent = "Thanks For Feedback. Your message has been sent!";
                }
                feedbackForm.reset(); 
            } else {
                alert("Oops! Kuch galat ho gaya.");
            }
        }).catch(error => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            alert("Error: " + error);
        });
    });
}
  
  
  
  
