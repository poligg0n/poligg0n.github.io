// ============================================================
// ПРОЕКТЫ. Порядок в списке = порядок на сайте.
// Чтобы добавить проект — скопируйте блок { ... } целиком и поменяйте значения.
//
//  id       — короткое имя латиницей без пробелов, станет ссылкой: project.html?id=my-project
//  preview  — короткий беззвучный луп для сетки (mp4, до ~5 МБ), например "media/previews/my-project.mp4"
//  poster   — картинка-обложка (jpg), видна до загрузки превью. Без превью и обложки — цветная заглушка цвета color
//  vimeo    — номер ролика на Vimeo ("123456789")
//  vk       — ролик на VK Видео: { oid: "-11111", id: "22222" }
//  frames   — стилфреймы/кадры: ["media/images/my-project-1.jpg", "media/images/my-project-2.jpg"]
// ============================================================

window.PROJECTS = [
  {
    id: "project-one",
    title: { ru: "Айдентика фестиваля", en: "Festival Identity" },
    category: { ru: "Брендинг", en: "Branding" },
    client: "Client One",
    year: 2026,
    color: "#E7DFD3",
    preview: "",
    poster: "",
    vimeo: "",
    vk: null,
    task: {
      ru: "Здесь коротко о задаче: что хотел клиент, какую идею вы предложили и как её воплотили. Два-четыре предложения.",
      en: "A short description of the brief: what the client needed, what idea you proposed and how you brought it to life.",
    },
    credits: [
      { role: { ru: "Моушен-дизайн", en: "Motion design" }, name: { ru: "Полина Сомова", en: "Polina Somova" } },
      { role: { ru: "Звук", en: "Sound" }, name: "Name Surname" },
    ],
    frames: [],
  },
  {
    id: "project-two",
    title: { ru: "3D-ролик продукта", en: "Product 3D Film" },
    category: { ru: "3D", en: "3D" },
    client: "Client Two",
    year: 2026,
    color: "#D9E2E4",
    preview: "", poster: "", vimeo: "", vk: null,
    task: { ru: "Описание задачи проекта.", en: "Project brief description." },
    credits: [{ role: { ru: "3D и анимация", en: "3D & animation" }, name: { ru: "Полина Сомова", en: "Polina Somova" } }],
    frames: [],
  },
  {
    id: "project-three",
    title: { ru: "Титры документального фильма", en: "Documentary Titles" },
    category: { ru: "Титры", en: "Title sequence" },
    client: "Client Three",
    year: 2025,
    color: "#E6DCE3",
    preview: "", poster: "", vimeo: "", vk: null,
    task: { ru: "Описание задачи проекта.", en: "Project brief description." },
    credits: [{ role: { ru: "Дизайн и анимация", en: "Design & animation" }, name: { ru: "Полина Сомова", en: "Polina Somova" } }],
    frames: [],
  },
  {
    id: "project-four",
    title: { ru: "Эксплейнер для приложения", en: "App Explainer" },
    category: { ru: "2D-анимация", en: "2D animation" },
    client: "Client Four",
    year: 2025,
    color: "#DCDFEA",
    preview: "", poster: "", vimeo: "", vk: null,
    task: { ru: "Описание задачи проекта.", en: "Project brief description." },
    credits: [{ role: { ru: "Анимация", en: "Animation" }, name: { ru: "Полина Сомова", en: "Polina Somova" } }],
    frames: [],
  },
  {
    id: "project-five",
    title: { ru: "Кинетическая типографика", en: "Kinetic Typography" },
    category: { ru: "Типографика", en: "Typography" },
    client: "Personal",
    year: 2025,
    color: "#EAE3CF",
    preview: "", poster: "", vimeo: "", vk: null,
    task: { ru: "Описание задачи проекта.", en: "Project brief description." },
    credits: [{ role: { ru: "Всё", en: "Everything" }, name: { ru: "Полина Сомова", en: "Polina Somova" } }],
    frames: [],
  },
  {
    id: "project-six",
    title: { ru: "Рекламная кампания", en: "Ad Campaign" },
    category: { ru: "Реклама", en: "Commercial" },
    client: "Client Six",
    year: 2024,
    color: "#DFE6D8",
    preview: "", poster: "", vimeo: "", vk: null,
    task: { ru: "Описание задачи проекта.", en: "Project brief description." },
    credits: [{ role: { ru: "Моушен-дизайн", en: "Motion design" }, name: { ru: "Полина Сомова", en: "Polina Somova" } }],
    frames: [],
  },
  {
    id: "project-seven",
    title: { ru: "Оформление стрима", en: "Stream Package" },
    category: { ru: "Брендинг", en: "Branding" },
    client: "Client Seven",
    year: 2024,
    color: "#E9DAD3",
    preview: "", poster: "", vimeo: "", vk: null,
    task: { ru: "Описание задачи проекта.", en: "Project brief description." },
    credits: [{ role: { ru: "Дизайн", en: "Design" }, name: { ru: "Полина Сомова", en: "Polina Somova" } }],
    frames: [],
  },
  {
    id: "project-eight",
    title: { ru: "Абстрактные лупы", en: "Abstract Loops" },
    category: { ru: "Личный проект", en: "Personal" },
    client: "Personal",
    year: 2024,
    color: "#D8DDE2",
    preview: "", poster: "", vimeo: "", vk: null,
    task: { ru: "Описание задачи проекта.", en: "Project brief description." },
    credits: [{ role: { ru: "Всё", en: "Everything" }, name: { ru: "Полина Сомова", en: "Polina Somova" } }],
    frames: [],
  },
];
