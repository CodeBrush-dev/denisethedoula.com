// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.denisethedoula.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.denisethedoula.com/","title_tag":"Birth Doula Knoxville & Natural Birth | Denise the Doula","meta_description":"DONA-certified birth doula in Knoxville, TN specializing in natural birth, VBAC, home birth and high-risk pregnancy support with calm, compassionate care."},{"page_url":"https://www.denisethedoula.com/about-denise","title_tag":"Birth Doula Knoxville & High-Risk Support | Denise","meta_description":"Christian DONA-certified birth doula in Knoxville offering compassionate, experienced support for natural birth, hospital birth and high-risk pregnancies."},{"page_url":"https://www.denisethedoula.com/offerings","title_tag":"Doula Support Knoxville & Childbirth Education | Denise","meta_description":"Comprehensive doula support in Knoxville, including childbirth education, emotional support for labor, high-risk pregnancy care and postpartum follow-up."},{"page_url":"https://www.denisethedoula.com/about-5","title_tag":"Birth Doula & Childbirth Education Knoxville | Denise","meta_description":"Certified Knoxville birth doula offering natural birth support, VBAC doula care, childbirth education, maternal fetal positioning and high-risk pregnancy support."},{"page_url":"https://www.denisethedoula.com/general-5","title_tag":"VBAC Doula & Doula Support Knoxville FAQ | Denise","meta_description":"FAQ about doula support in Knoxville, including VBAC, twin births, maternal positioning, emotional support for labor and personalized childbirth care."},{"page_url":"https://www.denisethedoula.com/blog","title_tag":"Birth Doula Insights & Birth Info Blog | Denise Knoxville","meta_description":"Explore birth doula insights from a Knoxville DONA-certified doula, including natural birth tips, emotional support for labor and high-risk pregnancy guidance."},{"page_url":"https://www.denisethedoula.com/get-in-touch","title_tag":"Contact Birth Doula Knoxville | Denise the Doula","meta_description":"Get in touch with a DONA-certified birth doula in Knoxville for natural birth, VBAC, home birth services and compassionate doula support throughout pregnancy."}],"keywords":["Birth Doula Knoxville","Natural Birth Knoxville","High-Risk Pregnancy Support","VBAC Doula Knoxville","Home Birth Services Knoxville","Childbirth Education Knoxville","Maternal Fetal Positioning","Doula Support Knoxville","Emotional Support for Labor","Postpartum Doula Knoxville"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.denisethedoula.com/#localbusiness",
  "name": "Denise the Doula | Living Essence Birth Doula",
  "url": "https://www.denisethedoula.com/",
  "image": [
    "https://static.wixstatic.com/media/aa6170_f60c22f895134e02955ad90314360b59%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/aa6170_f60c22f895134e02955ad90314360b59%7Emv2.png",
    "https://static.wixstatic.com/media/f61af8_a8dc02ea59114d078436dd94b2bd297d~mv2_d_6528_4348_s_4_2.jpg/v1/fill/w_288,h_192,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/f61af8_a8dc02ea59114d078436dd94b2bd297d~mv2_d_6528_4348_s_4_2.jpg"
  ],
  "description": "Professional DONA-certified birth doula based in Knoxville, Tennessee, offering personalized support for natural birth, hospital births, home births, VBAC, twin births, and high-risk pregnancies throughout Knoxville and East Tennessee.",
  "areaServed": [
    {
      "@type": "City",
      "name": "Knoxville"
    },
    {
      "@type": "State",
      "name": "Tennessee"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Knoxville",
    "addressRegion": "TN",
    "addressCountry": "US"
  },
  "telephone": "+1-503-504-1386",
  "email": "mailto:denise.the.doula@gmail.com",
  "founder": {
    "@type": "Person",
    "name": "Denise Pessemier",
    "description": "DONA-certified birth doula with over 30 years of experience supporting families through pregnancy, labor, birth, and postpartum in hospital, home, and birth center settings."
  },
  "sameAs": [],
  "serviceArea": {
    "@type": "Place",
    "name": "Knoxville and East Tennessee"
  },
  "knowsAbout": [
    "Birth doula services",
    "Natural childbirth",
    "Hospital birth support",
    "Home birth support",
    "Vaginal Birth After Cesarean (VBAC)",
    "Twin births",
    "High-risk pregnancy support",
    "Maternal positioning",
    "Fetal positioning",
    "Childbirth education",
    "Postpartum support"
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Prenatal Doula Services",
        "description": "Two in-person prenatal visits focused on education, preparation, birth plan development, emotional support, practical assistance, communication and advocacy, and customized support."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Birth Doula Services",
        "description": "Continuous labor support including physical comfort measures, emotional support, informational support, advocacy, and partner support from the onset of labor through birth."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Postpartum Follow-Up Meeting",
        "description": "One postnatal visit providing emotional support, physical recovery guidance, breastfeeding and newborn care support, and education on postpartum adjustment and infant care."
      }
    }
  ],
  "review": {
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": "Vicki"
    },
    "reviewBody": "Denise was the best doula I could have asked for and I hope I have the honor of getting to use her again in the future. I was so nervous as I was preparing to be a first time mom and she met with me and talked with me prior to delivery as much as I wanted. She checked in on me often and I could tell she truly cared about me, my baby and my partner. She has such a deep passion for helping women bring their babies into the world and her knowledge and experience paired with her comfort and care made her the perfect fit as a birth doula for our family. My labor and delivery experience felt like such a roller coaster but she was there to coach me through every twist and turn and I felt safe and taken care if in her presence. She was an incredible advocate for me and I can't imagine not having her there with me. I highly recommend using Denise as your doula if you want someone who cares about your wellbeing and a friend for life!",
    "name": "Client testimonial for Denise the Doula"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
