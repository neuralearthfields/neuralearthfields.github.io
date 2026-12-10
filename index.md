---
layout: default
title:
---

<section class="hero" aria-labelledby="hero-title">
  <div class="container hero__inner">
    <div class="hero__content">
      <p class="eyebrow">Benchmark &amp; Hackathon</p>
      <h1 id="hero-title">Neural<br>Earth Fields</h1>
      <div class="hero__visual" aria-hidden="true">
        <img src="{{ '/assets/images/earth-transformation.png' | relative_url }}" alt="" class="hero__transform-img" loading="eager">
      </div>
      <p class="hero__subtitle">Learning continuous representations of our planet.</p>
      <div class="hero__details">
        <ul>
          <li>7–8 December 2026</li>
          <li>University of Bonn</li>
        </ul>
        <ul>
          <li>24-hour overnight sprint</li>
          <li>6 teams</li>
          <li>English</li>
        </ul>
      </div>
      <div class="button-group">
        <span class="button button--disabled" aria-disabled="true">Applications closed</span>
        <a class="button" href="https://huggingface.co/spaces/taylor-geospatial/neural-earth-fields-competition" target="_blank" rel="noopener noreferrer" aria-label="Competition submission (opens in a new tab)">Competition submission ↗</a>
      </div>
    </div>
  </div>
</section>

<aside class="supporter-ribbon" aria-label="Event supporters">
  <div class="container supporter-ribbon__inner">
    <a href="https://www.impulse.uni-bonn.de/de" target="_blank" rel="noopener noreferrer" aria-label="IMPULSE House (opens in a new tab)"><img src="{{ '/assets/images/supporters/impulse.svg' | relative_url }}" alt="IMPULSE House"></a>
    <a href="https://www.uni-bonn.de/en/research-and-teaching/research-profile/transdisciplinary-research-areas" target="_blank" rel="noopener noreferrer" aria-label="TRA Modelling (opens in a new tab)"><img src="{{ '/assets/images/supporters/tra-modelling.webp' | relative_url }}" alt="TRA Modelling"></a>
    <a href="https://www.uni-bonn.de/en" target="_blank" rel="noopener noreferrer" aria-label="University of Bonn (opens in a new tab)"><img src="{{ '/assets/images/supporters/university-bonn.svg' | relative_url }}" alt="University of Bonn"></a>
    <a href="https://meo-lab.com" target="_blank" rel="noopener noreferrer" aria-label="MEO Lab (opens in a new tab)"><img class="supporter-ribbon__meo-logo" src="{{ '/assets/images/supporters/Meo_Lab_white.svg' | relative_url }}" alt="MEO Lab"></a>
    <a href="https://taylorgeospatial.org/" target="_blank" rel="noopener noreferrer" aria-label="Taylor Geospatial (opens in a new tab)"><img src="{{ '/assets/images/supporters/taylor-geospatial.svg' | relative_url }}" alt="Taylor Geospatial"></a>
    <a href="https://asterisk.coop/" target="_blank" rel="noopener noreferrer" class="supporter-ribbon__pair" aria-label="Asterisk Labs (opens in a new tab)"><img src="{{ '/assets/images/supporters/asterisk-labs.png' | relative_url }}" alt="Asterisk Labs"><img src="{{ '/assets/images/supporters/asterisk-labs_1.png' | relative_url }}" alt=""></a>
    <a href="https://www.isprs.org/" target="_blank" rel="noopener noreferrer" aria-label="ISPRS (opens in a new tab)"><img src="{{ '/assets/images/supporters/isprs.png' | relative_url }}" alt="ISPRS"></a>
  </div>
</aside>

