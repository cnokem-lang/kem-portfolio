// Kem Onyema — portfolio revamp
// Progressive enhancement only: the page works fully without this file.
// 1) Footer year. 2) Three-question diagnostic with an instant recommendation.

(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var form = document.getElementById("diagnostic-form");
  if (!form) return;

  var hint = document.getElementById("diagnostic-hint");
  var result = document.getElementById("diagnostic-result");
  var resultTitle = document.getElementById("result-title");
  var resultBody = document.getElementById("result-body");
  var resultCta = document.getElementById("result-cta");

  var RECOMMENDATIONS = {
    system: {
      title: "Start with a custom AI app or system.",
      body: "Your bottleneck is work falling through the cracks between people and tools. The highest-value build is a system designed around your workflow — capturing every lead, following up instantly, automating the repetitive thinking with AI, and connecting your CRM, messaging and inbox so nothing depends on memory. We would scope the one workflow that costs you most, build that first, and expand from there.",
      subject: "Custom AI app / system enquiry"
    },
    saas: {
      title: "Start with a SaaS MVP.",
      body: "You do not need more features — you need a real product in front of real users. The right build is the smallest launchable version: accounts, payments, the core experience, and AI where it is genuinely the product. That gets you feedback and revenue signals in weeks, and a clean base to grow from instead of a rebuild later.",
      subject: "SaaS / MVP enquiry"
    },
    website: {
      title: "Start with a custom website that sells.",
      body: "Your fastest win is the front door: a fast, clear website that explains what you do in seconds, proves it, and routes every enquiry into your inbox or CRM with an instant reply. Once enquiries are flowing and followed up properly, we can layer in AI chat or a fuller system behind it.",
      subject: "Custom website enquiry"
    },
    clarity: {
      title: "Start with a scoping call — before building anything.",
      body: "Honestly, building the wrong thing well is the expensive mistake. A short call to map your workflow, your customer and the numbers will tell us whether you need an AI system, a product, a website — or none of them yet. You will leave with a clear recommendation either way.",
      subject: "Project enquiry — help me scope it"
    }
  };

  // Each answer votes for the build it points to. The first question
  // (the pain) counts double and breaks ties.
  var VOTES = {
    pain: { leads: "system", manual: "system", product: "saas", presence: "website" },
    stack: { tools: "system", website: "website", idea: "saas", app: "system" },
    goal: { automate: "system", launch: "saas", convert: "website", clarity: "clarity" }
  };

  function selected(name) {
    var input = form.querySelector('input[name="' + name + '"]:checked');
    return input ? input.value : null;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var answers = {
      pain: selected("pain"),
      stack: selected("stack"),
      goal: selected("goal")
    };

    if (!answers.pain || !answers.stack || !answers.goal) {
      if (hint) {
        hint.textContent = "Answer all three questions and I will show your recommendation.";
      }
      var firstMissing = !answers.pain ? "pain" : (!answers.stack ? "stack" : "goal");
      var target = form.querySelector('input[name="' + firstMissing + '"]');
      if (target) target.focus();
      return;
    }

    if (hint) hint.textContent = "";

    var scores = { system: 0, saas: 0, website: 0, clarity: 0 };
    scores[VOTES.pain[answers.pain]] += 3;
    scores[VOTES.stack[answers.stack]] += 1;
    scores[VOTES.goal[answers.goal]] += 2;

    // Highest score wins; ties break toward the stated goal, then the pain.
    // "Clarity" only wins when nothing else clearly dominates.
    var best = VOTES.pain[answers.pain];
    ["system", "saas", "website"].forEach(function (key) {
      if (scores[key] > scores[best]) best = key;
    });
    var goalVote = VOTES.goal[answers.goal];
    if (goalVote !== "clarity" && scores[goalVote] === scores[best]) {
      best = goalVote;
    }
    if (answers.goal === "clarity" && scores[best] <= 3) {
      best = "clarity";
    }

    var rec = RECOMMENDATIONS[best];
    resultTitle.textContent = rec.title;
    resultBody.textContent = rec.body;
    resultCta.href = "mailto:cnokem@gmail.com?subject=" + encodeURIComponent(rec.subject);
    result.hidden = false;
    result.setAttribute("tabindex", "-1");
    result.focus({ preventScroll: false });
  });
})();
