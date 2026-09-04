/* ================================================================
   AMIYA CHOWDHURY - PORTFOLIO JAVASCRIPT
   Current Positioning:
   AI/ML | Generative AI | Backend | DevOps | Systems | Blockchain
   ================================================================ */


/* ================================================================
   HERO TYPEWRITER
   ================================================================ */

/*
 * Current professional roles.
 *
 * The order is intentional:
 * AI/ML and Generative AI are now the primary positioning,
 * followed by Backend, DevOps, Systems, Software Engineering,
 * and Blockchain/Web3 as an additional specialization.
 */

const roles = [
  "AI/ML Engineer.",
  "Generative AI Engineer.",
  "Backend Developer.",
  "DevOps Engineer.",
  "Systems Engineer.",
  "Software Engineer.",
  "Blockchain Developer."
];


/*
 * Typewriter configuration.
 */

let roleIndex = 0;
let characterIndex = 0;

const typingSpeed = 75;
const deletingSpeed = 45;

const pauseAfterTyping = 1400;
const pauseAfterDeleting = 350;


/*
 * DOM elements used by the hero section.
 */

const roleElement = document.getElementById("demo1");
const nameElement = document.getElementById("user-detail-name");


/*
 * Type the current professional role.
 */

function typeRole() {

  if (!roleElement) {
    return;
  }

  const currentRole = roles[roleIndex];

  /*
   * Type characters one by one.
   */

  if (characterIndex < currentRole.length) {

    roleElement.innerHTML += currentRole.charAt(characterIndex);

    characterIndex++;

    /*
     * Keep the name visually highlighted while
     * the professional role is being displayed.
     */

    if (nameElement) {
      nameElement.style.color = "white";
    }

    setTimeout(typeRole, typingSpeed);

    return;
  }


  /*
   * Once the complete role has been displayed,
   * wait before starting the deletion animation.
   */

  setTimeout(deleteRole, pauseAfterTyping);
}


/*
 * Delete the current professional role.
 */

function deleteRole() {

  if (!roleElement) {
    return;
  }

  const currentText = roleElement.innerHTML;


  /*
   * Delete one character at a time.
   */

  if (currentText.length > 0) {

    roleElement.innerHTML = currentText.substring(
      0,
      currentText.length - 1
    );

    setTimeout(deleteRole, deletingSpeed);

    return;
  }


  /*
   * Move to the next professional role.
   */

  roleIndex++;

  if (roleIndex >= roles.length) {
    roleIndex = 0;
  }


  /*
   * Reset the character counter.
   */

  characterIndex = 0;


  /*
   * Restore the highlighted name color.
   */

  if (nameElement) {
    nameElement.style.color = "#71e281";
  }


  /*
   * Small pause before typing the next role.
   */

  setTimeout(typeRole, pauseAfterDeleting);
}


/*
 * Start the hero animation after the DOM has loaded.
 */

document.addEventListener("DOMContentLoaded", function () {

  /*
   * Make sure the role container starts empty.
   */

  if (roleElement) {
    roleElement.innerHTML = "";
  }


  /*
   * Start with the first role.
   */

  roleIndex = 0;
  characterIndex = 0;

  typeRole();

});


/* ================================================================
   NAVIGATION / SCROLL BEHAVIOR
   ================================================================ */

const myNav = document.getElementById("nav-menu");
const myNav2 = document.getElementById("main");


/*
 * Change navigation styling after scrolling.
 */

window.onscroll = function () {

  const scrollPosition =
    document.documentElement.scrollTop ||
    document.body.scrollTop;


  if (scrollPosition >= 15) {

    if (myNav) {
      myNav.classList.add("nav-colored");
    }

    if (myNav2) {
      myNav2.classList.add("nav-colored");
    }

  } else {

    if (myNav) {
      myNav.classList.remove("nav-colored");
    }

    if (myNav2) {
      myNav2.classList.remove("nav-colored");
    }

  }

};


/* ================================================================
   GITHUB CALENDAR
   ================================================================ */


/*
 * Initialize GitHub contribution calendar.
 *
 * The original portfolio uses the GitHub username:
 * AMIYA8597
 */

if (
  typeof GitHubCalendar !== "undefined" &&
  document.querySelector(".calendar")
) {

  GitHubCalendar(
    ".calendar",
    "AMIYA8597",
    {
      responsive: true,
      global_stats: false,
      tooltips: true
    }
  );

}


/* ================================================================
   RESUME
   ================================================================ */


/*
 * Official resume location.
 *
 * Keep this centralized so the URL only needs to be changed
 * in one place in the future.
 */

const resumeURL =
  "https://drive.google.com/file/d/1sPcuphfmm-LoYzzeFosiDeCrqaMQP5AE/view?usp=share_link";


/*
 * Open resume button #1.
 */

const resumeButton1 =
  document.getElementById("resume-button-1");


if (resumeButton1) {

  resumeButton1.onclick = function (event) {

    /*
     * Prevent the local download action from conflicting
     * with the external resume URL.
     */

    event.preventDefault();

    window.open(
      resumeURL,
      "_blank",
      "noopener,noreferrer"
    );

  };

}


/*
 * Open resume button #2.
 */

const resumeButton2 =
  document.getElementById("resume-button-2");


if (resumeButton2) {

  resumeButton2.onclick = function (event) {

    /*
     * Prevent the local download action from conflicting
     * with the external resume URL.
     */

    event.preventDefault();

    window.open(
      resumeURL,
      "_blank",
      "noopener,noreferrer"
    );

  };

}