<section class="content-section" id="about" aria-labelledby="about-title">
  <div class="container">
    <div class="carousel-header">
      <div>
        <p class="eyebrow">About</p>
        <h2 id="about-title">The challenge</h2>
      </div>
      <div class="slide-tabs" aria-label="About sections">
        <button type="button" class="slide-tab" data-slide="0">Mission</button>
        <button type="button" class="slide-tab" data-slide="1">Research question</button>
        <button type="button" class="slide-tab" data-slide="2">The idea</button>
      </div>
    </div>

    <div class="carousel-stage">
      <button type="button" class="carousel-button" data-direction="-1" aria-label="Previous">‹</button>
      <div class="carousel-track" tabindex="0" aria-label="Mission, research question, and idea">
        <article class="slide-card slide-card--centered" id="mission" aria-labelledby="mission-title">
          <div class="content-grid">
            <div>
              <p class="eyebrow">Mission</p>
              <h3 id="mission-title">Rethinking how we represent the Earth</h3>
            </div>
            <div class="prose">
              <p>Most geospatial information is stored as rasters, grids, vector layers, or other discrete formats. These representations are powerful, but often resolution-dependent, storage-intensive, and difficult to combine across heterogeneous data sources.</p>
              <p>Neural Earth Fields explores a different paradigm: encoding geospatial information in neural-network parameters and querying it continuously from geographic coordinates.</p>
            </div>
          </div>
        </article>

        <article class="slide-card slide-card--centered" id="research-question" aria-labelledby="research-question-title">
          <div class="content-grid">
            <div>
              <p class="eyebrow">Central research question</p>
              <h3 id="research-question-title">Can we fit the Earth into a neural network?</h3>
            </div>
            <div class="prose">
              <p>Build and benchmark neural representations that store geospatial information directly in their parameters.</p>
            </div>
          </div>
        </article>

        <article class="slide-card" id="idea" aria-labelledby="idea-title">
          <div class="content-grid">
            <div>
              <p class="eyebrow">The idea</p>
              <h3 id="idea-title">Earth data as a continuous, queryable function</h3>
            </div>
            <div class="prose">
              <p>Interdisciplinary teams will build compact neural models that take longitude and latitude as input and reconstruct multiple global geospatial layers.</p>
              <p>You bring the architecture; we provide the data, an evaluation harness, and a starter kit to get you running from day one.</p>
              <p>Benchmark results and reproducible submissions remain publicly available after the event, contributing to an open ecosystem for the community.</p>
            </div>
          </div>
          <ol class="slide-steps">
            <li>
              <p class="card-kicker">01</p>
              <h4>Represent</h4>
              <p>Store diverse geospatial fields implicitly in neural-network weights.</p>
            </li>
            <li>
              <p class="card-kicker">02</p>
              <h4>Query</h4>
              <p>Reconstruct information continuously at geographic coordinates.</p>
            </li>
            <li>
              <p class="card-kicker">03</p>
              <h4>Compare</h4>
              <p>Evaluate reconstruction quality together with parameter efficiency.</p>
            </li>
          </ol>
        </article>
      </div>
      <button type="button" class="carousel-button" data-direction="1" aria-label="Next">›</button>
    </div>
  </div>
</section>

