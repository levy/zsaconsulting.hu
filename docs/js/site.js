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
  // filled-in fields into an e-mail to the address in data-to, and opens
  // that e-mail in the visitor's e-mail program. The visitor sends it.
  var form = document.getElementById("request-form");
  if (!form) return;
  var status = document.getElementById("request-status");
  var again = document.getElementById("request-again");

  // The label text without the "*" mark, and with ":" unless the label
  // is a question.
  var labelText = function (field) {
    var span = field.closest("label").querySelector("span");
    var text = span.textContent.replace(/\s*\*\s*$/, "").trim();
    return /\?$/.test(text) ? text : text + ":";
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
    window.location.href = "mailto:" + form.dataset.to +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\r\n"));
    form.hidden = true;
    status.hidden = false;
    status.focus();
  });

  again.addEventListener("click", function () {
    status.hidden = true;
    form.hidden = false;
  });
})();
