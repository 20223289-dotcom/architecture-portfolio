
console.log("포트폴리오 페이지가 연결되었습니다.");

/* ===== 5-1. 메인 이미지 무한 자동 이동 ===== */

const strip = document.querySelector(".strip");

if (strip) {

  // 기존 이미지 6장 가져오기
  const items = Array.from(
    strip.querySelectorAll(".strip-item")
  );

  // 이미지가 이동할 트랙 생성
  const track = document.createElement("div");
  track.className = "strip-track";

  // 첫 번째 이미지 그룹 생성
  const group = document.createElement("div");
  group.className = "strip-group";

  items.forEach((item) => {
    group.appendChild(item);
  });

  // 동일한 이미지 그룹 복제
  const duplicate = group.cloneNode(true);
  duplicate.setAttribute("aria-hidden", "true");

  // 두 그룹 연결
  track.appendChild(group);
  track.appendChild(duplicate);

  // 기존 갤러리에 적용
  strip.appendChild(track);
  strip.classList.add("is-marquee");

  // 일시정지 및 재생 버튼 생성
  const toggle = document.createElement("button");

  toggle.type = "button";
  toggle.className = "strip-toggle";
  toggle.textContent = "Ⅱ PAUSE";
  toggle.setAttribute("aria-label", "이미지 자동 이동 정지");

  strip.before(toggle);

  // 버튼 클릭 시 자동 이동 정지 및 재생
  toggle.addEventListener("click", () => {

    const paused = strip.classList.toggle("is-paused");

    toggle.textContent = paused
      ? "▷ PLAY"
      : "Ⅱ PAUSE";

    toggle.setAttribute(
      "aria-label",
      paused ? "이미지 자동 이동 재생" : "이미지 자동 이동 정지"
    );

  });

}



/* ===== 5-2. 작품 호버 정보 자동 생성 ===== */

document.querySelectorAll(".work").forEach((work) => {

  // 기존 작품 정보 가져오기
  const image = work.querySelector(".work-img");

  const number = work.querySelector(".work-number");
  const title = work.querySelector(".work-title");
  const description = work.querySelector(".work-desc");

  if (!image || !title) return;

  // 어두운 배경 생성
  const overlay = document.createElement("div");
  overlay.className = "work-overlay";
  overlay.setAttribute("aria-hidden", "true");

  // 이미지 위에 등장할 정보 영역 생성
  const info = document.createElement("div");
  info.className = "work-overlay-info";
  info.setAttribute("aria-hidden", "true");

  // 프로젝트 번호
  const overlayNumber = document.createElement("span");
  overlayNumber.className = "overlay-number";
  overlayNumber.textContent = number
    ? number.textContent
    : "";

  // 프로젝트 제목
  const overlayTitle = document.createElement("div");
  overlayTitle.className = "overlay-title";
  overlayTitle.textContent = title.textContent;

  // 프로젝트 설명
  const overlayDesc = document.createElement("p");
  overlayDesc.className = "overlay-desc";
  overlayDesc.textContent = description
    ? description.textContent
    : "";

  // 작품 정보 조립
  info.appendChild(overlayNumber);
  info.appendChild(overlayTitle);
  info.appendChild(overlayDesc);

  // 이미지 영역에 추가
  image.appendChild(overlay);
  image.appendChild(info);

});





/* ===== 5-3. 마우스 위치 추적 인터랙션 최적화 ===== */

/* WORKS 이미지에만 적용 */

document.querySelectorAll(".work-img").forEach((frame) => {

  frame.addEventListener("pointermove", (event) => {

    if (event.pointerType === "touch") return;

    const rect = frame.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    // 마우스의 상대적인 위치 계산

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    // 이미지 이동 강도 감소

    const moveX = Math.min(8, rect.width * 0.025);
    const moveY = Math.min(6, rect.height * 0.025);

    const offsetX = (0.5 - x) * moveX * 2;
    const offsetY = (0.5 - y) * moveY * 2;

    // CSS에 위치 전달

    frame.style.setProperty(
      "--mouse-x", offsetX + "px"
    );

    frame.style.setProperty(
      "--mouse-y", offsetY + "px"
    );

    frame.classList.add("is-tracking");

  });

  // 마우스가 벗어나면 원래 위치로 복귀

  function resetTracking() {

    frame.classList.remove("is-tracking");

    frame.style.setProperty("--mouse-x", "0px");
    frame.style.setProperty("--mouse-y", "0px");

  }

  frame.addEventListener("pointerleave", resetTracking);
  frame.addEventListener("pointercancel", resetTracking);

});

