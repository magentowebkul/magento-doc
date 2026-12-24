import { onBeforeUnmount, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { defineClientConfig } from "vuepress/client";

const MODAL_ID = "wk-coming-soon-modal";

const syncHomeClass = () => {
  if (typeof document === "undefined") return;
  document.body.classList.toggle("doc-is-home", Boolean(document.querySelector(".vp-home")));
};

const moveSearchIntoSidebar = () => {
  if (typeof document === "undefined") return;
  const sidebar = document.querySelector(".vp-sidebar");
  const search = document.querySelector(".search-box");
  if (!sidebar || !search) return;

  const input = search.querySelector("input[type='search']");
  if (input && input.getAttribute("placeholder") !== "Search Docs") {
    input.setAttribute("placeholder", "Search Docs");
  }
  if (search.parentElement !== sidebar) {
    sidebar.insertBefore(search, sidebar.firstChild);
  }
};

const showComingSoonModal = (featureName) => {
  if (typeof document === "undefined") return;
  let modal = document.getElementById(MODAL_ID);
  if (!modal) {
    modal = document.createElement("div");
    modal.id = MODAL_ID;
    modal.className = "wk-coming-soon-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="wk-coming-soon-card">
        <span class="wk-coming-soon-badge">Coming Soon</span>
        <h3 class="wk-coming-soon-title"></h3>
        <p class="wk-coming-soon-text"></p>
        <button type="button" class="wk-coming-soon-close">Got it</button>
      </div>
    `;
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest(".wk-coming-soon-close")) {
        modal.hidden = true;
      }
    });
    document.body.appendChild(modal);
  }

  modal.querySelector(".wk-coming-soon-title").textContent = `${featureName} — Coming Soon`;
  modal.querySelector(".wk-coming-soon-text").textContent =
    `The standalone Magento 2 AliExpress Dropship ${featureName.toLowerCase()} link is being prepared and will be available shortly.`;
  modal.hidden = false;
  modal.querySelector(".wk-coming-soon-close").focus();
};

export default defineClientConfig({
  setup() {
    const route = useRoute();
    let timer = null;

    const sync = () => {
      syncHomeClass();
      moveSearchIntoSidebar();
    };

    const scheduleSync = () => {
      sync();
      if (timer) clearTimeout(timer);
      timer = setTimeout(sync, 80);
    };

    const handleClick = (event) => {
      const link = event.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.endsWith("#live-demo-coming-soon")) {
        event.preventDefault();
        showComingSoonModal("Live Demo");
      } else if (href.endsWith("#buy-now-coming-soon")) {
        event.preventDefault();
        showComingSoonModal("Buy Now");
      }
    };

    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        const modal = document.getElementById(MODAL_ID);
        if (modal && !modal.hidden) modal.hidden = true;
      }
    };

    onMounted(() => {
      scheduleSync();
      document.addEventListener("click", handleClick);
      document.addEventListener("keydown", handleKeydown);
    });

    watch(() => route.fullPath, () => {
      requestAnimationFrame(scheduleSync);
    });

    onBeforeUnmount(() => {
      if (timer) clearTimeout(timer);
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeydown);
    });
  },
});
