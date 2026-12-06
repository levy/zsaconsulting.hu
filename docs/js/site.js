// Site behavior: the menu on narrow screens and the request form.
// Without JavaScript, the navigation stays open and the form uses its
// mailto: action.
(function () {
  // Menu on narrow screens. The CSS shows the button only when the
  // <html> element has the class "js" (set in the page head).
  var menuButton = document.querySelector(".menu-button");
  var nav = document.getElementById("site-nav");
  if (menuButton && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("open", open);
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    };
    menuButton.addEventListener("click", function () {
      setOpen(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        menuButton.focus();
      }
    });
  }

  // The request form has no server. On submit, the script writes the
  // filled-in fields into an e-mail to the address in data-to, and shows
  // the ways to send it: a new message in Gmail, Outlook.com or
  // Microsoft 365 (in a new tab), the e-mail program of the device
  // (mailto:), or a copy of the text. The visitor sends the e-mail.
  var form = document.getElementById("request-form");
  if (!form) return;
  var panel = document.getElementById("request-send");
  var options = document.getElementById("send-options");
  var appLink = document.getElementById("send-app");
  var text = document.getElementById("send-text");
  var copied = document.getElementById("send-copied");
  var to = form.dataset.to;
  var enc = encodeURIComponent;

  // On phones, the e-mail program of the device is the best choice.
  if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) {
    options.insertBefore(appLink, options.firstChild);
  }

  // The label text without the "*" mark, and with ":" unless the label
  // is a question.
  var labelText = function (field) {
    var span = field.closest("label").querySelector("span");
    var label = span.textContent.replace(/\s*\*\s*$/, "").trim();
    return /\?$/.test(label) ? label : label + ":";
  };

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var lines = [];
    var message = "";
    Array.prototype.forEach.call(form.querySelectorAll("input, select, textarea"), function (field) {
      var value = field.value.trim().replace(/\r?\n/g, "\r\n");
      if (field.type === "checkbox" || !value) return;
      if (field.tagName === "TEXTAREA") {
        message = labelText(field) + "\r\n" + value;
      } else {
        lines.push(labelText(field) + " " + value);
      }
    });
    if (message) lines.push("", message);
    var type = form.elements.type.value;
    var subject = form.dataset.subject + (type ? ": " + type : "");
    var body = lines.join("\r\n");

    document.getElementById("send-gmail").href = "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" + enc(to) + "&su=" + enc(subject) + "&body=" + enc(body);
    document.getElementById("send-outlook").href = "https://outlook.live.com/mail/0/deeplink/compose" +
      "?to=" + enc(to) + "&subject=" + enc(subject) + "&body=" + enc(body);
    document.getElementById("send-m365").href = "https://outlook.office.com/mail/deeplink/compose" +
      "?to=" + enc(to) + "&subject=" + enc(subject) + "&body=" + enc(body);
    appLink.href = "mailto:" + to + "?subject=" + enc(subject) + "&body=" + enc(body);
    text.value = text.dataset.labelTo + " " + to + "\n" +
      text.dataset.labelSubject + " " + subject + "\n\n" + body.replace(/\r\n/g, "\n");

    copied.hidden = true;
    form.hidden = true;
    panel.hidden = false;
    panel.focus();
  });

  document.getElementById("send-copy").addEventListener("click", function () {
    var done = function () { copied.hidden = false; };
    var fallback = function () {
      text.select();
      try { if (document.execCommand("copy")) done(); } catch (e) { /* the text stays selected */ }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text.value).then(done, fallback);
    } else {
      fallback();
    }
  });

  document.getElementById("request-again").addEventListener("click", function () {
    panel.hidden = true;
    form.hidden = false;
  });
})();