console.log("5-3단계 인터랙션 최적화 완료");



/* ===== 5-4. 프로젝트 상세 보기 ===== */

// 상세 창 생성

const projectDialog = document.createElement("dialog");

projectDialog.className = "project-dialog";

projectDialog.setAttribute(
  "aria-labelledby",
  "project-detail-title"
);

projectDialog.innerHTML = `
  <div class="project-detail">

    <div class="project-detail-header">

      <span class="project-detail-number"></span>

      <button type="button" class="project-close">
        CLOSE &times;
      </button>

    </div>

    <img class="project-detail-image" alt="">

    <h2
      class="project-detail-title"
      id="project-detail-title">
    </h2>

    <p class="project-detail-type"></p>

    <div class="project-detail-meta">

      <span class="project-detail-label">
        LOCATION
      </span>

      <p class="project-detail-location"></p>

    </div>

  </div>
`;

document.body.appendChild(projectDialog);


// 기존 작품 정보 가져오기

document.querySelectorAll(".work").forEach((work) => {

  const imageFrame = work.querySelector(".work-img");
  const image = imageFrame?.querySelector("img");

  const number = work.querySelector(".work-number");
  const title = work.querySelector(".work-title");

  const descriptions = work.querySelectorAll(
    ".work-desc"
  );

  if (!imageFrame || !image || !title) return;


  // 작품 클릭 버튼 생성

  const openButton = document.createElement("button");

  openButton.type = "button";
  openButton.className = "project-open";

  openButton.innerHTML = `
    <span>VIEW PROJECT ↗</span>
  `;

  openButton.setAttribute(
    "aria-label",
    title.textContent.trim() + " 상세 보기"
  );

  imageFrame.appendChild(openButton);


  // 작품 클릭 시 상세 정보 표시

  openButton.addEventListener("click", () => {

    const detailImage = projectDialog.querySelector(
      ".project-detail-image"
    );

    detailImage.src = image.src;
    detailImage.alt = image.alt;


    // 프로젝트 번호 및 연도

    projectDialog.querySelector(
      ".project-detail-number"
    ).textContent = number
      ? number.textContent.trim()
      : "";


    // 프로젝트 제목

    projectDialog.querySelector(
      ".project-detail-title"
    ).textContent = title.textContent.trim();


    // 프로젝트 유형

    projectDialog.querySelector(
      ".project-detail-type"
    ).textContent = descriptions[0]
      ? descriptions[0].textContent.trim()
      : "";


    // 프로젝트 위치

    projectDialog.querySelector(
      ".project-detail-location"
    ).textContent = descriptions[1]
      ? descriptions[1].textContent.trim()
      : "";


    // 상세 창 열기

    projectDialog.showModal();

    projectDialog.scrollTop = 0;

    document.body.classList.add(
      "project-dialog-open"
    );

  });

});


// CLOSE 버튼으로 닫기

projectDialog.querySelector(
  ".project-close"
).addEventListener("click", () => {

  projectDialog.close();

});


// 상세 창 바깥 영역 클릭 시 닫기

projectDialog.addEventListener("click", (event) => {

  if (event.target === projectDialog) {

    projectDialog.close();

  }

});


// 상세 창이 닫히면 기존 화면 스크롤 복구
// ESC 키로 닫을 때도 동일하게 적용

projectDialog.addEventListener("close", () => {

  document.body.classList.remove(
    "project-dialog-open"
  );

});

console.log("5-4단계 프로젝트 상세 보기 구현 완료");




/* ===== 5-5. 스크롤 등장 애니메이션 수정 ===== */

