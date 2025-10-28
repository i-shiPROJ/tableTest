# tableTest

## для запуска
```sh
npm install
npm run dev
```

применил FBS архитектуру(Feature-Based Structure) 

вся логика фичи находится в features/editable-table, включая моки(данные для показа без апишки на данные) и интерфейс объекта для строки

логика вычисления(показа) находится в компоненте, а в shared/lib/parseRuNumber парсер для чисел