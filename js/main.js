// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
const basket = document.getElementById("basket");
const searchBtn = document.getElementById("searchBtn");
const searchContent = document.getElementById("searchContent");
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  }
};
// menu end
const basketBtn = document.getElementById("basketBtn");
const basketClose = document.getElementById("basketClose");
if (basketBtn) {
  basketBtn.onclick = () => {
    basket.classList.toggle("active");
    body.classList.add("active");
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    searchContent.classList.remove("active");
  };
  basketClose.onclick = () => {
    basket.classList.remove("active");
    body.classList.remove("active");
  };
}
window.addEventListener("click", function (e) {
  if (e.target == basket) {
    basket.classList.remove("active");
    body.classList.remove("active");
  }
});
if (searchBtn) {
  searchBtn.onclick = () => {
    searchContent.classList.toggle("active");
  };
}
// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}

// faq start
const faqBtn = document.querySelectorAll(".faqBtn");
const faqEvent = document.querySelectorAll(".faqEvent");
faqBtn.forEach((e) => {
  onFaqClick(faqBtn, faqEvent, e);
});
function onFaqClick(faqBtns, faqItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let faqId = currentBtn.getAttribute("data-faq");
    let currentTab = document.querySelector(faqId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".faqEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      faqBtn.forEach(function (item) {
        item.classList.remove("active");
      });

      faqItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// faq end

const donateBtn = document.getElementById("donateBtn");
if (donateBtn) {
  const donateContent = document.getElementById("donateContent");
  donateBtn.onclick = () => {
    donateBtn.classList.toggle("active");
    donateContent.classList.toggle("active");
  };
}
if (document.documentElement.getAttribute("dir") === "rtl") {
  // sliders
  $(function () {
    $(".hero__slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 1200,
      autoplay: false,
      autoplaySpeed: 2000,
      fade: true,
      rtl: true,
      responsive: [
        {
          breakpoint: 540,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            dots: true,
          },
        },
      ],
    });
  });
  $(function () {
    $(".involve__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      rtl: true,

      speed: 600,
      adaptiveHeight: true,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 540,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(function () {
    $(".help__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
      speed: 600,
      rtl: true,

      adaptiveHeight: true,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 540,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(function () {
    $(".about__inner-slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 600,
      rtl: true,

      responsive: [
        {
          breakpoint: 930,
          settings: {
            settings: "unslick",
          },
        },
      ],
    });
  });
  $(function () {
    $(".aboutGallery").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 600,
      fade: true,
      rtl: true,
    });
  });

  /*mobile slider */
  function mobileOnlySlider() {
    $(".slider").slick({
      infinite: true,
      speed: 400,
      slidesToShow: 1,
      arrows: false,
      dots: true,
      rtl: true,
    });
  }
  if (window.innerWidth < 540) {
    mobileOnlySlider();
  }
  function resizeListener(e) {
    if (window.innerWidth < 540) {
      $(".slider").addClass("sliderMob");
      if (!$(".slider").hasClass("slick-initialized")) {
        mobileOnlySlider();
      }
    } else {
      $(".slider").removeClass("sliderMob");
      if ($(".slider").hasClass("slick-initialized")) {
        $(".slider").slick("unslick");
      }
    }
  }
  resizeListener();
  $(window).resize(resizeListener);
} else {
  // sliders
  $(function () {
    $(".hero__slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 1200,
      autoplay: false,
      autoplaySpeed: 2000,
      fade: true,
      responsive: [
        {
          breakpoint: 540,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            dots: true,
          },
        },
      ],
    });
  });
  $(function () {
    $(".involve__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 600,
      adaptiveHeight: true,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 540,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(function () {
    $(".help__inner-slider").slick({
      infinite: true,
      slidesToShow: 3,
      slidesToScroll: 1,
      arrows: false,
      dots: true,
      speed: 600,
      adaptiveHeight: true,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 540,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    });
  });
  $(function () {
    $(".about__inner-slider").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 600,
      responsive: [
        {
          breakpoint: 930,
          settings: {
            settings: "unslick",
          },
        },
      ],
    });
  });
  $(function () {
    $(".aboutGallery").slick({
      infinite: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      dots: true,
      speed: 600,
      fade: true,
    });
  });

  /*mobile slider */
  function mobileOnlySlider() {
    $(".slider").slick({
      infinite: true,
      speed: 400,
      slidesToShow: 1,
      arrows: false,
      dots: true,
    });
  }
  if (window.innerWidth < 540) {
    mobileOnlySlider();
  }
  function resizeListener(e) {
    if (window.innerWidth < 540) {
      $(".slider").addClass("sliderMob");
      if (!$(".slider").hasClass("slick-initialized")) {
        mobileOnlySlider();
      }
    } else {
      $(".slider").removeClass("sliderMob");
      if ($(".slider").hasClass("slick-initialized")) {
        $(".slider").slick("unslick");
      }
    }
  }
  resizeListener();
  $(window).resize(resizeListener);
}
