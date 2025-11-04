// Cookie Banner
document.addEventListener('DOMContentLoaded', function() {
  const cookieBanner = document.getElementById('cookieBanner');
  const acceptCookies = document.getElementById('acceptCookies');
  const rejectCookies = document.getElementById('rejectCookies');

  // Check if user has already made a choice
  if (!localStorage.getItem('cookiesAccepted')) {
    setTimeout(() => {
      cookieBanner.classList.add('show');
    }, 1000);
  }

  acceptCookies.addEventListener('click', function() {
    localStorage.setItem('cookiesAccepted', 'true');
    cookieBanner.classList.remove('show');
  });

  rejectCookies.addEventListener('click', function() {
    localStorage.setItem('cookiesAccepted', 'false');
    cookieBanner.classList.remove('show');
  });
});
