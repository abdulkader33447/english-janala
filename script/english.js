document.getElementById("navbar").style.display = "none";
document.getElementById("faq").style.display = "none";
document.getElementById("learn-vocab").style.display = "none";
// document.getElementById('p').style.display='none'

// --------login--------
document.getElementById("login-btn").addEventListener("click", () => {
  const accountName = document.getElementById("input-name").value;
  const pin = document.getElementById("pin").value.trim();
  const convertedPin = parseInt(pin);
  if (!accountName) {
    alert("enter your name");
    return;
    
  }
  if (convertedPin === 123456) {
    alert('login successful')
    document.getElementById('banner').style.display='none';
    document.getElementById("navbar").style.display = "block";
    document.getElementById("faq").style.display='block'
    document.getElementById("p").style.display='block'
    
    // console.log("hello");
  } else {
    alert("enter valid pin");
  }
  
 
});

// -------faq--------
document.getElementById('btn-faq').addEventListener('click',()=>{
document.getElementById("faq").scrollIntoView({behavior:"smooth"})
})
// ---------vocab------------
document.getElementById('btn-learn').addEventListener('click',()=>{
document.getElementById("learn-vocab").scrollIntoView({behavior:"smooth"})
})