<section class="content-section section--alt" id="outcomes" aria-labelledby="outcomes-title">
  <div class="container">
    <p class="eyebrow">Outcomes · 7–8 December 2026</p>
    <h2 id="outcomes-title">24 hours in Bonn</h2>
    <p class="section-intro">Six teams spent 24 hours at the University of Bonn learning continuous representations of our planet – from the first talk to the last submission in the early morning.</p>

    <figure class="outcomes-group">
      <img src="{{ '/assets/images/hackathon/group.webp' | relative_url }}" alt="Group photo of all hackathon participants and mentors in front of the yellow baroque facade of the Poppelsdorfer Schloss in Bonn" loading="lazy" width="2000" height="1456">
      <figcaption>Participants and mentors in front of the Poppelsdorfer Schloss.</figcaption>
    </figure>

    <ul class="outcomes-photos" aria-label="Photos from the hackathon">
      <li><img src="{{ '/assets/images/hackathon/talk.webp' | relative_url }}" alt="A mentor presents a slide on implicit vs explicit representations to seated participants" loading="lazy" width="1200" height="900"></li>
      <li><img src="{{ '/assets/images/hackathon/room-day.webp' | relative_url }}" alt="Participants work on laptops at tables arranged in a U in a vaulted seminar room" loading="lazy" width="1200" height="900"></li>
      <li><img src="{{ '/assets/images/hackathon/lounge.webp' | relative_url }}" alt="A team discusses in a lounge, seen through glass-panelled doors" loading="lazy" width="1200" height="900"></li>
      <li><img src="{{ '/assets/images/hackathon/night-1.webp' | relative_url }}" alt="Teams keep coding late in the evening under a large chandelier" loading="lazy" width="1200" height="900"></li>
      <li><img src="{{ '/assets/images/hackathon/night-2.webp' | relative_url }}" alt="Participants at laptops around white tables during the night" loading="lazy" width="1200" height="900"></li>
    </ul>
    <p class="outcomes-caption">Mentor talks, team work in the seminar room and the lounge, and the long night of submissions.</p>

    <div class="outcomes-leaderboard">
      <p class="eyebrow">Leaderboard</p>
      <h3>A night of submissions</h3>
      <ul class="outcomes-awards">
        <li><strong>Most Efficient Overfitter</strong>Lowest score S = P + E² on the 5 km grid, where P counts the stored values and E the mistakes.</li>
        <li><strong>Overparameterized Interpolator</strong>Fit every 5 km label; the highest accuracy on unseen 1 km points wins, with no size penalty.</li>
      </ul>
      <div id="leaderboard-race" data-src="{{ '/assets/data/leaderboard.json' | relative_url }}">Loading the leaderboard…</div>
      <p class="outcomes-caption">Press play or drag the slider to replay the night: every submission appears at the time it was made (Bonn time), large dots mark each team's best so far, and the leader is outlined. Data: public leaderboard of the <a href="https://huggingface.co/spaces/taylor-geospatial/neural-earth-fields-competition" target="_blank" rel="noopener noreferrer">competition on Hugging Face ↗</a>.</p>
    </div>

    <div class="outcomes-winners" aria-labelledby="winners-title">
      <p class="eyebrow">Awards</p>
      <h3 id="winners-title">The winners</h3>
      <p class="outcomes-winners__intro">After the final presentations on 8 December, the mentors handed out certificates and globe trophies. One team took both leaderboard awards. The jury gave a third award for the most creative approach.</p>

      <div class="winner-grid">
        <figure class="winner">
          <img src="{{ '/assets/images/hackathon/award-team2.webp' | relative_url }}" alt="Andrea Federici and Ananda Krishnan hold their trophies and Most Efficient Overfitter certificates, flanked by the mentors" loading="lazy" width="1600" height="1067">
          <figcaption>
            <p class="winner__awards"><span>Most Efficient Overfitter</span><span>Overparameterized Interpolator</span></p>
            <p class="winner__team">Team 2 · Andrea Federici &amp; Ananda Krishnan</p>
            <p>One network design for both awards: a multi-resolution hash grid feeding a small network. The overfitter reproduced every 5 km label without a single error in just <strong>1.52 MB</strong>. For the interpolator, six regional models were taught by a classifier trained on AlphaEarth satellite embeddings, reaching <strong>85.7 %</strong> accuracy on unseen 1 km points.</p>
            <p class="winner__links"><a href="{{ '/assets/presentations/team2.pdf' | relative_url }}" target="_blank" rel="noopener">Slides</a> · <a href="https://github.com/neuralearthfields/neuralearthfields-team2" target="_blank" rel="noopener noreferrer">Code ↗</a></p>
          </figcaption>
        </figure>

        <figure class="winner">
          <img src="{{ '/assets/images/hackathon/award-team6.webp' | relative_url }}" alt="Frederick Schindlegger and Moa Sjöberg hold their trophies and Most Creative Approach certificates, flanked by the mentors" loading="lazy" width="1600" height="1065">
          <figcaption>
            <p class="winner__awards"><span>Most Creative Approach</span></p>
            <p class="winner__team">Team 6 · Moa Sjöberg &amp; Frederick Schindlegger</p>
            <p>“How far can we get without auxiliary data or lookup tables?” The team squeezed the signal out of coordinates alone. They tried Fourier series and spherical harmonics with SIREN, used soft labels and a boundary-focused training objective, combined a mixture of regional experts and sparsified the model toward the efficiency frontier.</p>
            <p class="winner__links"><a href="{{ '/assets/presentations/team6.pdf' | relative_url }}" target="_blank" rel="noopener">Slides</a> · <a href="https://github.com/neuralearthfields/neuralearthfields-team6" target="_blank" rel="noopener noreferrer">Code ↗</a></p>
          </figcaption>
        </figure>
      </div>

      <figure class="outcomes-group outcomes-group--certificates">
        <img src="{{ '/assets/images/hackathon/certificates.webp' | relative_url }}" alt="All participants and mentors in the lecture hall, many holding their participation certificates" loading="lazy" width="2000" height="1333">
        <figcaption>Every participant left with a certificate. Thank you all for 24 intense hours!</figcaption>
      </figure>
    </div>
  </div>
