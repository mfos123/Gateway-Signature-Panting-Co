const form = document.querySelector('#estimate-form');
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

const EMAILJS_PUBLIC_KEY = '6YuVvjSINhp9rY-73';
const EMAILJS_SERVICE_ID = 'service_zv7pzf4';
const EMAILJS_TEMPLATE_ID = 'template_wint5ip';

if (window.emailjs) {
  window.emailjs.init(EMAILJS_PUBLIC_KEY);
}

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');

    if (!window.emailjs || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      if (status) {
        status.textContent = 'EmailJS is not fully configured yet. Please add your service ID and template ID.';
      }
      return;
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    data.message = [
      `Name: ${data.name || ''}`,
      `Phone: ${data.phone || ''}`,
      `Email: ${data.email || ''}`,
      `Project Type: ${data.projectType || ''}`,
      `City/Neighborhood: ${data.city || ''}`,
      `Timeline: ${data.timeline || ''}`,
      `Project Description: ${data.description || ''}`,
    ].join('\n');

    try {
      await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, data);
      if (status) {
        status.textContent = 'Thanks! Your request has been received and we will follow up shortly.';
      }
      form.reset();
    } catch (error) {
      console.error('EmailJS submission failed', error);
      if (status) {
        status.textContent = 'Sorry, your request could not be sent right now. Please try again later.';
      }
    }
  });
}

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    siteNav.classList.toggle('open');
  });
}
