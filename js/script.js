/* 프로젝트 기록 포트폴리오 (js/script.js) — 학생 작성 파일
   JS 1 영역은 제공됩니다. JS 2 ~ 6 영역을 문서를 보며 순서대로 작성합니다.
   [中文] 项目记录作品集 (js/script.js) — 学生编写的文件。
          JS 1 区域已提供。请对照文档，按顺序编写 JS 2 ~ 6 区域。
   [Tiếng Việt] Hồ sơ dự án (js/script.js) — tệp do sinh viên viết.
          Khu vực JS 1 đã được cung cấp. Hãy xem tài liệu và viết lần lượt các khu vực JS 2 ~ 6. */

/* ===== JS 1. 요소 찾기 (제공) ===== */
const cardsBox = document.querySelector("#cards");
const filtersBox = document.querySelector("#filters");

/* ===== JS 2. 프로젝트 데이터 / 项目数据 / Dữ liệu dự án =====
   [학생 작성] 내가 만든 프로젝트 5개의 정보를 객체로 담은 배열을 만드는 영역입니다.
   프로젝트마다 날짜, 분류, 제목, 설명, 배운 것, 연결 주소를 적습니다.
   이후 모든 영역이 이 배열을 읽어서 화면을 만듭니다.

   [学生编写] 创建一个数组，用对象保存我做的 5 个项目的信息。
   每个项目写上日期、分类、标题、说明、学到的内容、链接地址。
   之后所有区域都会读取这个数组来生成页面。

   [Sinh viên viết] Tạo một mảng chứa thông tin của 5 dự án em đã làm, mỗi dự án là một đối tượng.
   Mỗi dự án gồm ngày, phân loại, tiêu đề, mô tả, nội dung đã học và địa chỉ liên kết.
   Tất cả các khu vực phía sau đều đọc mảng này để tạo màn hình. */

const projects = [
  {
    date: "2026.09",
    type: "소개",
    title: "자기소개 페이지",
    summary:
      "소개, 관심사, 경험, 연락처를 구역우로 나누어 한 페이지에 담았습니다",
    learn: "시멘틱 태그, 메뉴 이동",
    url: "https://quekhendy990524-lgtm.github.io/2026-profile/",
  },
  {
    date: "2026.10",
    type: "모집",
    title: "스터디 모집 페이지",
    summary:
      "대상, 일정, 커리큘럽을 보여주고 신청 버튼으로 이어지는 모집 안내 페이지입니다.",
    learn: "섹션 구성, 버튼 디자인",
    url: "https://quekhendy990524-lgtm.github.io/2026-study/",
  },
  {
    date: "2026.11",
    type: "모집",
    title: "해커톤 모집 페이지",
    summary:
      "일정, 트랙, 상품, 신청 방법을 한 눈에 볼 수 있는 행사 소개 사이트입니다.",
    learn: "그리드 배치, 반응",
    url: "https://quekhendy990524-lgtm.github.io/hack11.11/",
  },
  {
    date: "2026.11",
    type: "소개",
    title: "나만의 명함",
    summary: "이름과 연락처를 카트 한 정에 디지털 명함입니다.",
    learn: "카드 배치, 글꼴과 색",
    url: "https://quekhendy990524-lgtm.github.io/2026-MyCard/",
  },
  {
    date: "2026.12",
    type: "재미",
    title: "오늘의 행운 뽑기",
    summary: "버튼을 누를 때마다 무작위로 오늘의 행운 문구가 나옵니다.",
    learn: "배열, Math.random, 틀릭 이벤트",
    url: "https://quekhendy990524-lgtm.github.io/2026-fortune/",
  },
];
/* ===== JS 3. 카드 하나 만들기 / 创建一张卡片 / Tạo một thẻ =====
   [학생 작성] 프로젝트 정보 하나를 받아서 카드(링크) 하나를 만들어 돌려주는 영역입니다.
   카드 안에는 날짜·분류, 제목, 설명, 배운 것, '페이지 보기' 문구가 들어갑니다.

   [学生编写] 接收一个项目的信息，创建并返回一张卡片（链接）。
   卡片中包含日期·分类、标题、说明、学到的内容，以及文字 '페이지 보기'（查看页面）。

   [Sinh viên viết] Nhận thông tin của một dự án, tạo và trả về một thẻ (liên kết).
   Trong thẻ có ngày·phân loại, tiêu đề, mô tả, nội dung đã học và dòng chữ '페이지 보기' (Xem trang). */