</section>
<script src="{{ '/assets/js/lib/vue-3.5.13.global.prod.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/leaderboard-race.js' | relative_url }}" defer></script>

<section class="content-section" id="participants" aria-labelledby="participants-title">
  <div class="container">
    <p class="eyebrow">Meet participants and mentors</p>
    <h2 id="participants-title">Participants</h2>
    <div class="participants-layout">
      <div class="participant-carousel">
        <div class="carousel-stage">
          <button type="button" class="carousel-button" data-direction="-1" aria-label="Previous team">‹</button>
          <div class="carousel-track participant-track" tabindex="0" aria-label="Teams and mentors">
            {% for team in site.data.teams %}
            {% capture team_keys %}{% for member in team.members %}{{ member | slugify: 'latin' }} {% endfor %}{% endcapture %}
            <article class="organizer-card participant-card team-card" data-participants="{{ team_keys | strip }}" aria-labelledby="team-{{ forloop.index }}">
              <header class="team-card__head">
                <h3 class="team-card__name" id="team-{{ forloop.index }}">{{ team.name | escape }}</h3>
                <span class="team-card__links">
                {% if team.slides %}<a class="team-card__repo" href="{{ team.slides | relative_url }}" target="_blank" rel="noopener" aria-label="Final presentation of {{ team.name | escape }} (PDF, opens in a new tab)"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M2 2h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H9v1.5l2 1.5H5l2-1.5V12H2a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm1 2v6h10V4H3zm2 4.5L7 6l1.5 1.5L11 5v3.5H5z"/></svg>Slides</a>{% endif %}
                {% if team.repo %}<a class="team-card__repo" href="{{ team.repo }}" target="_blank" rel="noopener noreferrer" aria-label="Code repository of {{ team.name | escape }} on GitHub (opens in a new tab)"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>Code</a>{% endif %}
                </span>
              </header>
              <ul class="team-card__members{% if team.members.size > 2 %} team-card__members--compact{% endif %}">
                {% for member in team.members %}
                {% assign participant = site.data.participants | where: "name", member | first %}
                <li class="team-member">
                  {% if participant.image %}
                  <img src="{{ participant.image | relative_url }}" alt="{{ participant.name | escape }}" class="team-member__img" loading="lazy" width="88" height="88">
                  {% else %}
                  <div class="team-member__img participant-placeholder" aria-hidden="true">{{ participant.initials }}</div>
                  {% endif %}
                  <div class="team-member__text">
                    <p class="team-member__name">{{ participant.name | escape }}</p>
                    <p class="team-member__bio">{{ participant.bio | escape }}</p>
                    <p class="team-member__research">{{ participant.research | escape }}</p>
                  </div>
                </li>
                {% endfor %}
              </ul>
            </article>
            {% endfor %}
          </div>
          <button type="button" class="carousel-button" data-direction="1" aria-label="Next team">›</button>
        </div>
        <p class="carousel-status" aria-live="polite"><span class="carousel-current">1</span> / {{ site.data.teams | size }}</p>
      </div>
      <figure class="participants-map-wrap">
        {% include participants-map.svg %}
      </figure>
    </div>
  </div>
</section>


