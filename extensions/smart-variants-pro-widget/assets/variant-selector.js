(function () {
  function initRoot(root) {
    if (root.dataset.pvInit === "1") return; // guard against double-init
    root.dataset.pvInit = "1";

    var dataEl = root.querySelector("[data-pv-variants]");
    if (!dataEl) {
      // eslint-disable-next-line no-console
      console.warn("[SmartVariants] variants data element not found");
      return;
    }

    var variants;
    try {
      variants = JSON.parse(dataEl.textContent);
    } catch (e) {
      // Surface the problem instead of silently disabling the widget.
      // eslint-disable-next-line no-console
      console.warn("[SmartVariants] could not parse variants JSON", e);
      return;
    }

    var idInput = root.querySelector("[data-pv-variant-id]");
    var priceEl = root.querySelector("[data-pv-price]");
    var availabilityEl = root.querySelector("[data-pv-availability]");
    var submitBtn = root.querySelector("[data-pv-submit]");
    var submitText = root.querySelector("[data-pv-submit-text]");

    var buttonLabel =
      (submitBtn && submitBtn.getAttribute("data-pv-button-label")) ||
      "Add to cart";

    // Native variant image support: swap the theme's product image when the
    // selected variant has its own image, falling back to the product default.
    var defaultImage = root.getAttribute("data-pv-default-image") || "";
    var gallerySelector = root.getAttribute("data-pv-gallery-selector") || "";

    function swapGalleryImage(variant) {
      if (!gallerySelector) return;
      var url = (variant && variant.image) || defaultImage;
      if (!url) return;
      var img = document.querySelector(gallerySelector);
      if (!img) return;
      // srcset would otherwise win over the src we set.
      if (img.getAttribute("srcset")) img.setAttribute("srcset", url);
      img.src = url;
    }

    // The theme renders its own product form (and often its own picker), and
    // its buy buttons submit that form — so always keep it, and the ?variant=
    // URL, in step with what's picked here. Harmless when the widget's own
    // Add to cart is the one being used. Guarded so a throw can't take the
    // option handlers down.
    function syncThemeForm(variantId) {
      try {
        var forms = document.querySelectorAll('form[action*="/cart/add"]');
        Array.prototype.forEach.call(forms, function (form) {
          if (root.contains(form)) return; // never our own form
          var input = form.querySelector('input[name="id"]');
          if (!input) return;
          input.value = variantId;
          // Let the theme's own scripts react (price, buy buttons, etc.).
          input.dispatchEvent(new Event("change", { bubbles: true }));
        });
      } catch (e) {
        /* non-fatal */
      }

      try {
        if (window.history && window.history.replaceState && window.URL) {
          var url = new window.URL(window.location.href);
          url.searchParams.set("variant", variantId);
          window.history.replaceState({}, "", url.toString());
        }
      } catch (e) {
        /* older browsers: the form input above is what actually matters */
      }
    }

    // Re-queried on every read so a theme that re-renders the section can't
    // leave us pointing at stale/detached inputs.
    function getSelectedOptions() {
      var inputs = root.querySelectorAll("[data-pv-option-input]");
      var groups = {};
      Array.prototype.forEach.call(inputs, function (input) {
        var pos = input.getAttribute("data-pv-option-position");
        if (input.tagName === "SELECT") {
          groups[pos] = input.value;
        } else if (input.checked) {
          groups[pos] = input.value;
        }
      });
      return Object.keys(groups)
        .sort(function (a, b) {
          return Number(a) - Number(b);
        })
        .map(function (pos) {
          return String(groups[pos]).trim();
        });
    }

    function findVariant(selected) {
      return variants.find(function (variant) {
        if (!variant.options || variant.options.length !== selected.length) {
          return false;
        }
        return variant.options.every(function (option, index) {
          return String(option).trim() === selected[index];
        });
      });
    }

    function update() {
      var selected = getSelectedOptions();
      var variant = findVariant(selected);

      if (!variant) {
        if (idInput) idInput.value = "";
        if (submitBtn) submitBtn.disabled = true;
        if (submitText) submitText.textContent = "Unavailable";
        if (availabilityEl) availabilityEl.textContent = "Unavailable";
        return;
      }

      if (idInput) idInput.value = variant.id;
      syncThemeForm(variant.id);
      swapGalleryImage(variant);
      if (priceEl) priceEl.innerHTML = variant.price;
      if (availabilityEl) {
        availabilityEl.textContent = variant.available ? "In stock" : "Sold out";
      }
      if (submitBtn) submitBtn.disabled = !variant.available;
      if (submitText) {
        submitText.textContent = variant.available ? buttonLabel : "Sold out";
      }
    }

    // Delegated on the root so it fires for every option control, including
    // ones added after load, for radios/checkboxes and selects alike.
    function onOptionEvent(e) {
      if (e.target && e.target.closest("[data-pv-option-input]")) update();
    }
    root.addEventListener("change", onOptionEvent);
    root.addEventListener("input", onOptionEvent);

    update();
  }

  function init() {
    var roots = document.querySelectorAll("[data-pv-root]");
    Array.prototype.forEach.call(roots, initRoot);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Re-init when the theme editor re-renders a section (and defensively when
  // themes lazy-render the product section on the live storefront).
  document.addEventListener("shopify:section:load", init);
})();
