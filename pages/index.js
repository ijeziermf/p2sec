import { useEffect } from "react";
import Head from "next/head";

const BODY_HTML = `<main>
    <div class="top-bar">
      <div class="container">
        <span class="wordmark">P2Sec</span>
      </div>
    </div>

    <section class="hero">
      <div class="container">
        <span class="eyebrow">Free Cyber Cert Roadmap for People Starting From Zero</span>
        <h1>You're Starting From Zero.<br><span>Be Impactful From Day One.</span></h1>
        <p class="subhead">Get P2Sec's free step-by-step 2027 Cyber Cert Roadmap for certs in job order, the certs to skip, and a timeline that fits real life, without guessing your first move.</p>
      </div>
    </section>

    <section class="lead-grid container" id="signup-section">
      <div class="product-col">
        <img src="/p2sec-product-book.png" alt="The Cybersecurity Roadmap, a free P2Sec guide" style="max-width:100%; height:auto; display:block; margin:0 auto; filter: drop-shadow(0 12px 24px rgba(31,61,43,0.55));">
      </div>
      <div class="form-col">
        <div class="optin-card" id="signup">
          <span class="free-badge">Free Roadmap</span>
          <h2>Less Guessing.<br>More Climbing.</h2>
          <form id="roadmap-form" novalidate>
            <div class="form-group">
              <label for="name">Name <span aria-hidden="true">*</span></label>
              <input type="text" id="name" name="name" placeholder="Your name" required autocomplete="name">
            </div>
            <div class="form-group">
              <label for="email">Email <span aria-hidden="true">*</span></label>
              <input type="email" id="email" name="email" placeholder="Your email address" required autocomplete="email">
            </div>
            <div class="form-group">
              <label for="phone">Phone <span aria-hidden="true">*</span></label>
              <input type="tel" id="phone" name="phone" placeholder="Phone number" required autocomplete="tel">
            </div>
            <div class="consent">
              <input type="checkbox" id="consent" name="consent" required>
              <label for="consent">By submitting, you'll get the free 2027 Cyber Cert Roadmap plus a short 3-part email sequence. Unsubscribe anytime. We never sell or share your email.</label>
            </div>
            <button type="submit" class="cta-button">Get the Free Roadmap</button>
            <div class="form-message" id="form-message" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>

    <section class="inside-section">
      <div class="container">
        <h2>Here's What's Inside</h2>
        <ul class="inside-list">
          <li><span class="check">✓</span><span><strong>See the Full Ladder.</strong> Certs mapped by job outcome, not difficulty. Start with Security+. Then climb the ladder.</span></li>
          <li><span class="check">✓</span><span><strong>Know What to Skip.</strong> Not every cert deserves your weekends. The roadmap shows what to skip and why, so you never spend months on the wrong one.</span></li>
          <li><span class="check">✓</span><span><strong>Follow a Real Timeline.</strong> A realistic multi-year plan built around work and life, so you can actually follow it.</span></li>
          <li><span class="check">✓</span><span><strong>Know Your First Moves.</strong> The roadmap opens with the moves that create impact from day one, even if you're starting from nothing.</span></li>
          <li><span class="check">✓</span><span><strong>Lab Everything You Read.</strong> Two lab projects, documented. Build the hands-on habit that turns reading into real skill.</span></li>
        </ul>
        <a href="#signup" class="cta-button mid-cta">Get the Free Roadmap</a>
      </div>
    </section>

    <section class="steps-strip">
      <div class="container">
        <div class="steps-grid">
          <div class="step">
            <span class="step-number">01</span>
            <span class="step-title">Grab the Roadmap.</span>
          </div>
          <div class="step">
            <span class="step-number">02</span>
            <span class="step-title">Climb the Ladder.</span>
          </div>
          <div class="step">
            <span class="step-number">03</span>
            <span class="step-title">Show Up Day-One Ready.</span>
          </div>
        </div>
      </div>
    </section>

    <section class="closing">
      <span class="eyebrow">For People Breaking Into Cybersecurity From Zero</span>
      <h2>You're Building a Career in Cybersecurity.<br><span>Guessing Shouldn't Be Your Second Job.</span></h2>
      <p>You're starting from zero. Fifty roadmaps. Twenty hot takes. No clear order. Guessing costs you months you will not get back. This roadmap replaces the guessing: certs in job order, the certs to skip, and a timeline that fits real life. Twelve pages. A clear path. Get the Free Roadmap. Follow it. Get back to building your career.</p>
      <a href="#signup" class="cta-button closing-cta">Get the Free Roadmap</a>
    </section>
  </main>

  <footer>
    <div class="container">
      <span class="wordmark">P2Sec</span>
      <div class="footer-links">
        <a href="#">Privacy Policy</a> |
        <a href="#">Terms of Service</a> |
        <a href="#">Disclaimer</a>
      </div>
      <p class="disclaimer">The views expressed here are my own. This is a personal project, created on personal time with personal equipment. It is not affiliated with or endorsed by my employer, and nothing here is guidance from my employer.</p>
      <p class="copyright">© 2026 P2Sec. All rights reserved.</p>
    </div>
  </footer>`;

