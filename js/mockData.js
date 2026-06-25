const movieMock = {
  title: 'Ход королевы',
  year: '2020',
  country: 'США',
  genres: ['драма', 'спорт'],
  rating: '8.3',
  ageRating: '18+',
  duration: '1 час 05 мин',
  description:
    'Штат Кентукки, 1957 год. После смерти матери 9-летняя Элизабет Хармон остаётся сиротой и отправляется в католический приют. В этом заведении детям регулярно дают «витамины», и по совету другой подопечной Бет оставляет зелёные капсулы на ночь. Там же девочка знакомится с пожилым уборщиком Шайбелем, которого просит научить её играть в шахматы. Днём, сбежав со скучных занятий под предлогом помыть тряпку, Бет играет с мистером Шайбелем в его подвальной подсобке, а ночью, приняв зелёную капсулу, прокручивает шахматные партии на потолке общей спальни. Через несколько лет девочку удочерят, у неё начнётся совсем другая жизнь, но главную роль в ней будет играть любовь к шахматам.',
  fullDescription:
    'Штат Кентукки, 1957 год. После смерти матери 9-летняя Элизабет Хармон остаётся сиротой и отправляется в католический приют. В этом заведении детям регулярно дают «витамины», и по совету другой подопечной Бет оставляет зелёные капсулы на ночь. Там же девочка знакомится с пожилым уборщиком Шайбелем, которого просит научить её играть в шахматы. Днём, сбежав со скучных занятий под предлогом помыть тряпку, Бет играет с мистером Шайбелем в его подвальной подсобке, а ночью, приняв зелёную капсулу, прокручивает шахматные партии на потолке общей спальни. Через несколько лет девочку удочерят, у неё начнётся совсем другая жизнь, но главную роль в ней будет играть любовь к шахматам.',
  aiDescription:
    'Почему стоит посмотреть? Спросить у нейросети.\n\nИстория Бет Хармон соединяет спортивную драму, взросление и сильный визуальный стиль. Сериал держится на внутреннем конфликте героини, напряжённых шахматных партиях и атмосфере эпохи, поэтому его легко смотреть даже тем, кто не следит за шахматами.',
  poster: './assets/images/queens-gambit-poster.png',
  seasons: [
    {
      number: 1,
      episodes: [
        {
          number: 1,
          title: 'Дебюты',
          poster: 'https://storage.tebox.eu/posters/4b6478bf572c100edac8455b342b677e.jpg',
          description:
            'Оказавшись в приюте, 9-летняя Бет демонстрирует поразительный талант к шахматам и сталкивается с растущей зависимостью от выдаваемых детям транквилизаторов.',
        },
        {
          number: 2,
          title: 'Размены',
          poster: 'https://storage.tebox.eu/posters/be8f82b7a89fc9e830acce201c7cc7d1.jpg',
          description: 'Бет продолжает совершенствоваться в шахматах, пока её жизнь меняется после усыновления.',
        },
        {
          number: 3,
          title: 'Сдвоенные пешки',
          poster: 'https://storage.tebox.eu/posters/ea56cd748adc05cfa4a1a574bd57e004.jpg',
          description: 'Сдвоенные пешки решают судьбу — Бет сталкивается с новыми соперниками.',
        },
        {
          number: 4,
          title: 'Миттельшпиль',
          poster: 'https://storage.tebox.eu/posters/d5b1acb10c18524d16faa29b0b04382f.jpg',
          description: 'Бет готовится к важному турниру.',
        },
      ],
    },
  ],
  episodesPage: {
    seriesName: 'Ход королевы',
    episodes: [
      {
        id: 'cd9dd266',
        season: 1,
        episode: 1,
        name: 'Эпизод где Моника берёт новую соседку',
        description:
          'Оказавшись в приюте, 9-летняя Бет демонстрирует поразительный талант к шахматам и сталкивается с растущей зависимостью от выдаваемых детям транквилизаторов.',
        previewUrl: 'https://storage.tebox.eu/posters/4b6478bf572c100edac8455b342b677e.jpg',
      },
      {
        id: '5225b35d',
        season: 1,
        episode: 2,
        name: 'Размены',
        description:
          'В подростковом возрасте Бет неожиданно погружается в новую жизнь в пригороде, наблюдает за жизнью своей приёмной семьи и учится русскому языку.',
        previewUrl: 'https://storage.tebox.eu/posters/be8f82b7a89fc9e830acce201c7cc7d1.jpg',
      },
      {
        id: '63759d0f',
        season: 1,
        episode: 3,
        name: 'Сдвоенные пешки решают судьбу',
        description:
          'В подростковом возрасте Бет неожиданно погружается в новую жизнь в пригороде, наблюдает за жизнью своей приёмной семьи и учится русскому языку.',
        previewUrl: 'https://storage.tebox.eu/posters/ea56cd748adc05cfa4a1a574bd57e004.jpg',
      },
      {
        id: '0208b755',
        season: 1,
        episode: 4,
        name: 'Миттельшпиль',
        description:
          'В подростковом возрасте Бет неожиданно погружается в новую жизнь в пригороде, наблюдает за жизнью своей приёмной семьи и учится русскому языку.',
        previewUrl: 'https://storage.tebox.eu/posters/087a05a38ceae3930ee0da1cb0817ce7.jpg',
      },
    ],
    watchSources: [
      { name: 'Первый Международный HD Premium', info: 'от 26.01', iconClass: 'btn-icon--hd', iconText: '1 HD' },
      { name: 'Комедия', info: 'от 26.01', iconClass: 'btn-icon--comedy', iconText: 'K' },
      { name: 'В наших подборках', info: null, iconClass: 'btn-icon--folder', iconText: '' },
    ],
  },
  actors: [
    {
      name: 'Аня Тейлор-Джой',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/196291435408a61ad45e9b3bb3a9fa7a.jpg',
    },
    {
      name: 'Мариэль Хеллер',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/91384fc49945fad83f313b0f1b478cb5.jpg',
    },
    {
      name: 'Моусес Ингрэм',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/23eebacba107e22c9ccea18689f3d4da.jpg',
    },
    {
      name: 'Айла Джонстон',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/9517ab0b0c43655934f1fc8b2340359a.jpg',
    },
    {
      name: 'Билл Кэмп',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/7026e48a0631574e77fa8d95e0dc5075.jpg',
    },
    {
      name: 'Гарри Меллинг',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/f3a8bced9e3cf494ee0cf9a37941b526.jpg',
    },
    {
      name: 'Томас Сэнгстер',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/4f98bee569eefcaed1bdd7d695851338.jpg',
    },
    {
      name: 'Джейкоб Форчун-Ллойд',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/ea05858cba95d40e64472efa3756d1d9.jpg',
    },
    {
      name: 'Мэттью Дэннис Льюис',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/02d4d15dd01fee78d748af0d2079fe4a.jpg',
    },
    {
      name: 'Рассел Льюис',
      role: 'Актер',
      photo: 'https://storage.tebox.eu/persons/374b3783e1337f841579c71f621de8ca.jpg',
    },
    {
      name: 'Скотт Фрэнк',
      role: 'Режиссер',
      photo: 'https://storage.tebox.eu/persons/442301b80d85335bd6bc21dbcc97c697.jpg',
    },
  ],
  similar: [
    {
      title: 'Дебюты',
      year: '2020',
      country: 'США',
      genres: ['драма', 'спорт'],
      rating: '8.3',
      poster: 'https://storage.tebox.eu/posters/4b6478bf572c100edac8455b342b677e.jpg',
    },
    {
      title: 'Размены',
      year: '2020',
      country: 'США',
      genres: ['драма', 'спорт'],
      rating: '8.3',
      poster: 'https://storage.tebox.eu/posters/be8f82b7a89fc9e830acce201c7cc7d1.jpg',
    },
    {
      title: 'Сдвоенные пешки',
      year: '2020',
      country: 'США',
      genres: ['драма', 'спорт'],
      rating: '8.3',
      poster: 'https://storage.tebox.eu/posters/ea56cd748adc05cfa4a1a574bd57e004.jpg',
    },
    {
      title: 'Миттельшпиль',
      year: '2020',
      country: 'США',
      genres: ['драма', 'спорт'],
      rating: '8.3',
      poster: 'https://storage.tebox.eu/posters/d5b1acb10c18524d16faa29b0b04382f.jpg',
    },
    {
      title: 'Ход королевы',
      year: '2020',
      country: 'США',
      genres: ['драма', 'спорт'],
      rating: '8.3',
      poster: './assets/images/queens-gambit-poster.png',
    },
  ],
};
