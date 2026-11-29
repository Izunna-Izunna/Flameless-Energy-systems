(function () {
  // Public Web3Forms access key (target email stays hidden on Web3Forms servers).
  var WEB3FORMS_ACCESS_KEY = '86ce2212-86dd-42a9-ad6d-01bd8c998ebc';

  function preselectEnquiryType() {
    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (e) {
      return;
    }
    var typeParam = (params.get('type') || '').toLowerCase();
    var selects = document.querySelectorAll('select[name="enquiry_type"]');
    if (!typeParam || !selects.length) return;

    var targetVal = '';
    if (typeParam === 'quote') targetVal = 'Request a Quote';
    else if (typeParam === 'demo') targetVal = 'Site Assessment / Demo';

    if (targetVal) {
      selects.forEach(function (sel) {
        sel.value = targetVal;
      });
    }

    var kick = document.getElementById('fl-contact-kick');
    var heading = document.getElementById('fl-contact-title');
    if (typeParam === 'quote' && kick && heading) {
      kick.textContent = 'Request a Quote';
      heading.textContent = 'Get a tailored system quote';
    } else if (typeParam === 'demo' && kick && heading) {
      kick.textContent = 'Request a Demo';
      heading.textContent = 'Schedule a field or lab demo';
    }
  }

  function showStatus(box, kind, msg) {
    if (!box) return;
    box.style.display = 'block';
    box.textContent = msg;
    if (kind === 'ok') {
      box.style.background = '#e7f7f2';
      box.style.border = '1px solid #13A983';
      box.style.color = '#144d3e';
    } else if (kind === 'warn') {
      box.style.background = '#fff8e6';
      box.style.border = '1px solid #e0a800';
      box.style.color = '#664d03';
    } else {
      box.style.background = '#fdecec';
      box.style.border = '1px solid #d9534f';
      box.style.color = '#721c24';
    }
  }

  function wireForm(form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var statusBox = form.querySelector('.fl-form-status');
      var btn = form.querySelector('button[type="submit"]');
      var btnSpan = btn ? (btn.querySelector('span') || btn) : null;
      var origText = btnSpan ? btnSpan.textContent : 'Send message';

      if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        showStatus(
          statusBox,
          'warn',
          'Form endpoint ready for Web3Forms: paste your access_key into fl/contact-form.js (generated at web3forms.com) to activate email delivery.'
        );
        return;
      }

      var fd = new FormData(form);
      if (fd.get('botcheck')) return;

      var first = (fd.get('first_name') || '').toString().trim();
      var last = (fd.get('last_name') || '').toString().trim();
      var fullName = (fd.get('name') || (first + ' ' + last)).toString().trim() || 'Website Visitor';
      var company = (fd.get('company') || '').toString().trim();
      var email = (fd.get('email') || '').toString().trim();
      var phone = (fd.get('phone') || '').toString().trim();
      var enquiryType = (fd.get('enquiry_type') || 'General Enquiry').toString().trim();
      var message = (fd.get('message') || '').toString().trim();

      var payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: '[Flameless Energy] ' + enquiryType + ' - ' + fullName + (company ? ' (' + company + ')' : ''),
        from_name: 'Flameless Energy Website',
        replyto: email,
        enquiry_type: enquiryType,
        name: fullName,
        company: company,
        email: email,
        phone: phone,
        message: message,
        botcheck: false
      };

      if (btn) btn.disabled = true;
      if (btnSpan) btnSpan.textContent = 'Sending...';

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok, data: data };
          });
        })
        .then(function (result) {
          if (result.ok && result.data && result.data.success) {
            showStatus(
              statusBox,
              'ok',
              'Thank you! Your ' + enquiryType.toLowerCase() + ' has been sent and our team will get back to you shortly.'
            );
            form.reset();
            preselectEnquiryType();
          } else {
            var errMsg = (result.data && result.data.message) ? result.data.message : 'Unable to send right now.';
            showStatus(statusBox, 'err', 'Submission failed: ' + errMsg);
          }
        })
        .catch(function () {
          showStatus(
            statusBox,
            'err',
            'Network error while sending. Please check your connection or email us directly.'
          );
        })
        .finally(function () {
          if (btn) btn.disabled = false;
          if (btnSpan) btnSpan.textContent = origText;
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    preselectEnquiryType();
    document.querySelectorAll('form[data-fl-web3forms]').forEach(wireForm);
  });
})();