export default function Home() {
  useEffect(() => {
    const cleanup = (function() {
        var form = document.getElementById("roadmap-form");
        var message = document.getElementById("form-message");

        function showMessage(text, type) {
          message.textContent = text;
          message.className = "form-message " + (type || "");
        }

        function onSubmit(event) {
          event.preventDefault();
          message.className = "form-message";

          var name = document.getElementById("name").value.trim();
          var email = document.getElementById("email").value.trim();
          var phone = document.getElementById("phone").value.trim();
          var consent = document.getElementById("consent").checked;

          if (!name || !email || !phone) {
            showMessage("Please enter your name, email, and phone number.", "error");
            return;
          }

          if (!consent) {
            showMessage("Please check the consent box to continue.", "error");
            return;
          }

          showMessage("Submitting...", "");

          fetch("/api/subscribe", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ name: name, email: email, phone: phone })
          })
          .then(function(response) {
            if (response.ok) {
              showMessage("Success! Check your inbox for the roadmap.", "success");
              form.reset();
            } else {
              showMessage("Something went wrong. Please try again.", "error");
            }
          })
          .catch(function() {
            showMessage("Something went wrong. Please try again.", "error");
          });
        }

        form.addEventListener("submit", onSubmit);
        return function() {
          form.removeEventListener("submit", onSubmit);
        };
      })();
    return cleanup;
  }, []);

  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Free 2027 Cyber Cert Roadmap | P2Sec</title>
        <meta name="description" content="Get P2Sec's free step-by-step 2027 Cyber Cert Roadmap for certs in job order, the certs to skip, and a timeline that fits real life, without guessing your first move." />
        <link rel="canonical" href="https://p2sec.com/" />
        <meta property="og:title" content="Free 2027 Cyber Cert Roadmap | P2Sec" />
        <meta property="og:description" content="Get P2Sec's free step-by-step 2027 Cyber Cert Roadmap for certs in job order, the certs to skip, and a timeline that fits real life, without guessing your first move." />
        <meta property="og:url" content="https://p2sec.com/" />
        <meta property="og:image" content="https://p2sec.com/headshot.jpg" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free 2027 Cyber Cert Roadmap | P2Sec" />
        <meta name="twitter:description" content="Get P2Sec's free step-by-step 2027 Cyber Cert Roadmap for certs in job order, the certs to skip, and a timeline that fits real life, without guessing your first move." />
        <meta name="twitter:image" content="https://p2sec.com/headshot.jpg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", "name": "P2Sec", "url": "https://p2sec.com/" },
            { "@type": "Organization", "name": "P2Sec", "url": "https://p2sec.com/" },
            {
              "@type": "Person",
              "name": "Ifeanyi Ijezie",
              "url": "https://p2sec.com/",
              "sameAs": ["https://www.instagram.com/_ijrmf/"]
            }
          ]
        }) }}
        />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
    </>
  );
}