{% comment %} Event section hidden after the hackathon (December 2026) – remove this comment tag pair to show it again.
<section class="content-section section--alt" id="event" aria-labelledby="event-title">
  <div class="container">
    <div class="carousel-header">
      <div>
        <p class="eyebrow">Event</p>
        <h2 id="event-title">24 hours in Bonn</h2>
      </div>
      <div class="slide-tabs" aria-label="Event details">
        <button type="button" class="slide-tab" data-slide="0">Overview</button>
        <button type="button" class="slide-tab" data-slide="1">Program</button>
        <button type="button" class="slide-tab" data-slide="2">Venue</button>
      </div>
    </div>

    <div class="carousel-stage">
      <button type="button" class="carousel-button" data-direction="-1" aria-label="Previous">‹</button>
      <div class="carousel-track" tabindex="0" aria-label="Event overview, program, and venue">
        <article class="slide-card" aria-labelledby="event-overview-title">
          <p class="eyebrow">Overview</p>
          <h3 id="event-overview-title">At a glance</h3>
          <dl class="event-facts">
            <div>
              <dt>Date</dt>
              <dd>7–8 December 2026</dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd>Noon-to-noon, overnight hackathon</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd><a href="https://www.impulse.uni-bonn.de/de" target="_blank" rel="noopener noreferrer">IMPULSE – House for Intellectual Innovation and Creativity</a><br>University of Bonn · Adenauerallee 131 · Bonn</dd>
            </div>
            <div>
              <dt>Participants</dt>
              <dd>A deliberately small cohort: 12 participants in 6 two-person teams, matched by the organizers across Geo and AI expertise</dd>
            </div>
            <div>
              <dt>Language</dt>
              <dd>English</dd>
            </div>
            <div>
              <dt>Awards</dt>
              <dd>Top teams receive a certificate and a commemorative trophy. All reproducible submissions remain on the public benchmark leaderboard after the event.</dd>
            </div>
          </dl>
        </article>

        <article class="slide-card" id="program" aria-labelledby="program-title">
          <p class="eyebrow">Program</p>
          <h3 id="program-title">Learn, build, present</h3>
          <ol class="slide-steps">
            <li>
              <p class="card-kicker">Day 1 · 12:00–20:00</p>
              <h4>Kickoff</h4>
              <p>Introductory modules, team formation, hotel check-in, socializing, and dinner.</p>
            </li>
            <li>
              <p class="card-kicker">Overnight · 20:00–08:00</p>
              <h4>Hackathon sprint</h4>
              <p>Benchmark and technical briefing, then code through the night with mentors on hand and the leaderboard live. Sleeping arrangements provided.</p>
            </li>
            <li>
              <p class="card-kicker">Day 2 · 09:00–12:00</p>
              <h4>Finals</h4>
              <p>Consolidation, team presentations, jury review, awards, and closing.</p>
            </li>
          </ol>
        </article>

        <article class="slide-card venue-slide" id="venue" aria-labelledby="venue-title">
          <div class="venue-copy">
            <img class="venue-logo" src="{{ '/assets/images/supporters_white/impulse-white.svg' | relative_url }}" alt="IMPULSE – House for Intellectual Innovation and Creativity">
            <p class="eyebrow">Venue</p>
            <h3 id="venue-title">A house built for exchanging ideas</h3>
            <p>IMPULSE is the University of Bonn’s House for Intellectual Innovation and Creativity—a place for inspiration, intellectual encounter, and creative collaboration.</p>
            <p>Its mission is grounded in the idea that academic work thrives through receiving and sharing impulses. As a dedicated hub for inter- and transdisciplinary innovation, it is a natural home for teams bringing geospatial science and AI together.</p>
            <p class="venue-address">Adenauerallee 131 · 53113 Bonn</p>
            <a class="text-link" href="https://www.impulse.uni-bonn.de/de" target="_blank" rel="noopener noreferrer">Learn more about IMPULSE ↗</a>
          </div>
          <figure class="venue-art" aria-hidden="true">
            <img src="{{ '/assets/images/impulse-house-watercolor.webp' | relative_url }}" alt="" loading="lazy" width="899" height="1350">
          </figure>
        </article>
      </div>
      <button type="button" class="carousel-button" data-direction="1" aria-label="Next">›</button>
    </div>
  </div>
</section>
{% endcomment %}

