---
layout: page
permalink: /education/
title: Education
description:
nav: true
nav_order: 3
---

<!-- Entries come from the Education, Awards, Coursework and Skills sections of _data/cv.yml, rendered with the theme's CV templates (Coursework as a category / course list). -->
<div class="cv">
  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Degrees</h3>
    {% assign entries = site.data.cv.cv.sections.Education %}
    {% include cv/education.liquid %}
  </div>

  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Honors &amp; Awards</h3>
    {% assign entries = site.data.cv.cv.sections.Awards | al_cv_sort_by_date %}
    {% include cv/awards.liquid %}
  </div>

  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Selected Coursework</h3>
    <dl class="coursework">
      {% for e in site.data.cv.cv.sections.Coursework %}
        <dt>{{ e.name }}</dt>
        <dd>{{ e.keywords }}</dd>
      {% endfor %}
    </dl>
    <p class="coursework-note">(G) = graduate-level course</p>
  </div>

  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Skills</h3>
    <dl class="coursework">
      {% for e in site.data.cv.cv.sections.Skills %}
        <dt>{{ e.name }}</dt>
        <dd>{{ e.keywords }}</dd>
      {% endfor %}
    </dl>
  </div>
</div>