/*
 * Optional mobile resume button.
 *
 * This supports the restructured portfolio while remaining
 * compatible with the original navigation.
 */

const mobileResumeButton =
  document.getElementById("mobile-resume-button");


if (mobileResumeButton) {

  mobileResumeButton.onclick = function (event) {

    event.preventDefault();

    window.open(
      resumeURL,
      "_blank",
      "noopener,noreferrer"
    );

  };

}


/* ================================================================
   MOBILE SIDEBAR
   ================================================================ */


/*
 * Open mobile navigation.
 */

function openNav() {

  const sidebar =
    document.getElementById("mySidebar");

  const main =
    document.getElementById("main");


  if (sidebar) {

    sidebar.style.width = "250px";

  }


  if (main) {

    main.style.display = "none";

  }

}


/*
 * Close mobile navigation.
 */

function closeNav() {

  const sidebar =
    document.getElementById("mySidebar");

  const main =
    document.getElementById("main");


  if (sidebar) {

    sidebar.style.width = "0";

  }


  if (main) {

    main.style.display = "block";

  }

}


/* ================================================================
   MOBILE SIDEBAR LINK BEHAVIOR
   ================================================================ */


/*
 * Automatically close the sidebar when a navigation link
 * is selected.
 */

const sidebarLinks =
  document.querySelectorAll("#mySidebar a");


sidebarLinks.forEach(function (link) {

  link.addEventListener("click", function () {

    /*
     * Do not close the sidebar for the JavaScript close button.
     */

    if (
      link.classList.contains("closebtn")
    ) {
      return;
    }


    /*
     * Allow resume links to open normally through their
     * dedicated handlers.
     */

    if (
      link.id === "mobile-resume-button"
    ) {
      return;
    }


    closeNav();

  });

});


/* ================================================================
   DARK MODE / LIGHT MODE
   ================================================================ */


/*
 * Theme button.
 */

const modeButton =
  document.getElementById("mode");


/*
 * Apply the selected theme.
 *
 * The original implementation depended on the image alt text
 * being "dark" or "light". That was fragile because the HTML
 * initially uses "Toggle theme".
 *
 * This version uses a data-theme attribute instead.
 */

function applyTheme(theme) {

  const body =
    document.body;


  if (!body) {
    return;
  }


  /*
   * DARK THEME
   */

  if (theme === "dark") {

    body.style.backgroundColor = "#000";

    body.setAttribute(
      "data-theme",
      "dark"
    );


    if (modeButton) {

      modeButton.alt =
        "Switch to light mode";

    }


    return;
  }


  /*
   * LIGHT / BLUE THEME
   */

  body.style.backgroundColor =
    "rgb(21,74,129)";

  body.setAttribute(
    "data-theme",
    "light"
  );


  if (modeButton) {

    modeButton.alt =
      "Switch to dark mode";

  }

}


/*
 * Initialize theme.
 */

function initializeTheme() {

  /*
   * Use the browser's stored preference when available.
   */

  const savedTheme =
    localStorage.getItem(
      "amiya-portfolio-theme"
    );


  if (
    savedTheme === "dark" ||
    savedTheme === "light"
  ) {

    applyTheme(savedTheme);

    return;

  }


  /*
   * Default portfolio appearance.
   */

  applyTheme("light");

}


/*
 * Toggle between light and dark mode.
 */

function darkMode() {

  const currentTheme =
    document.body.getAttribute(
      "data-theme"
    );


  if (currentTheme === "dark") {

    applyTheme("light");

    localStorage.setItem(
      "amiya-portfolio-theme",
      "light"
    );

  } else {

    applyTheme("dark");

    localStorage.setItem(
      "amiya-portfolio-theme",
      "dark"
    );

  }

}


/*
 * Attach theme toggle event.
 */

if (modeButton) {

  modeButton.addEventListener(
    "click",
    darkMode
  );

}


/*
 * Load saved theme.
 */

initializeTheme();


/* ================================================================
   KEYBOARD ACCESSIBILITY
   ================================================================ */


/*
 * Allow Escape to close the mobile navigation.
 */

document.addEventListener(
  "keydown",
  function (event) {

    if (event.key === "Escape") {

      closeNav();

    }

  }
);


/* ================================================================
   SMOOTH NAVIGATION
   ================================================================ */


/*
 * Smooth scrolling for internal navigation links.
 */

const internalLinks =
  document.querySelectorAll(
    'a[href^="#"]'
  );


internalLinks.forEach(function (link) {

  link.addEventListener(
    "click",
    function (event) {

      const targetID =
        link.getAttribute("href");


      /*
       * Ignore empty hash links.
       */

      if (
        !targetID ||
        targetID === "#"
      ) {

        return;

      }


      const target =
        document.querySelector(
          targetID
        );


      if (!target) {

        return;

      }


      event.preventDefault();


      target.scrollIntoView(
        {
          behavior: "smooth",
          block: "start"
        }
      );

    }
  );

});


/* ================================================================
   CONSOLE INFORMATION
   ================================================================ */


/*
 * Professional portfolio information.
 */

console.log(
  "Amiya Chowdhury Portfolio"
);

console.log(
  "AI/ML | Generative AI | Backend | DevOps | Systems | Blockchain"
);

console.log(
  "M.Tech CSE | NIT Rourkela"
);


/* ================================================================
   END OF PORTFOLIO JAVASCRIPT
   ================================================================ */