function makeCard(p) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = p.url;
  a.target = "_blank";
  a.rel = "noopener";

  const date = document.createElement("span");
  date.className = "date";
  date.textContent = p.date + " · " + p.type;

  const h3 = document.createElement("h3");
  h3.textContent = p.title;

  a.appendChild(date);
  a.appendChild(h3);

  const sum = document.createElement("p");
  sum.className = "sum";
  sum.textContent = p.summary;

  const learn = document.createElement("p");
  learn.className = "learn";
  const b = document.createElement("b");
  b.textContent = "배운 것: ";
  learn.append(b, p.learn);

  const go = document.createElement("span");
  go.className = "go";
  go.textContent = "페이지 보기";

  a.append(date, h3, sum, learn, go);
  return a;
}
/* ===== JS 4. 분류에 맞는 카드만 보여 주기 / 只显示符合分类的卡片 / Chỉ hiển thị thẻ đúng phân loại =====
   [학생 작성] 선택한 분류에 맞는 카드만 화면에 다시 채우는 영역입니다.
   '전체'를 고르면 모두 보여 주고, 지금 선택된 분류 버튼은 눌린 상태로 표시합니다.

   [学生编写] 只把符合所选分类的卡片重新填入页面。
   选择 '전체'（全部）时显示所有卡片，当前选中的分类按钮显示为按下状态。

   [Sinh viên viết] Điền lại vào màn hình chỉ những thẻ đúng với phân loại đã chọn.
   Nếu chọn '전체' (Tất cả) thì hiển thị toàn bộ, nút phân loại đang chọn được hiển thị ở trạng thái đã nhấn. */

function showCards(type) {
  cardsBox.innerHTML = "";
  for (let i = 0; i < projects.length; i++) {
    if (type === "전체" || projects[i].type === type) {
      cardsBox.appendChild(makeCard(projects[i]));
    }
  }

  const buttons = filtersBox.querySelectorAll("button");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].setAttribute("aria-pressed", buttons[i].dataset.type === type);
  }
}
/* ===== JS 5. 분류 버튼 만들기 / 创建分类按钮 / Tạo nút phân loại =====
   [학생 작성] 프로젝트 데이터에 들어 있는 분류를 찾아 분류 버튼을 자동으로 만드는 영역입니다.
   '전체' 버튼이 맨 앞에 오고, 버튼마다 해당 프로젝트 개수를 함께 보여 줍니다.
   버튼을 누르면 위의 '카드 보여 주기'가 실행되도록 연결합니다.
   [学生编写] 从项目数据中找出分类，自动创建分类按钮。
   '전체'（全部）按钮排在最前面，每个按钮同时显示对应项目的数量。
   点击按钮时，执行上面的“显示卡片”（JS 4）。

   [Sinh viên viết] Tìm các phân loại có trong dữ liệu dự án và tự động tạo nút phân loại.
   Nút '전체' (Tất cả) đứng đầu, mỗi nút hiển thị kèm số lượng dự án tương ứng.
   Khi bấm nút, chương trình “hiển thị thẻ” ở JS 4 phía trên sẽ được chạy. */
function makeFilter() {
  const types = ["전체"];
  for (let i = 0; i < projects.length; i++) {
    if (!types.includes(projects[i].type)) {
      types.push(projects[i].type);
    }
  }
  types.forEach(function (type) {
    let n = 0;
    for (let i = 0; i < projects.length; i++) {
      if (type === "전체" || projects[i].type === type) {
        n++;
      }
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter";
    btn.dataset.type = type;
    btn.textContent = type + " " + n;
    btn.addEventListener("click", function () {
      showCards(type);
    });
    filtersBox.appendChild(btn);
  });
}
/* ===== JS 6. 화면 시작하기 / 启动页面 / Khởi động trang =====
   [학생 작성] 페이지를 처음 열었을 때 분류 버튼을 만들고 전체 카드를 보여 주는 영역입니다.

   [学生编写] 第一次打开页面时，创建分类按钮并显示全部卡片。

   [Sinh viên viết] Khi mở trang lần đầu, tạo các nút phân loại và hiển thị tất cả các thẻ. */
makeFilter();
showCards("전체");
