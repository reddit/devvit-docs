import React, { useEffect, useRef } from "react";
import SearchBar from "@theme-original/SearchBar";
import { openKapa } from "@site/src/client/openKapaForUrl";
import styles from "./styles.module.css";

export default function SearchBarWithKapa(): React.ReactElement {
  const controlsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) {
      return;
    }

    const alignDropdown = (dropdown: HTMLElement) => {
      const search = controls.querySelector<HTMLElement>(".navbar__search");
      if (!search) {
        return;
      }

      window.requestAnimationFrame(() => {
        const searchLeft = search.getBoundingClientRect().left;
        const dropdownWidth = dropdown.getBoundingClientRect().width;
        if (!dropdownWidth) {
          return;
        }

        const minLeft = 16;
        const maxLeft = Math.max(minLeft, window.innerWidth - dropdownWidth - 16);
        const visibleLeft = Math.min(Math.max(searchLeft, minLeft), maxLeft);
        dropdown.style.setProperty(
          "--search-local-menu-offset",
          `${visibleLeft - searchLeft}px`,
        );
      });
    };

    const syncAskAiAction = () => {
      const input = controls.querySelector<HTMLInputElement>(
        ".navbar__search-input",
      );
      const query = input?.value.trim() ?? "";
      const dropdown = controls.querySelector<HTMLElement>(
        '[class*="dropdownMenu"]',
      );

      if (dropdown) {
        alignDropdown(dropdown);
      }

      if (!query || !dropdown) {
        controls.querySelector("[data-kapa-ask-ai]")?.remove();
        return;
      }

      let action = dropdown.querySelector<HTMLElement>("[data-kapa-ask-ai]");
      if (!action) {
        action = document.createElement("div");
        action.dataset.kapaAskAi = "true";
        action.className = styles.askAiAction;
      }
      if (action.dataset.query === query) {
        return;
      }
      action.dataset.query = query;
      action.replaceChildren();

      const button = document.createElement("button");
      button.type = "button";
      button.className = styles.askAiAboutButton;
      button.setAttribute("aria-label", `Ask AI about ${query}`);

      const label = document.createElement("span");
      label.textContent = `Ask AI about “${query}”`;
      button.appendChild(label);
      button.addEventListener("pointerdown", (event) =>
        event.preventDefault(),
      );
      button.addEventListener("click", () => {
        input?.blur();
        openKapa(query, true);
      });
      action.appendChild(button);

      if (!action.isConnected) {
        dropdown.appendChild(action);
      }
    };

    const observer = new MutationObserver(syncAskAiAction);
    observer.observe(controls, { childList: true, subtree: true });
    controls.addEventListener("input", syncAskAiAction);
    window.addEventListener("resize", syncAskAiAction);
    syncAskAiAction();

    return () => {
      observer.disconnect();
      controls.removeEventListener("input", syncAskAiAction);
      window.removeEventListener("resize", syncAskAiAction);
      controls.querySelector("[data-kapa-ask-ai]")?.remove();
    };
  }, []);

  const openAssistantForSearch = () => {
    const input = controlsRef.current?.querySelector<HTMLInputElement>(
      ".navbar__search-input",
    );
    const query = input?.value.trim() ?? "";
    input?.blur();
    openKapa(query, Boolean(query));
  };

  return (
    <div className={styles.searchControls} ref={controlsRef}>
      <button
        type="button"
        className={styles.askAiButton}
        aria-label="Ask AI"
        onClick={openAssistantForSearch}
      >
        <span>Ask AI</span>
      </button>
      <SearchBar />
    </div>
  );
}
