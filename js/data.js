const categories = {"gpu":["Видеокарты","GPU"],"cpu":["Процессоры","CPU"],"case":["Корпусы","CASE"],"ram":["Оперативная память","RAM"],"mb":["Материнские платы","MB"],"psu":["Блоки питания","PSU"],"ssd":["Накопители SSD","SSD"],"air":["Воздушное охлаждение","AIR"],"aio":["Водяное охлаждение","AIO"],"hdd":["Жёсткие диски","HDD"]};
const products = [
  {
    "id": "gpu-01",
    "category": "gpu",
    "name": "GeForce RTX 3060 GIGABYTE GAMING OC",
    "brand": "GIGABYTE",
    "price": 54999,
    "specs": [
      "12 ГБ GDDR6",
      "192 бит",
      "PCIe 4.0"
    ],
    "image": "images/gpu-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=GeForce%20RTX%203060%20GIGABYTE%20GAMING%20OC",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "GIGABYTE",
        "Модель": "GeForce RTX 3060 GIGABYTE GAMING OC"
      },
      "Графический процессор": {
        "Разработчик GPU": "NVIDIA",
        "Графический процессор": "GeForce RTX 3060",
        "Микроархитектура": "Ampere",
        "Вычислительные ядра": "3584",
        "Трассировка лучей": "Да"
      },
      "Видеопамять": {
        "Объём видеопамяти": "12 ГБ",
        "Тип памяти": "GDDR6",
        "Разрядность шины": "192 бит"
      },
      "Подключение": {
        "Интерфейс подключения": "PCIe 4.0",
        "Типичная мощность GPU": "170 Вт"
      }
    }
  },
  {
    "id": "gpu-02",
    "category": "gpu",
    "name": "MSI GeForce RTX 4060 VENTUS 2X BLACK OC",
    "brand": "MSI",
    "price": 29999,
    "specs": [
      "8 ГБ GDDR6",
      "128 бит",
      "PCIe 4.0"
    ],
    "image": "images/gpu-02.webp",
    "source": "https://www.dns-shop.ru/product/characteristics/75db5ab00b1bed20/videokarta-msi-geforce-rtx-4060-ventus-2x-black-oc-geforce-rtx-4060-ventus-2x/",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "MSI",
        "Модель": "MSI GeForce RTX 4060 VENTUS 2X BLACK OC"
      },
      "Графический процессор": {
        "Разработчик GPU": "NVIDIA",
        "Графический процессор": "GeForce RTX 4060",
        "Микроархитектура": "Ada Lovelace",
        "Вычислительные ядра": "3072",
        "Трассировка лучей": "Да",
        "Базовая частота": "1830 МГц",
        "Частота Boost": "2505 МГц"
      },
      "Видеопамять": {
        "Объём видеопамяти": "8 ГБ",
        "Тип памяти": "GDDR6",
        "Разрядность шины": "128 бит"
      },
      "Подключение": {
        "Интерфейс подключения": "PCIe 4.0",
        "Типичная мощность GPU": "115 Вт"
      },
      "Вывод изображения": {
        "Видеоразъёмы": "3 × DisplayPort, HDMI"
      },
      "Охлаждение": {
        "Тип охлаждения": "Активное воздушное",
        "Количество вентиляторов": "2"
      }
    }
  },
  {
    "id": "gpu-03",
    "category": "gpu",
    "name": "Palit GeForce RTX 4060 Ti Dual",
    "brand": "Palit",
    "price": 44000,
    "specs": [
      "8 ГБ GDDR6",
      "128 бит",
      "PCIe 4.0"
    ],
    "image": "images/gpu-03.webp",
    "source": "https://www.dns-shop.ru/search/?q=Palit%20GeForce%20RTX%204060%20Ti%20Dual",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Palit",
        "Модель": "Palit GeForce RTX 4060 Ti Dual"
      },
      "Графический процессор": {
        "Разработчик GPU": "NVIDIA",
        "Графический процессор": "GeForce RTX 4060 Ti",
        "Микроархитектура": "Ada Lovelace",
        "Вычислительные ядра": "4352",
        "Трассировка лучей": "Да"
      },
      "Видеопамять": {
        "Объём видеопамяти": "8 ГБ",
        "Тип памяти": "GDDR6",
        "Разрядность шины": "128 бит"
      },
      "Подключение": {
        "Интерфейс подключения": "PCIe 4.0",
        "Типичная мощность GPU": "160 Вт"
      }
    }
  },
  {
    "id": "gpu-04",
    "category": "gpu",
    "name": "GIGABYTE GeForce RTX 4070 SUPER WINDFORCE OC",
    "brand": "GIGABYTE",
    "price": 135000,
    "specs": [
      "12 ГБ GDDR6X",
      "192 бит",
      "PCIe 4.0"
    ],
    "image": "images/gpu-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=GIGABYTE%20GeForce%20RTX%204070%20SUPER%20WINDFORCE%20OC",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "GIGABYTE",
        "Модель": "GIGABYTE GeForce RTX 4070 SUPER WINDFORCE OC"
      },
      "Графический процессор": {
        "Разработчик GPU": "NVIDIA",
        "Графический процессор": "GeForce RTX 4070 SUPER",
        "Микроархитектура": "Ada Lovelace",
        "Вычислительные ядра": "7168",
        "Трассировка лучей": "Да"
      },
      "Видеопамять": {
        "Объём видеопамяти": "12 ГБ",
        "Тип памяти": "GDDR6X",
        "Разрядность шины": "192 бит"
      },
      "Подключение": {
        "Интерфейс подключения": "PCIe 4.0",
        "Типичная мощность GPU": "220 Вт"
      }
    }
  },
  {
    "id": "gpu-05",
    "category": "gpu",
    "name": "MSI GeForce RTX 5070 VENTUS 2X OC",
    "brand": "MSI",
    "price": 139900,
    "specs": [
      "12 ГБ GDDR7",
      "192 бит",
      "PCIe 5.0"
    ],
    "image": "images/gpu-05.webp",
    "source": "https://www.dns-shop.ru/search/?q=MSI%20GeForce%20RTX%205070%20VENTUS%202X%20OC",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "MSI",
        "Модель": "MSI GeForce RTX 5070 VENTUS 2X OC"
      },
      "Графический процессор": {
        "Разработчик GPU": "NVIDIA",
        "Графический процессор": "GeForce RTX 5070",
        "Микроархитектура": "Blackwell",
        "Вычислительные ядра": "6144",
        "Трассировка лучей": "Да"
      },
      "Видеопамять": {
        "Объём видеопамяти": "12 ГБ",
        "Тип памяти": "GDDR7",
        "Разрядность шины": "192 бит"
      },
      "Подключение": {
        "Интерфейс подключения": "PCIe 5.0",
        "Типичная мощность GPU": "250 Вт"
      }
    }
  },
  {
    "id": "gpu-06",
    "category": "gpu",
    "name": "Palit GeForce RTX 5080 GamingPro",
    "brand": "Palit",
    "price": 269999,
    "specs": [
      "16 ГБ GDDR7",
      "256 бит",
      "PCIe 5.0"
    ],
    "image": "images/gpu-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=Palit%20GeForce%20RTX%205080%20GamingPro",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Palit",
        "Модель": "Palit GeForce RTX 5080 GamingPro"
      },
      "Графический процессор": {
        "Разработчик GPU": "NVIDIA",
        "Графический процессор": "GeForce RTX 5080",
        "Микроархитектура": "Blackwell",
        "Вычислительные ядра": "10752",
        "Трассировка лучей": "Да"
      },
      "Видеопамять": {
        "Объём видеопамяти": "16 ГБ",
        "Тип памяти": "GDDR7",
        "Разрядность шины": "256 бит"
      },
      "Подключение": {
        "Интерфейс подключения": "PCIe 5.0",
        "Типичная мощность GPU": "360 Вт"
      }
    }
  },
  {
    "id": "cpu-01",
    "category": "cpu",
    "name": "Intel Core i7-13700KF",
    "brand": "Intel",
    "price": 29199,
    "specs": [
      "LGA1700",
      "16 ядер / 24 потока",
      "125 Вт"
    ],
    "image": "images/cpu-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=Intel%20Core%20i7-13700KF",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Intel",
        "Модель": "Intel Core i7-13700KF"
      },
      "Процессор": {
        "Сокет": "LGA1700",
        "Архитектура": "Raptor Lake",
        "Количество ядер": "16",
        "Количество потоков": "24",
        "Кэш L3": "30 МБ",
        "Базовая частота": "3.4 ГГц",
        "Максимальная частота": "5.4 ГГц",
        "Базовая мощность / TDP": "125 Вт",
        "Встроенная графика": "Нет"
      },
      "Оперативная память": {
        "Тип памяти": "DDR4 / DDR5"
      }
    }
  },
  {
    "id": "cpu-02",
    "category": "cpu",
    "name": "AMD Ryzen 7 5700X",
    "brand": "AMD",
    "price": 14999,
    "specs": [
      "AM4",
      "8 ядер / 16 потоков",
      "32 МБ L3"
    ],
    "image": "images/cpu-02.webp",
    "source": "https://www.dns-shop.ru/product/characteristics/96054164afeaed20/processor-amd-ryzen-7-5700x-oem/",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "AMD",
        "Модель": "AMD Ryzen 7 5700X"
      },
      "Процессор": {
        "Сокет": "AM4",
        "Архитектура": "Zen 3",
        "Количество ядер": "8",
        "Количество потоков": "16",
        "Кэш L3": "32 МБ",
        "Базовая частота": "3.4 ГГц",
        "Максимальная частота": "4.6 ГГц",
        "Базовая мощность / TDP": "65 Вт",
        "Встроенная графика": "Нет",
        "Кэш L2": "4 МБ"
      },
      "Оперативная память": {
        "Тип памяти": "DDR4",
        "Максимальная скорость памяти": "3200 МТ/с"
      }
    }
  },
  {
    "id": "cpu-03",
    "category": "cpu",
    "name": "Intel Core i9-14900KF",
    "brand": "Intel",
    "price": 45299,
    "specs": [
      "LGA1700",
      "24 ядра / 32 потока",
      "36 МБ L3"
    ],
    "image": "images/cpu-03.webp",
    "source": "https://www.dns-shop.ru/product/characteristics/011cda247238ed20/processor-intel-core-i9-14900kf-oem/",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Intel",
        "Модель": "Intel Core i9-14900KF"
      },
      "Процессор": {
        "Сокет": "LGA1700",
        "Архитектура": "Raptor Lake Refresh",
        "Количество ядер": "24",
        "Количество потоков": "32",
        "Кэш L3": "36 МБ",
        "Базовая частота": "3.2 ГГц",
        "Максимальная частота": "6 ГГц",
        "Базовая мощность / TDP": "125 Вт",
        "Встроенная графика": "Нет",
        "Производительные ядра": "8",
        "Энергоэффективные ядра": "16",
        "Максимальная турбомощность": "253 Вт",
        "Кулер в комплекте": "Нет"
      },
      "Оперативная память": {
        "Тип памяти": "DDR4 / DDR5"
      }
    }
  },
  {
    "id": "cpu-04",
    "category": "cpu",
    "name": "AMD Ryzen 7 7800X3D",
    "brand": "AMD",
    "price": 27999,
    "specs": [
      "AM5",
      "8 ядер / 16 потоков",
      "96 МБ L3"
    ],
    "image": "images/cpu-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=AMD%20Ryzen%207%207800X3D",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "AMD",
        "Модель": "AMD Ryzen 7 7800X3D"
      },
      "Процессор": {
        "Сокет": "AM5",
        "Архитектура": "Zen 4",
        "Количество ядер": "8",
        "Количество потоков": "16",
        "Кэш L3": "96 МБ",
        "Базовая частота": "4.2 ГГц",
        "Максимальная частота": "5 ГГц",
        "Базовая мощность / TDP": "120 Вт",
        "Встроенная графика": "Да"
      },
      "Оперативная память": {
        "Тип памяти": "DDR5"
      }
    }
  },
  {
    "id": "cpu-05",
    "category": "cpu",
    "name": "AMD Ryzen 7 9800X3D",
    "brand": "AMD",
    "price": 41299,
    "specs": [
      "AM5",
      "8 ядер / 16 потоков",
      "120 Вт"
    ],
    "image": "images/cpu-05.webp",
    "source": "https://www.dns-shop.ru/search/?q=AMD%20Ryzen%207%209800X3D",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "AMD",
        "Модель": "AMD Ryzen 7 9800X3D"
      },
      "Процессор": {
        "Сокет": "AM5",
        "Архитектура": "Zen 5",
        "Количество ядер": "8",
        "Количество потоков": "16",
        "Кэш L3": "96 МБ",
        "Базовая частота": "4.7 ГГц",
        "Максимальная частота": "5.2 ГГц",
        "Базовая мощность / TDP": "120 Вт",
        "Встроенная графика": "Да"
      },
      "Оперативная память": {
        "Тип памяти": "DDR5"
      }
    }
  },
  {
    "id": "cpu-06",
    "category": "cpu",
    "name": "AMD Ryzen 9 9950X3D",
    "brand": "AMD",
    "price": 64999,
    "specs": [
      "AM5",
      "16 ядер / 32 потока",
      "170 Вт"
    ],
    "image": "images/cpu-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=AMD%20Ryzen%209%209950X3D",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "AMD",
        "Модель": "AMD Ryzen 9 9950X3D"
      },
      "Процессор": {
        "Сокет": "AM5",
        "Архитектура": "Zen 5",
        "Количество ядер": "16",
        "Количество потоков": "32",
        "Кэш L3": "128 МБ",
        "Базовая частота": "4.3 ГГц",
        "Максимальная частота": "5.7 ГГц",
        "Базовая мощность / TDP": "170 Вт",
        "Встроенная графика": "Да"
      },
      "Оперативная память": {
        "Тип памяти": "DDR5"
      }
    }
  },
  {
    "id": "case-01",
    "category": "case",
    "name": "DeepCool CH360",
    "brand": "DeepCool",
    "price": 4799,
    "specs": [
      "Micro-ATX",
      "Сетчатая панель",
      "Закалённое стекло"
    ],
    "image": "images/case-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=DeepCool%20CH360",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "DeepCool",
        "Модель": "DeepCool CH360"
      },
      "Корпус": {
        "Формат материнской платы": "Micro-ATX",
        "Тип корпуса": "Mini Tower",
        "Передняя панель": "Сетчатая",
        "Боковая панель": "Закалённое стекло"
      }
    }
  },
  {
    "id": "case-02",
    "category": "case",
    "name": "DeepCool CH560",
    "brand": "DeepCool",
    "price": 8499,
    "specs": [
      "ATX",
      "Сетчатая панель",
      "Закалённое стекло"
    ],
    "image": "images/case-02.webp",
    "source": "https://www.dns-shop.ru/search/?q=DeepCool%20CH560",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "DeepCool",
        "Модель": "DeepCool CH560"
      },
      "Корпус": {
        "Формат материнской платы": "ATX",
        "Тип корпуса": "Mid Tower",
        "Передняя панель": "Сетчатая",
        "Боковая панель": "Закалённое стекло"
      }
    }
  },
  {
    "id": "case-03",
    "category": "case",
    "name": "Montech AIR 903 MAX",
    "brand": "Montech",
    "price": 9299,
    "specs": [
      "ATX",
      "4 вентилятора",
      "Сетчатая панель"
    ],
    "image": "images/case-03.webp",
    "source": "https://www.dns-shop.ru/search/?q=Montech%20AIR%20903%20MAX",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Montech",
        "Модель": "Montech AIR 903 MAX"
      },
      "Корпус": {
        "Формат материнской платы": "ATX",
        "Тип корпуса": "Mid Tower",
        "Передняя панель": "Сетчатая",
        "Боковая панель": "Закалённое стекло"
      }
    }
  },
  {
    "id": "case-04",
    "category": "case",
    "name": "NZXT H5 Flow",
    "brand": "NZXT",
    "price": 15399,
    "specs": [
      "ATX",
      "Mid Tower",
      "Сетчатая панель"
    ],
    "image": "images/case-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=NZXT%20H5%20Flow",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "NZXT",
        "Модель": "NZXT H5 Flow"
      },
      "Корпус": {
        "Формат материнской платы": "ATX",
        "Тип корпуса": "Mid Tower",
        "Передняя панель": "Сетчатая",
        "Боковая панель": "Закалённое стекло"
      }
    }
  },
  {
    "id": "case-05",
    "category": "case",
    "name": "Lian Li LANCOOL 216",
    "brand": "Lian Li",
    "price": 9799,
    "specs": [
      "ATX",
      "Mid Tower",
      "Сетчатая панель"
    ],
    "image": "images/case-05.webp",
    "source": "https://www.dns-shop.ru/search/?q=Lian%20Li%20LANCOOL%20216",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Lian Li",
        "Модель": "Lian Li LANCOOL 216"
      },
      "Корпус": {
        "Формат материнской платы": "ATX",
        "Тип корпуса": "Mid Tower",
        "Передняя панель": "Сетчатая",
        "Боковая панель": "Закалённое стекло"
      }
    }
  },
  {
    "id": "case-06",
    "category": "case",
    "name": "Corsair 4000D Airflow",
    "brand": "Corsair",
    "price": 18499,
    "specs": [
      "ATX",
      "Mid Tower",
      "Закалённое стекло"
    ],
    "image": "images/case-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=Corsair%204000D%20Airflow",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Corsair",
        "Модель": "Corsair 4000D Airflow"
      },
      "Корпус": {
        "Формат материнской платы": "ATX",
        "Тип корпуса": "Mid Tower",
        "Передняя панель": "Сетчатая",
        "Боковая панель": "Закалённое стекло"
      }
    }
  },
  {
    "id": "ram-01",
    "category": "ram",
    "name": "Kingston FURY Beast 16 ГБ DDR4-3200",
    "brand": "Kingston",
    "price": 20799,
    "specs": [
      "2 × 8 ГБ",
      "DDR4",
      "3200 МТ/с"
    ],
    "image": "images/ram-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=Kingston%20FURY%20Beast%2016%20%D0%93%D0%91%20DDR4-3200",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Kingston",
        "Модель": "Kingston FURY Beast 16 ГБ DDR4-3200"
      },
      "Память": {
        "Объём комплекта": "16 ГБ",
        "Комплект модулей": "2 × 8 ГБ",
        "Тип памяти": "DDR4",
        "Частота": "3200 МТ/с",
        "Форм-фактор": "DIMM"
      }
    }
  },
  {
    "id": "ram-02",
    "category": "ram",
    "name": "Kingston FURY Beast 32 ГБ DDR4-3200",
    "brand": "Kingston",
    "price": 36799,
    "specs": [
      "2 × 16 ГБ",
      "DDR4",
      "3200 МТ/с"
    ],
    "image": "images/ram-02.webp",
    "source": "https://www.dns-shop.ru/search/?q=Kingston%20FURY%20Beast%2032%20%D0%93%D0%91%20DDR4-3200",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Kingston",
        "Модель": "Kingston FURY Beast 32 ГБ DDR4-3200"
      },
      "Память": {
        "Объём комплекта": "32 ГБ",
        "Комплект модулей": "2 × 16 ГБ",
        "Тип памяти": "DDR4",
        "Частота": "3200 МТ/с",
        "Форм-фактор": "DIMM"
      }
    }
  },
  {
    "id": "ram-03",
    "category": "ram",
    "name": "ADATA XPG Lancer Blade 32 ГБ DDR5-6000",
    "brand": "ADATA",
    "price": 63499,
    "specs": [
      "2 × 16 ГБ",
      "DDR5",
      "6000 МТ/с"
    ],
    "image": "images/ram-03.webp",
    "source": "https://www.dns-shop.ru/search/?q=ADATA%20XPG%20Lancer%20Blade%2032%20%D0%93%D0%91%20DDR5-6000",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "ADATA",
        "Модель": "ADATA XPG Lancer Blade 32 ГБ DDR5-6000"
      },
      "Память": {
        "Объём комплекта": "32 ГБ",
        "Комплект модулей": "2 × 16 ГБ",
        "Тип памяти": "DDR5",
        "Частота": "6000 МТ/с",
        "Форм-фактор": "DIMM"
      }
    }
  },
  {
    "id": "ram-04",
    "category": "ram",
    "name": "G.Skill Flare X5 32 ГБ DDR5-6000",
    "brand": "G.Skill",
    "price": 78999,
    "specs": [
      "2 × 16 ГБ",
      "DDR5",
      "AMD EXPO"
    ],
    "image": "images/ram-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=G.Skill%20Flare%20X5%2032%20%D0%93%D0%91%20DDR5-6000",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "G.Skill",
        "Модель": "G.Skill Flare X5 32 ГБ DDR5-6000"
      },
      "Память": {
        "Объём комплекта": "32 ГБ",
        "Комплект модулей": "2 × 16 ГБ",
        "Тип памяти": "DDR5",
        "Частота": "6000 МТ/с",
        "Форм-фактор": "DIMM"
      }
    }
  },
  {
    "id": "ram-05",
    "category": "ram",
    "name": "Corsair Vengeance 32 ГБ DDR5-6000",
    "brand": "Corsair",
    "price": 54999,
    "specs": [
      "2 × 16 ГБ",
      "DDR5",
      "6000 МТ/с"
    ],
    "image": "images/ram-05.webp",
    "source": "https://www.dns-shop.ru/search/?q=Corsair%20Vengeance%2032%20%D0%93%D0%91%20DDR5-6000",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Corsair",
        "Модель": "Corsair Vengeance 32 ГБ DDR5-6000"
      },
      "Память": {
        "Объём комплекта": "32 ГБ",
        "Комплект модулей": "2 × 16 ГБ",
        "Тип памяти": "DDR5",
        "Частота": "6000 МТ/с",
        "Форм-фактор": "DIMM"
      }
    }
  },
  {
    "id": "ram-06",
    "category": "ram",
    "name": "Kingston FURY Beast 64 ГБ DDR5-6000",
    "brand": "Kingston",
    "price": 139999,
    "specs": [
      "2 × 32 ГБ",
      "DDR5",
      "6000 МТ/с"
    ],
    "image": "images/ram-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=Kingston%20FURY%20Beast%2064%20%D0%93%D0%91%20DDR5-6000",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Kingston",
        "Модель": "Kingston FURY Beast 64 ГБ DDR5-6000"
      },
      "Память": {
        "Объём комплекта": "64 ГБ",
        "Комплект модулей": "2 × 32 ГБ",
        "Тип памяти": "DDR5",
        "Частота": "6000 МТ/с",
        "Форм-фактор": "DIMM"
      }
    }
  },
  {
    "id": "mb-01",
    "category": "mb",
    "name": "MSI B550-A PRO",
    "brand": "MSI",
    "price": 10999,
    "specs": [
      "AM4",
      "B550",
      "ATX"
    ],
    "image": "images/mb-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=MSI%20B550-A%20PRO",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "MSI",
        "Модель": "MSI B550-A PRO"
      },
      "Платформа": {
        "Сокет": "AM4",
        "Чипсет": "B550",
        "Форм-фактор": "ATX",
        "Тип памяти": "DDR4",
        "Слотов памяти": "4",
        "Wi-Fi": "Нет"
      }
    }
  },
  {
    "id": "mb-02",
    "category": "mb",
    "name": "GIGABYTE B550M AORUS ELITE",
    "brand": "GIGABYTE",
    "price": 10499,
    "specs": [
      "AM4",
      "B550",
      "Micro-ATX"
    ],
    "image": "images/mb-02.webp",
    "source": "https://www.dns-shop.ru/search/?q=GIGABYTE%20B550M%20AORUS%20ELITE",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "GIGABYTE",
        "Модель": "GIGABYTE B550M AORUS ELITE"
      },
      "Платформа": {
        "Сокет": "AM4",
        "Чипсет": "B550",
        "Форм-фактор": "Micro-ATX",
        "Тип памяти": "DDR4",
        "Слотов памяти": "4",
        "Wi-Fi": "Нет"
      }
    }
  },
  {
    "id": "mb-03",
    "category": "mb",
    "name": "ASRock B650M Pro RS WiFi",
    "brand": "ASRock",
    "price": 14499,
    "specs": [
      "AM5",
      "B650",
      "Micro-ATX"
    ],
    "image": "images/mb-03.webp",
    "source": "https://www.dns-shop.ru/search/?q=ASRock%20B650M%20Pro%20RS%20WiFi",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "ASRock",
        "Модель": "ASRock B650M Pro RS WiFi"
      },
      "Платформа": {
        "Сокет": "AM5",
        "Чипсет": "B650",
        "Форм-фактор": "Micro-ATX",
        "Тип памяти": "DDR5",
        "Слотов памяти": "4",
        "Wi-Fi": "Да"
      }
    }
  },
  {
    "id": "mb-04",
    "category": "mb",
    "name": "MSI MAG B650 TOMAHAWK WIFI",
    "brand": "MSI",
    "price": 21199,
    "specs": [
      "AM5",
      "B650",
      "ATX"
    ],
    "image": "images/mb-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=MSI%20MAG%20B650%20TOMAHAWK%20WIFI",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "MSI",
        "Модель": "MSI MAG B650 TOMAHAWK WIFI"
      },
      "Платформа": {
        "Сокет": "AM5",
        "Чипсет": "B650",
        "Форм-фактор": "ATX",
        "Тип памяти": "DDR5",
        "Слотов памяти": "4",
        "Wi-Fi": "Да"
      }
    }
  },
  {
    "id": "mb-05",
    "category": "mb",
    "name": "ASUS TUF GAMING B650M-PLUS WIFI",
    "brand": "ASUS",
    "price": 19999,
    "specs": [
      "AM5",
      "B650",
      "Micro-ATX"
    ],
    "image": "images/mb-05.webp",
    "source": "https://www.dns-shop.ru/search/?q=ASUS%20TUF%20GAMING%20B650M-PLUS%20WIFI",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "ASUS",
        "Модель": "ASUS TUF GAMING B650M-PLUS WIFI"
      },
      "Платформа": {
        "Сокет": "AM5",
        "Чипсет": "B650",
        "Форм-фактор": "Micro-ATX",
        "Тип памяти": "DDR5",
        "Слотов памяти": "4",
        "Wi-Fi": "Да"
      }
    }
  },
  {
    "id": "mb-06",
    "category": "mb",
    "name": "GIGABYTE X870E AORUS ELITE WIFI7",
    "brand": "GIGABYTE",
    "price": 29599,
    "specs": [
      "AM5",
      "X870E",
      "ATX"
    ],
    "image": "images/mb-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=GIGABYTE%20X870E%20AORUS%20ELITE%20WIFI7",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "GIGABYTE",
        "Модель": "GIGABYTE X870E AORUS ELITE WIFI7"
      },
      "Платформа": {
        "Сокет": "AM5",
        "Чипсет": "X870E",
        "Форм-фактор": "ATX",
        "Тип памяти": "DDR5",
        "Слотов памяти": "4",
        "Wi-Fi": "Да"
      }
    }
  },
  {
    "id": "psu-01",
    "category": "psu",
    "name": "DeepCool PK650D",
    "brand": "DeepCool",
    "price": 4599,
    "specs": [
      "650 Вт",
      "80 PLUS Bronze",
      "ATX"
    ],
    "image": "images/psu-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=DeepCool%20PK650D",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "DeepCool",
        "Модель": "DeepCool PK650D"
      },
      "Питание": {
        "Мощность": "650 Вт",
        "Сертификат эффективности": "80 PLUS Bronze",
        "Форм-фактор": "ATX",
        "Модульные кабели": "Нет"
      }
    }
  },
  {
    "id": "psu-02",
    "category": "psu",
    "name": "MSI MAG A650BN",
    "brand": "MSI",
    "price": 4999,
    "specs": [
      "650 Вт",
      "80 PLUS Bronze",
      "ATX"
    ],
    "image": "images/psu-02.webp",
    "source": "https://www.dns-shop.ru/search/?q=MSI%20MAG%20A650BN",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "MSI",
        "Модель": "MSI MAG A650BN"
      },
      "Питание": {
        "Мощность": "650 Вт",
        "Сертификат эффективности": "80 PLUS Bronze",
        "Форм-фактор": "ATX",
        "Модульные кабели": "Нет"
      }
    }
  },
  {
    "id": "psu-03",
    "category": "psu",
    "name": "DeepCool PQ750M",
    "brand": "DeepCool",
    "price": 4699,
    "specs": [
      "750 Вт",
      "80 PLUS Gold",
      "Модульный"
    ],
    "image": "images/psu-03.webp",
    "source": "https://www.dns-shop.ru/search/?q=DeepCool%20PQ750M",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "DeepCool",
        "Модель": "DeepCool PQ750M"
      },
      "Питание": {
        "Мощность": "750 Вт",
        "Сертификат эффективности": "80 PLUS Gold",
        "Форм-фактор": "ATX",
        "Модульные кабели": "Да"
      }
    }
  },
  {
    "id": "psu-04",
    "category": "psu",
    "name": "Corsair RM850e",
    "brand": "Corsair",
    "price": 18499,
    "specs": [
      "850 Вт",
      "80 PLUS Gold",
      "Модульный"
    ],
    "image": "images/psu-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=Corsair%20RM850e",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Corsair",
        "Модель": "Corsair RM850e"
      },
      "Питание": {
        "Мощность": "850 Вт",
        "Сертификат эффективности": "80 PLUS Gold",
        "Форм-фактор": "ATX",
        "Модульные кабели": "Да"
      }
    }
  },
  {
    "id": "psu-05",
    "category": "psu",
    "name": "be quiet! Pure Power 12 M 850W",
    "brand": "be quiet!",
    "price": 3199,
    "specs": [
      "850 Вт",
      "80 PLUS Gold",
      "Модульный"
    ],
    "image": "images/psu-05.webp",
    "source": "https://www.dns-shop.ru/search/?q=be%20quiet%21%20Pure%20Power%2012%20M%20850W",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "be quiet!",
        "Модель": "be quiet! Pure Power 12 M 850W"
      },
      "Питание": {
        "Мощность": "850 Вт",
        "Сертификат эффективности": "80 PLUS Gold",
        "Форм-фактор": "ATX",
        "Модульные кабели": "Да"
      }
    }
  },
  {
    "id": "psu-06",
    "category": "psu",
    "name": "Seasonic FOCUS GX-1000",
    "brand": "Seasonic",
    "price": 18899,
    "specs": [
      "1000 Вт",
      "80 PLUS Gold",
      "Модульный"
    ],
    "image": "images/psu-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=Seasonic%20FOCUS%20GX-1000",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Seasonic",
        "Модель": "Seasonic FOCUS GX-1000"
      },
      "Питание": {
        "Мощность": "1000 Вт",
        "Сертификат эффективности": "80 PLUS Gold",
        "Форм-фактор": "ATX",
        "Модульные кабели": "Да"
      }
    }
  },
  {
    "id": "ssd-01",
    "category": "ssd",
    "name": "Kingston NV3 1 ТБ",
    "brand": "Kingston",
    "price": 14999,
    "specs": [
      "1 ТБ",
      "6000 МБ/с чтение",
      "4000 МБ/с запись"
    ],
    "image": "images/ssd-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=Kingston%20NV3%201%20%D0%A2%D0%91",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Kingston",
        "Модель": "Kingston NV3 1 ТБ"
      },
      "Накопитель": {
        "Объём": "1 ТБ",
        "Форм-фактор": "M.2 2280",
        "Интерфейс": "PCIe 4.0",
        "Протокол": "NVMe"
      },
      "Скорость": {
        "Скорость чтения": "6000 МБ/с",
        "Скорость записи": "4000 МБ/с"
      },
      "Ресурс": {
        "Ресурс записи (TBW)": "320 ТБ"
      }
    }
  },
  {
    "id": "ssd-02",
    "category": "ssd",
    "name": "Samsung 980 1 ТБ",
    "brand": "Samsung",
    "price": 25499,
    "specs": [
      "1 ТБ",
      "3500 МБ/с чтение",
      "3000 МБ/с запись"
    ],
    "image": "images/ssd-02.webp",
    "source": "https://www.dns-shop.ru/search/?q=Samsung%20980%201%20%D0%A2%D0%91",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Samsung",
        "Модель": "Samsung 980 1 ТБ"
      },
      "Накопитель": {
        "Объём": "1 ТБ",
        "Форм-фактор": "M.2 2280",
        "Интерфейс": "PCIe 3.0",
        "Протокол": "NVMe"
      },
      "Скорость": {
        "Скорость чтения": "3500 МБ/с",
        "Скорость записи": "3000 МБ/с"
      },
      "Ресурс": {
        "Ресурс записи (TBW)": "600 ТБ"
      }
    }
  },
  {
    "id": "ssd-03",
    "category": "ssd",
    "name": "Kingston KC3000 1 ТБ",
    "brand": "Kingston",
    "price": 24199,
    "specs": [
      "1024 ГБ",
      "7000 МБ/с чтение",
      "6000 МБ/с запись"
    ],
    "image": "images/ssd-03.webp",
    "source": "https://www.dns-shop.ru/search/?q=Kingston%20KC3000%201%20%D0%A2%D0%91",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Kingston",
        "Модель": "Kingston KC3000 1 ТБ"
      },
      "Накопитель": {
        "Объём": "1024 ГБ",
        "Форм-фактор": "M.2 2280",
        "Интерфейс": "PCIe 4.0",
        "Протокол": "NVMe"
      },
      "Скорость": {
        "Скорость чтения": "7000 МБ/с",
        "Скорость записи": "6000 МБ/с"
      },
      "Ресурс": {
        "Ресурс записи (TBW)": "800 ТБ"
      }
    }
  },
  {
    "id": "ssd-04",
    "category": "ssd",
    "name": "Samsung 990 PRO 2 ТБ",
    "brand": "Samsung",
    "price": 39999,
    "specs": [
      "2 ТБ",
      "7450 МБ/с чтение",
      "6900 МБ/с запись"
    ],
    "image": "images/ssd-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=Samsung%20990%20PRO%202%20%D0%A2%D0%91",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Samsung",
        "Модель": "Samsung 990 PRO 2 ТБ"
      },
      "Накопитель": {
        "Объём": "2 ТБ",
        "Форм-фактор": "M.2 2280",
        "Интерфейс": "PCIe 4.0",
        "Протокол": "NVMe"
      },
      "Скорость": {
        "Скорость чтения": "7450 МБ/с",
        "Скорость записи": "6900 МБ/с"
      },
      "Ресурс": {
        "Ресурс записи (TBW)": "1200 ТБ"
      }
    }
  },
  {
    "id": "ssd-05",
    "category": "ssd",
    "name": "WD Black SN850X 2 ТБ",
    "brand": "WD",
    "price": 45299,
    "specs": [
      "2 ТБ",
      "7300 МБ/с чтение",
      "6600 МБ/с запись"
    ],
    "image": "images/ssd-05.webp",
    "source": "https://www.dns-shop.ru/search/?q=WD%20Black%20SN850X%202%20%D0%A2%D0%91",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "WD",
        "Модель": "WD Black SN850X 2 ТБ"
      },
      "Накопитель": {
        "Объём": "2 ТБ",
        "Форм-фактор": "M.2 2280",
        "Интерфейс": "PCIe 4.0",
        "Протокол": "NVMe",
        "Радиатор": "Есть"
      },
      "Скорость": {
        "Скорость чтения": "7300 МБ/с",
        "Скорость записи": "6600 МБ/с"
      },
      "Ресурс": {
        "Ресурс записи (TBW)": "1200 ТБ"
      }
    }
  },
  {
    "id": "ssd-06",
    "category": "ssd",
    "name": "Crucial T700 2 ТБ",
    "brand": "Crucial",
    "price": 41299,
    "specs": [
      "2 ТБ",
      "12400 МБ/с чтение",
      "11800 МБ/с запись"
    ],
    "image": "images/ssd-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=Crucial%20T700%202%20%D0%A2%D0%91",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Crucial",
        "Модель": "Crucial T700 2 ТБ"
      },
      "Накопитель": {
        "Объём": "2 ТБ",
        "Форм-фактор": "M.2 2280",
        "Интерфейс": "PCIe 5.0",
        "Протокол": "NVMe",
        "Радиатор": "Есть"
      },
      "Скорость": {
        "Скорость чтения": "12400 МБ/с",
        "Скорость записи": "11800 МБ/с"
      },
      "Ресурс": {
        "Ресурс записи (TBW)": "1200 ТБ"
      }
    }
  },
  {
    "id": "air-01",
    "category": "air",
    "name": "DeepCool AG400",
    "brand": "DeepCool",
    "price": 1699,
    "specs": [
      "120 мм",
      "4 тепловые трубки",
      "Башенный"
    ],
    "image": "images/air-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=DeepCool%20AG400",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "DeepCool",
        "Модель": "DeepCool AG400"
      },
      "Охлаждение": {
        "Тип": "Воздушное",
        "Тепловые трубки": "4 тепловые трубки",
        "Конструкция": "Одна башня",
        "Вентиляторы": "1 × 120 мм"
      }
    }
  },
  {
    "id": "air-02",
    "category": "air",
    "name": "DeepCool AK400",
    "brand": "DeepCool",
    "price": 2050,
    "specs": [
      "120 мм",
      "4 тепловые трубки",
      "Башенный"
    ],
    "image": "images/air-02.webp",
    "source": "https://www.dns-shop.ru/search/?q=DeepCool%20AK400",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "DeepCool",
        "Модель": "DeepCool AK400"
      },
      "Охлаждение": {
        "Тип": "Воздушное",
        "Тепловые трубки": "4 тепловые трубки",
        "Конструкция": "Одна башня",
        "Вентиляторы": "1 × 120 мм"
      }
    }
  },
  {
    "id": "air-03",
    "category": "air",
    "name": "DeepCool AK620",
    "brand": "DeepCool",
    "price": 4899,
    "specs": [
      "2 × 120 мм",
      "6 тепловых трубок",
      "Две башни"
    ],
    "image": "images/air-03.webp",
    "source": "https://www.dns-shop.ru/search/?q=DeepCool%20AK620",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "DeepCool",
        "Модель": "DeepCool AK620"
      },
      "Охлаждение": {
        "Тип": "Воздушное",
        "Тепловые трубки": "6 тепловых трубок",
        "Конструкция": "Две башни",
        "Вентиляторы": "2 × 120 мм"
      }
    }
  },
  {
    "id": "air-04",
    "category": "air",
    "name": "Thermalright Peerless Assassin 120 SE",
    "brand": "Thermalright",
    "price": 3099,
    "specs": [
      "2 × 120 мм",
      "6 тепловых трубок",
      "Две башни"
    ],
    "image": "images/air-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=Thermalright%20Peerless%20Assassin%20120%20SE",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Thermalright",
        "Модель": "Thermalright Peerless Assassin 120 SE"
      },
      "Охлаждение": {
        "Тип": "Воздушное",
        "Тепловые трубки": "6 тепловых трубок",
        "Конструкция": "Две башни",
        "Вентиляторы": "2 × 120 мм"
      }
    }
  },
  {
    "id": "air-05",
    "category": "air",
    "name": "be quiet! Dark Rock Elite",
    "brand": "be quiet!",
    "price": 6499,
    "specs": [
      "2 × 135 мм",
      "7 тепловых трубок",
      "Две башни"
    ],
    "image": "images/air-05.webp",
    "source": "https://www.bequiet.com/en/cpucooler/4468",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "be quiet!",
        "Модель": "be quiet! Dark Rock Elite"
      },
      "Охлаждение": {
        "Тип": "Воздушное",
        "Тепловые трубки": "7 тепловых трубок",
        "Конструкция": "Две башни",
        "Вентиляторы": "2 × 135 мм",
        "Максимальная рассеиваемая мощность": "280 Вт",
        "Подсветка": "ARGB",
        "Управление": "PWM"
      }
    }
  },
  {
    "id": "air-06",
    "category": "air",
    "name": "Noctua NH-D15",
    "brand": "Noctua",
    "price": 3280,
    "specs": [
      "2 × 140 мм",
      "6 тепловых трубок",
      "Две башни"
    ],
    "image": "images/air-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=Noctua%20NH-D15",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Noctua",
        "Модель": "Noctua NH-D15"
      },
      "Охлаждение": {
        "Тип": "Воздушное",
        "Тепловые трубки": "6 тепловых трубок",
        "Конструкция": "Две башни",
        "Вентиляторы": "2 × 140 мм"
      }
    }
  },
  {
    "id": "aio-01",
    "category": "aio",
    "name": "DeepCool LE520",
    "brand": "DeepCool",
    "price": 3299,
    "specs": [
      "240 мм",
      "2 × 120 мм",
      "ARGB"
    ],
    "image": "images/aio-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=DeepCool%20LE520",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "DeepCool",
        "Модель": "DeepCool LE520"
      },
      "Охлаждение": {
        "Тип": "Жидкостное",
        "Размер радиатора": "240 мм",
        "Вентиляторы": "2 × 120 мм",
        "Особенности": "ARGB"
      }
    }
  },
  {
    "id": "aio-02",
    "category": "aio",
    "name": "DeepCool LE720",
    "brand": "DeepCool",
    "price": 13195,
    "specs": [
      "360 мм",
      "3 × 120 мм",
      "ARGB"
    ],
    "image": "images/aio-02.webp",
    "source": "https://www.dns-shop.ru/search/?q=DeepCool%20LE720",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "DeepCool",
        "Модель": "DeepCool LE720"
      },
      "Охлаждение": {
        "Тип": "Жидкостное",
        "Размер радиатора": "360 мм",
        "Вентиляторы": "3 × 120 мм",
        "Особенности": "ARGB"
      }
    }
  },
  {
    "id": "aio-03",
    "category": "aio",
    "name": "Arctic Liquid Freezer III 240",
    "brand": "Arctic",
    "price": 8199,
    "specs": [
      "240 мм",
      "2 × 120 мм",
      "PWM"
    ],
    "image": "images/aio-03.webp",
    "source": "https://www.dns-shop.ru/search/?q=Arctic%20Liquid%20Freezer%20III%20240",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Arctic",
        "Модель": "Arctic Liquid Freezer III 240"
      },
      "Охлаждение": {
        "Тип": "Жидкостное",
        "Размер радиатора": "240 мм",
        "Вентиляторы": "2 × 120 мм",
        "Особенности": "PWM"
      }
    }
  },
  {
    "id": "aio-04",
    "category": "aio",
    "name": "Arctic Liquid Freezer III 360",
    "brand": "Arctic",
    "price": 8699,
    "specs": [
      "360 мм",
      "3 × 120 мм",
      "PWM"
    ],
    "image": "images/aio-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=Arctic%20Liquid%20Freezer%20III%20360",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Arctic",
        "Модель": "Arctic Liquid Freezer III 360"
      },
      "Охлаждение": {
        "Тип": "Жидкостное",
        "Размер радиатора": "360 мм",
        "Вентиляторы": "3 × 120 мм",
        "Особенности": "PWM"
      }
    }
  },
  {
    "id": "aio-05",
    "category": "aio",
    "name": "NZXT Kraken 240",
    "brand": "NZXT",
    "price": 18499,
    "specs": [
      "240 мм",
      "2 × 120 мм",
      "LCD"
    ],
    "image": "images/aio-05.webp",
    "source": "https://www.dns-shop.ru/search/?q=NZXT%20Kraken%20240",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "NZXT",
        "Модель": "NZXT Kraken 240"
      },
      "Охлаждение": {
        "Тип": "Жидкостное",
        "Размер радиатора": "240 мм",
        "Вентиляторы": "2 × 120 мм",
        "Особенности": "LCD"
      }
    }
  },
  {
    "id": "aio-06",
    "category": "aio",
    "name": "Corsair iCUE H150i Elite CAPELLIX XT",
    "brand": "Corsair",
    "price": 20999,
    "specs": [
      "360 мм",
      "3 × 120 мм",
      "RGB"
    ],
    "image": "images/aio-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=Corsair%20iCUE%20H150i%20Elite%20CAPELLIX%20XT",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Corsair",
        "Модель": "Corsair iCUE H150i Elite CAPELLIX XT"
      },
      "Охлаждение": {
        "Тип": "Жидкостное",
        "Размер радиатора": "360 мм",
        "Вентиляторы": "3 × 120 мм",
        "Особенности": "RGB"
      }
    }
  },
  {
    "id": "hdd-01",
    "category": "hdd",
    "name": "WD Blue 1 ТБ WD10EZEX",
    "brand": "WD",
    "price": 14499,
    "specs": [
      "1 ТБ",
      "7200 об/мин",
      "SATA III"
    ],
    "image": "images/hdd-01.webp",
    "source": "https://www.dns-shop.ru/search/?q=WD%20Blue%201%20%D0%A2%D0%91%20WD10EZEX",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "WD",
        "Модель": "WD Blue 1 ТБ WD10EZEX"
      },
      "Накопитель": {
        "Объём": "1 ТБ",
        "Форм-фактор": "3.5 дюйма",
        "Интерфейс": "SATA III",
        "Скорость вращения": "7200 об/мин"
      }
    }
  },
  {
    "id": "hdd-02",
    "category": "hdd",
    "name": "Seagate BarraCuda 2 ТБ ST2000DM008",
    "brand": "Seagate",
    "price": 11605,
    "specs": [
      "2 ТБ",
      "7200 об/мин",
      "SATA III"
    ],
    "image": "images/hdd-02.webp",
    "source": "https://www.dns-shop.ru/search/?q=Seagate%20BarraCuda%202%20%D0%A2%D0%91%20ST2000DM008",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Seagate",
        "Модель": "Seagate BarraCuda 2 ТБ ST2000DM008"
      },
      "Накопитель": {
        "Объём": "2 ТБ",
        "Форм-фактор": "3.5 дюйма",
        "Интерфейс": "SATA III",
        "Скорость вращения": "7200 об/мин"
      }
    }
  },
  {
    "id": "hdd-03",
    "category": "hdd",
    "name": "Toshiba P300 1 ТБ HDWD110",
    "brand": "Toshiba",
    "price": 20199,
    "specs": [
      "1 ТБ",
      "7200 об/мин",
      "SATA III"
    ],
    "image": "images/hdd-03.webp",
    "source": "https://www.dns-shop.ru/search/?q=Toshiba%20P300%201%20%D0%A2%D0%91%20HDWD110",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Toshiba",
        "Модель": "Toshiba P300 1 ТБ HDWD110"
      },
      "Накопитель": {
        "Объём": "1 ТБ",
        "Форм-фактор": "3.5 дюйма",
        "Интерфейс": "SATA III",
        "Скорость вращения": "7200 об/мин",
        "Буфер": "64 МБ"
      }
    }
  },
  {
    "id": "hdd-04",
    "category": "hdd",
    "name": "WD Red Plus 4 ТБ WD40EFPX",
    "brand": "WD",
    "price": 23999,
    "specs": [
      "4 ТБ",
      "CMR",
      "SATA III"
    ],
    "image": "images/hdd-04.webp",
    "source": "https://www.dns-shop.ru/search/?q=WD%20Red%20Plus%204%20%D0%A2%D0%91%20WD40EFPX",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "WD",
        "Модель": "WD Red Plus 4 ТБ WD40EFPX"
      },
      "Накопитель": {
        "Объём": "4 ТБ",
        "Форм-фактор": "3.5 дюйма",
        "Интерфейс": "SATA III",
        "Технология записи": "CMR"
      }
    }
  },
  {
    "id": "hdd-05",
    "category": "hdd",
    "name": "Seagate IronWolf 6 ТБ ST6000VN001",
    "brand": "Seagate",
    "price": 33799,
    "specs": [
      "6 ТБ",
      "CMR",
      "SATA III"
    ],
    "image": "images/hdd-05.webp",
    "source": "https://www.dns-shop.ru/search/?q=Seagate%20IronWolf%206%20%D0%A2%D0%91%20ST6000VN001",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "Seagate",
        "Модель": "Seagate IronWolf 6 ТБ ST6000VN001"
      },
      "Накопитель": {
        "Объём": "6 ТБ",
        "Форм-фактор": "3.5 дюйма",
        "Интерфейс": "SATA III",
        "Технология записи": "CMR"
      }
    }
  },
  {
    "id": "hdd-06",
    "category": "hdd",
    "name": "WD Black 8 ТБ WD8002FZWX",
    "brand": "WD",
    "price": 64999,
    "specs": [
      "8 ТБ",
      "7200 об/мин",
      "SATA III"
    ],
    "image": "images/hdd-06.webp",
    "source": "https://www.dns-shop.ru/search/?q=WD%20Black%208%20%D0%A2%D0%91%20WD8002FZWX",
    "available": true,
    "details": {
      "Общие сведения": {
        "Производитель": "WD",
        "Модель": "WD Black 8 ТБ WD8002FZWX"
      },
      "Накопитель": {
        "Объём": "8 ТБ",
        "Форм-фактор": "3.5 дюйма",
        "Интерфейс": "SATA III",
        "Скорость вращения": "7200 об/мин"
      }
    }
  }
];
