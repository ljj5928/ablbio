// 비디오 버튼
let slides = document.querySelectorAll('.video_container')
let buttons = document.querySelectorAll('.video_btn')

function addvideo(index) {
  slides.forEach(slide => slide.classList.remove('active'))
  buttons.forEach(btn => btn.classList.remove('active'))
  slides[index].classList.add('active')
  buttons[index].classList.add('active')

  // 비디오 자동재생 
let video = slides[index].querySelector('video')
    video.play()
    video.onended = () => {
      let nextIndex = index + 1
      if (nextIndex >= slides.length) nextIndex = 0
      addvideo(nextIndex)
  }
}

addvideo(0);

// 보드토글 버튼
let hidebtn = document.getElementsByClassName('btn_box')
let hidebox = document.getElementsByClassName('board_box')

function addHide() {
    hidebtn[0].classList.toggle('hidebtn')
    hidebox[0].classList.toggle('hidebox')
}

// 파이프라인 섹션
let buttons1 = document.querySelectorAll('.left ul li')
let slides1 = document.querySelectorAll('.right .slide')

function addActive(index) {
  slides1.forEach(slide => slide.classList.remove('active'))
  buttons1.forEach(btn => btn.classList.remove('active'))
  slides1[index].classList.add('active')
  buttons1[index].classList.add('active')
}
// 히스토리 섹션 
let buttons2 = document.querySelectorAll('.history_btn li');
let slides2 = document.querySelectorAll('.history_box');

function addActiveclass(index) {
  slides2.forEach(slide => slide.classList.remove('active'))
  buttons2.forEach(btn => btn.classList.remove('active'))
  slides2[index].classList.add('active')
  buttons2[index].classList.add('active')
}

// aside 버튼
let buttons3 = document.querySelectorAll('aside ul li')

function addActiveaside(index) {
  buttons3.forEach(btn => btn.classList.remove('active'))
  buttons3[index].classList.add('active')
}

//스크롤 이벤트
let sections = document.querySelectorAll('main section')

window.addEventListener('scroll', () => {
  let currentIndex = 0
  sections.forEach((section, i) => {
    let sectionTop = section.offsetTop;
    let sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop - sectionHeight / 2) {
      currentIndex = i
    }
  })

  addActiveaside(currentIndex)
})

// top menu 언어버튼
let langbtn = document.querySelectorAll('.mainmenu> li:last-of-type label')

function addActivelangbtn(index) {
  langbtn.forEach(btn => btn.classList.remove('active'))
  langbtn[index].classList.add('active')
}

// 햄버거버튼 모바일메뉴

let mobile = document.getElementsByClassName('mobile_menu')

function addVisible() {
    mobile[0].classList.add('visible')
}

function removeVisble() {
  mobile[0].classList.remove('visible')
}

//모바일 메뉴의 메뉴

let mobilebtn = document.querySelectorAll('.menu_con>ul>li')

function addmobActive(index) {
  if (mobilebtn[index].classList.contains('active')) {
    mobilebtn[index].classList.remove('active')
    return;
  }
  mobilebtn.forEach(btn => btn.classList.remove('active'))
  mobilebtn[index].classList.add('active')
}

//popup 버튼

let popup =document.getElementsByClassName('popup')
let popupBase = document.getElementsByClassName('popup_base')

function addHidden() {
  popup[0].classList.add('hidden')
  popupBase[0].classList.add('hidden')
}