<section class="content-section section--alt" id="apply" aria-labelledby="apply-title">
  <div class="container">
    <div class="apply-header">
      <div>
        <p class="eyebrow">Applications</p>
        <h2 id="apply-title">Interested in Neural Earth Fields?</h2>
      </div>
      <span class="button button--disabled" aria-disabled="true">Applications closed</span>
    </div>

    <div class="apply-columns">
      <div class="apply-main">
        <h3 class="apply-heading">Who should apply?</h3>
        <p class="apply-lead">Build a Geo + AI team</p>
        <p class="apply-text">We are looking for early-career researchers — Master's students and PhD candidates at any stage — with strong expertise in <strong>either</strong> geospatial science or machine learning/AI. You don't need both: the organizers match participants into two-person teams across complementary expertise. Selection aims for disciplinary, international, and gender diversity.</p>
        <h3 class="apply-lead apply-lead--spaced">Good candidates bring</h3>
        <ul class="apply-list">
          <li>Domain knowledge in geodesy, geography, Earth observation, geoinformatics, or a related field; <strong>or</strong> experience in ML, deep learning, computer vision, or applied mathematics</li>
          <li>Genuine curiosity about neural representations of geospatial data</li>
          <li>Readiness to work through an intensive overnight coding sprint with your team</li>
          <li>Their own laptop — software tools and a starter kit will be provided</li>
        </ul>
        <h3 class="apply-lead apply-lead--spaced">What we cover</h3>
        <ul class="apply-list">
          <li>Travel costs within Europe (train preferred)</li>
          <li>All food and drinks throughout the event (day and night)</li>
          <li>Rest and sleeping arrangements. The sprint runs through the night; prepare for little sleep</li>
          <li>Networking opportunities with fellow participants, mentors, and organizers</li>
        </ul>
      </div>
      <div class="apply-timeline">
        <h3 class="apply-heading">Timeline</h3>
        <ol class="timeline">
          <li class="timeline-item">
            <span class="timeline-date">16 October 2026</span>
            <strong class="timeline-label">Application Deadline</strong>
          </li>
          <li class="timeline-item">
            <span class="timeline-date">30 October 2026</span>
            <strong class="timeline-label">Acceptance Notification</strong>
          </li>
          <li class="timeline-item">
            <span class="timeline-date">Early November 2026</span>
            <strong class="timeline-label">On-boarding Meeting <span class="timeline-note">Online</span></strong>
          </li>
          <li class="timeline-item timeline-item--highlight">
            <span class="timeline-date">7–8 December 2026</span>
            <strong class="timeline-label">Event — University of Bonn</strong>
          </li>
        </ol>
      </div>
    </div>
  </div>
</section>

<section class="content-section" id="team" aria-labelledby="team-title">
  <div class="container">
    <p class="eyebrow">Team</p>
    <h2 id="team-title">Organizers</h2>
    <div class="organizer-grid">
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/marc_russwurm.jpg' | relative_url }}" alt="Marc Rußwurm" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Marc Rußwurm</strong>
        <span class="organizer-affil">University of Bonn</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/Juergen_Gall.jpeg' | relative_url }}" alt="Jürgen Gall" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Jürgen Gall</strong>
        <span class="organizer-affil">University of Bonn</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/Juergen_Kusche.webp' | relative_url }}" alt="Jürgen Kusche" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Jürgen Kusche</strong>
        <span class="organizer-affil">University of Bonn</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/konstantin_klemmer.webp' | relative_url }}" alt="Konstantin Klemmer" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Konstantin Klemmer</strong>
        <span class="organizer-affil">UCL</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/alistair_francis.jpg' | relative_url }}" alt="Alistair Francis" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Alistair Francis</strong>
        <span class="organizer-affil">Asterisk Labs</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/isaac_corley.jpg' | relative_url }}" alt="Isaac Corley" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Isaac Corley</strong>
        <span class="organizer-affil">Taylor Geospatial</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/kyle_gao.jpeg' | relative_url }}" alt="Kyle Gao" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Kyle Gao</strong>
        <span class="organizer-affil">Aalto University</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/arjun_rao.jpg' | relative_url }}" alt="Arjun Rao" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Arjun Rao</strong>
        <span class="organizer-affil">University of British Columbia</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/gabriele.jpeg' | relative_url }}" alt="Gabrielė Tijūnaitytė" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Gabrielė Tijūnaitytė</strong>
        <span class="organizer-affil">University of Bonn</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/sawssen.png' | relative_url }}" alt="Sawssen Hannachi" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Sawssen Hannachi</strong>
        <span class="organizer-affil">University of Bonn</span>
      </div>
      <div class="organizer-card">
        <img src="{{ '/assets/images/organizers/sirui.jpg' | relative_url }}" alt="Sirui Hu" class="organizer-img" loading="lazy">
        <strong class="organizer-name">Sirui Hu</strong>
        <span class="organizer-affil">University of Bonn</span>
      </div>
    </div>
  </div>
