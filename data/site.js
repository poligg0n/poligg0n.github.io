// ============================================================
// ОБЩИЕ ДАННЫЕ САЙТА — имя, контакты, шоурил, «Обо мне».
// Меняйте только значения в кавычках.
// ============================================================

window.SITE = {
  name: { ru: "Полина Сомова", en: "Polina Somova" },

  // Шоурил на первом экране.
  //  loop   — короткий беззвучный зацикленный фрагмент (mp4, до ~8 МБ), например "media/showreel-loop.mp4".
  //           Пока пусто — показывается анимированная заглушка.
  //  poster — картинка, которая видна, пока видео грузится (необязательно).
  //  vimeo  — номер ролика на Vimeo: из ссылки vimeo.com/123456789 берём "123456789".
  //  vk     — ролик на VK Видео: из ссылки vkvideo.ru/video-11111_22222 берём oid "-11111" и id "22222".
  showreel: {
    loop: "",
    poster: "",
    vimeo: "",
    vk: null, // пример: { oid: "-11111", id: "22222" }
  },

  // Фото для «Обо мне», например "media/images/photo.jpg". Пусто — заглушка.
  photo: "",

  software: ["After Effects", "Cinema 4D", "Blender", "Redshift", "Illustrator", "Photoshop", "Figma"],

  // Клиенты и опыт. Можно просто строкой, а можно { ru: "...", en: "..." }, если название отличается.
  clients: [
    "Brand One",
    "Brand Two",
    { ru: "Студия Three", en: "Studio Three" },
    { ru: "Фриланс — с 2020 года", en: "Freelance — since 2020" },
  ],

  email: "hello@example.com",

  socials: [
    { label: "Telegram", url: "https://t.me/username" },
    { label: "Instagram", url: "https://instagram.com/username" },
    { label: "Behance", url: "https://behance.net/username" },
    { label: "LinkedIn", url: "https://linkedin.com/in/username" },
  ],
};