(() => {

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (reducedMotion.matches) {
    console.log("모션 감소 설정으로 스크롤 효과 비활성화");
    return;
  }

  // 애니메이션을 적용할 요소 선택

  const revealTargets = document.querySelectorAll(
    ".section-title, .work, .about-lead, " +
    ".about-list li, .footer-title, .footer-info"
  );

  // 초기 상태 설정

  revealTargets.forEach((element) => {
    element.classList.add("scroll-reveal");
  });

  // 작품별 등장 시간 차이

  document.querySelectorAll(".work").forEach(
    (element, index) => {

      element.style.setProperty(
        "--reveal-delay",
        index * 180 + "ms"
      );

    }
  );

  // 자기소개 정보 순차 등장

  document.querySelectorAll(".about-list li").forEach(
    (element, index) => {

      element.style.setProperty(
        "--reveal-delay",
        index * 150 + "ms"
      );

    }
  );

  // 스크롤 위치 확인

  function revealOnScroll() {

    const triggerPoint = window.innerHeight * 0.85;

    revealTargets.forEach((element) => {

      const rect = element.getBoundingClientRect();

      if (rect.top < triggerPoint) {

        element.classList.add("is-visible");

      }

    });

  }

  // 스크롤할 때마다 위치 확인

  window.addEventListener(
    "scroll",
    revealOnScroll,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    revealOnScroll
  );

  // 최초 실행

  requestAnimationFrame(revealOnScroll);

  console.log(
    "5-5단계 스크롤 애니메이션 연결 완료"
  );

  console.log(
    "애니메이션 대상:", revealTargets.length
  );

})();



/* ===== 5-6. 메뉴 및 화면 전환 애니메이션 ===== */

(() => {

  const header = document.querySelector(".header");
  const nav = document.querySelector(".nav");

  if (!header || !nav) return;

  const navLinks = Array.from(
    nav.querySelectorAll('a[href^="#"]')
  );


  // 모바일 메뉴 버튼 생성

  const menuToggle = document.createElement("button");

  menuToggle.type = "button";
  menuToggle.className = "menu-toggle";
  menuToggle.textContent = "MENU +";

  menuToggle.setAttribute("aria-expanded", "false");

  nav.id = "main-navigation";

  menuToggle.setAttribute(
    "aria-controls",
    "main-navigation"
  );

  header.appendChild(menuToggle);
  header.classList.add("has-mobile-menu");


  // 모바일 메뉴 열기 및 닫기

  function setMenu(open) {

    header.classList.toggle("menu-open", open);

    menuToggle.textContent = open
      ? "CLOSE −"
      : "MENU +";

    menuToggle.setAttribute(
      "aria-expanded",
      String(open)
    );

  }

  menuToggle.addEventListener("click", () => {

    const open = !header.classList.contains(
      "menu-open"
    );

    setMenu(open);

  });


  // 메뉴를 클릭하면 모바일 메뉴 닫기

  navLinks.forEach((link) => {

    link.addEventListener("click", () => {

      setMenu(false);

    });

  });


  // 메뉴 바깥을 클릭하면 닫기

  document.addEventListener("click", (event) => {

    if (!header.contains(event.target)) {

      setMenu(false);

    }

  });


  // ESC 키로 메뉴 닫기

  document.addEventListener("keydown", (event) => {

    if (
      event.key === "Escape" &&
      header.classList.contains("menu-open")
    ) {

      setMenu(false);
      menuToggle.focus();

    }

  });


  // 현재 보고 있는 영역 확인

  function updateActiveMenu() {

    let currentSection = "";

    const triggerPoint = header.offsetHeight + 60;

    navLinks.forEach((link) => {

      const section = document.querySelector(
        link.getAttribute("href")
      );

      if (
        section &&
        section.getBoundingClientRect().top
          <= triggerPoint
      ) {

        currentSection = link.getAttribute("href");

      }

    });


    


    // 해당 메뉴에 강조 효과 적용

    navLinks.forEach((link) => {

      const active =
        link.getAttribute("href") === currentSection;

      link.classList.toggle("is-active", active);

      if (active) {

        link.setAttribute("aria-current", "location");

      } else {

        link.removeAttribute("aria-current");

      }

    });

  }


  // 스크롤 위치에 따라 메뉴 업데이트

  window.addEventListener(
    "scroll",
    updateActiveMenu,
    { passive: true }
  );

  window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {

      setMenu(false);

    }

    updateActiveMenu();

  });

  updateActiveMenu();

  console.log("5-6단계 메뉴 인터랙션 구현 완료");

})();