</section>

<section class="supporters-section" id="supporters" aria-labelledby="supporters-title">
  <div class="container">
    <p class="eyebrow">Supported by</p>
    <h2 id="supporters-title">Partners supporting Neural Earth Fields</h2>
    <p class="section-intro">The hackathon is made possible by partners across the University of Bonn and the international geospatial research community.</p>
    <div class="supporter-grid">
      <a class="supporter-card" href="https://www.impulse.uni-bonn.de/de" target="_blank" rel="noopener noreferrer">
        <img src="{{ '/assets/images/supporters/impulse.svg' | relative_url }}" alt="IMPULSE – House for Intellectual Innovation and Creativity" loading="lazy">
        <span>IMPULSE House <span aria-hidden="true">↗</span></span>
      </a>
      <a class="supporter-card" href="https://www.uni-bonn.de/en/research-and-teaching/research-profile/transdisciplinary-research-areas" target="_blank" rel="noopener noreferrer">
        <img src="{{ '/assets/images/supporters/tra-modelling.webp' | relative_url }}" alt="TRA Modelling" loading="lazy">
        <span>TRA Modelling <span aria-hidden="true">↗</span></span>
      </a>
      <a class="supporter-card" href="https://www.uni-bonn.de/en" target="_blank" rel="noopener noreferrer">
        <img src="{{ '/assets/images/supporters/university-bonn.svg' | relative_url }}" alt="University of Bonn" loading="lazy">
        <span>University of Bonn <span aria-hidden="true">↗</span></span>
      </a>
      <a class="supporter-card" href="https://meo-lab.com" target="_blank" rel="noopener noreferrer">
        <img src="{{ '/assets/images/supporters/meo-lab.png' | relative_url }}" alt="Machine Learning in Earth Observation Lab" loading="lazy">
        <span>MEO Lab <span aria-hidden="true">↗</span></span>
      </a>
      <a class="supporter-card" href="https://taylorgeospatial.org/" target="_blank" rel="noopener noreferrer">
        <img src="{{ '/assets/images/supporters/taylor-geospatial.svg' | relative_url }}" alt="Taylor Geospatial" loading="lazy">
        <span>Taylor Geospatial <span aria-hidden="true">↗</span></span>
      </a>
      <a class="supporter-card" href="https://asterisk.coop/" target="_blank" rel="noopener noreferrer">
        <div class="supporter-card__logos">
          <img src="{{ '/assets/images/supporters/asterisk-labs.png' | relative_url }}" alt="Asterisk Labs" loading="lazy">
          <img src="{{ '/assets/images/supporters/asterisk-labs_1.png' | relative_url }}" alt="" loading="lazy">
        </div>
        <span>Asterisk Labs <span aria-hidden="true">↗</span></span>
      </a>
      <a class="supporter-card" href="https://www.isprs.org/" target="_blank" rel="noopener noreferrer">
        <img src="{{ '/assets/images/supporters/isprs.png' | relative_url }}" alt="International Society for Photogrammetry and Remote Sensing" loading="lazy">
        <span>ISPRS <span aria-hidden="true">↗</span></span>
      </a>
    </div>
  </div>
</section>

