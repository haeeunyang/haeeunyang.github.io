---
layout: about
title: About
permalink: /
subtitle: M.S. Student in Management Information Systems · <a href='https://gsb.snu.ac.kr/'>Seoul National University</a>

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <div class="profile-links">
      <a class="profile-btn" href="mailto:yanghe@snu.ac.kr"><i class="fa-solid fa-envelope"></i> Email</a>
      <a class="profile-btn" href="https://github.com/haeeeeuni" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> GitHub</a>
      <a class="profile-btn" href="/cv/"><i class="fa-solid fa-file-lines"></i> CV</a>
    </div>

selected_papers: false # includes a list of papers marked as "selected={true}"
social: false # contact buttons sit under the photo instead (profile.more_info)

announcements:
  enabled: true
  scrollable: false
  limit: 5

latest_posts:
  enabled: false
---

I am an M.S. student in Management Information Systems at the Graduate School of Business, Seoul National University, advised by <a href="https://gsb.snu.ac.kr/en/faculty?major=1&idx=2921" target="_blank" rel="noopener">Prof. Wooje Cho</a>. My research lies at the intersection of information security, IT strategy, and platform economics, with methodological interests in econometrics, causal inference, and text-based measurement from unstructured data. More substantively, I study non-equity strategic alliances, corporate data breaches, and cross-app usage on mobile platforms.

I am interested in studying how digital connectivity creates value while opening channels for security risks and spillovers across firms and platforms. I believe this work matters both for helping organizations manage shared information risks and for protecting individual users in interconnected digital ecosystems.

<div class="research-interests">
  <h2 class="research-interests-title">Research Interests</h2>
  <dl class="interest-table">
    <dt>Topics</dt>
    <dd>
      <ul class="interest-topics">
        <li>
          <strong>Cybersecurity and Privacy</strong>
          <span>Organizational and governance factors behind corporate cyber risk, information security practices, and how security incidents shape stakeholder and user behavior.</span>
        </li>
        <li>
          <strong>IT Strategy and Interorganizational Relationships</strong>
          <span>How firms' digital activities, strategic alliances, and inter-firm arrangements create business value and reshape organizational risk.</span>
        </li>
        <li>
          <strong>Digital Platforms and User Behavior</strong>
          <span>Cross-platform usage dynamics, ecosystem spillovers, and user heterogeneity across mobile apps and digital commerce.</span>
        </li>
      </ul>
    </dd>
    <dt>Methods</dt>
    <dd>
      <ul class="interest-methods-list">
        <li>Applied econometrics</li>
        <li>Causal inference</li>
        <li>Machine learning for econometrics</li>
        <li>Unstructured text analysis</li>
      </ul>
    </dd>
  </dl>
</div>

<script>
  // Center the photo + buttons vertically against the bio paragraphs (wide screens, where the photo floats right).
  (function () {
    function place() {
      var profile = document.querySelector(".post .profile");
      var bio = document.querySelector(".post article > .clearfix");
      if (!profile || !bio) return;
      profile.style.marginTop = "0px";
      if (window.innerWidth < 576) {
        profile.style.marginTop = "";
        return;
      }
      var paras = [];
      for (var el = bio.firstElementChild; el && el.tagName === "P"; el = el.nextElementSibling) paras.push(el);
      if (!paras.length) return;
      // Moving the photo changes how the text wraps around it, so repeat until the centers settle.
      for (var i = 0; i < 4; i++) {
        var top = paras[0].getBoundingClientRect().top;
        var bottom = paras[paras.length - 1].getBoundingClientRect().bottom;
        var box = profile.getBoundingClientRect();
        var delta = (top + bottom) / 2 - (box.top + box.bottom) / 2;
        if (Math.abs(delta) < 1) break;
        profile.style.marginTop = Math.round(parseFloat(profile.style.marginTop) + delta) + "px";
      }
    }
    window.addEventListener("load", place);
    window.addEventListener("resize", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  })();
</script>