<script>
  var carousels = [];
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ← / → move the focused carousel, or else the one that is mostly on screen
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target.closest('input, textarea, select, [contenteditable]')) return;

    var carousel = carousels.find(function (c) { return c.root.contains(document.activeElement); });
    if (!carousel) {
      var best = 0;
      carousels.forEach(function (c) {
        var rect = c.stage.getBoundingClientRect();
        var visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
        var ratio = visible / rect.height;
        if (ratio > best) { best = ratio; carousel = c; }
      });
      if (best < 0.5) return;
    }

    event.preventDefault();
    carousel.step(event.key === 'ArrowLeft' ? -1 : 1);
  });

  // Card carousel: one slide at a time, ‹ › buttons wrap around.
  // onChange(index) runs whenever a different slide becomes current.
  function initCarousel(root, onChange) {
    var track = root.querySelector('.carousel-track');
    var slides = Array.prototype.slice.call(track.children);
    var count = slides.length;
    var active = -1;
    var target = null;
    var settle;
    var idle;

    // Copies of the last and first slide sit at either end, so wrapping
    // around is one ordinary slide; once it lands we swap to the real slide.
    function copyOf(slide) {
      var copy = slide.cloneNode(true);
      copy.removeAttribute('id');
      copy.removeAttribute('aria-labelledby');
      copy.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      return copy;
    }
    track.insertBefore(copyOf(slides[count - 1]), slides[0]);
    track.appendChild(copyOf(slides[0]));

    function position() { return Math.round(track.scrollLeft / track.clientWidth); }
    function jumpTo(pos) { track.scrollTo({ left: pos * track.clientWidth, behavior: 'auto' }); }

    function show(index) {
      if (index === active) return;
      active = index;
      onChange(index);
    }

    // index may run one past either end; that lands on a copy
    function goTo(index) {
      var real = (index + count) % count;
      target = real;
      show(real);
      clearTimeout(settle);
      settle = setTimeout(function () { target = null; }, 800);
      track.scrollTo({
        left: (index + 1) * track.clientWidth,
        behavior: reducedMotion.matches ? 'auto' : 'smooth'
      });
    }

    function leaveCopy() {
      var pos = position();
      if (pos === 0) jumpTo(count);
      else if (pos === count + 1) jumpTo(1);
    }

    root.querySelectorAll('.carousel-button').forEach(function (button) {
      button.addEventListener('click', function () {
        goTo(active + Number(button.dataset.direction));
      });
    });

    track.addEventListener('scroll', function () {
      clearTimeout(idle);
      idle = setTimeout(leaveCopy, 120);
      var index = (position() - 1 + count) % count;
      // Ignore the slides passed on the way while a button-driven scroll runs
      if (target !== null) {
        if (index === target) target = null;
        return;
      }
      show(index);
    }, { passive: true });

    carousels.push({
      root: root,
      stage: root.querySelector('.carousel-stage'),
      step: function (direction) { goTo(active + direction); }
    });

    jumpTo(1);
    show(0);
    return function (index) { goTo(index); };
  }

  (function () {
    var section = document.getElementById('participants');
    var cards = section.querySelectorAll('.participant-card');
    var current = section.querySelector('.carousel-current');
    var map = section.querySelector('.participants-map');

    var goTo = initCarousel(section, function (index) {
      var keys = cards[index].dataset.participants.split(' ');
      current.textContent = index + 1;
      map.classList.add('has-active');
      map.querySelectorAll('[data-participant]').forEach(function (el) {
        var match = keys.indexOf(el.dataset.participant) !== -1;
        el.classList.toggle('is-active', match);
        // Draw the active line above the others
        if (match && el.classList.contains('map-link')) el.parentNode.appendChild(el);
      });
    });

    map.querySelectorAll('.map-site').forEach(function (site) {
      site.addEventListener('click', function () {
        cards.forEach(function (card, i) {
          if (card.dataset.participants.split(' ').indexOf(site.dataset.participant) !== -1) goTo(i);
        });
      });
    });
  })();

  ['about', 'event'].forEach(function (id) {
    var section = document.getElementById(id);
    if (!section) return; // e.g. the hidden event section
    var tabs = section.querySelectorAll('.slide-tab');

    var goTo = initCarousel(section, function (index) {
      tabs.forEach(function (tab, i) {
        tab.classList.toggle('is-active', i === index);
        tab.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    });

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { goTo(Number(tab.dataset.slide)); });
    });
  });
</script>
