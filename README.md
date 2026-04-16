# Mecenate

Тестовое Expo-приложение с экраном ленты публикаций для Mecenate.

## Стек

- React Native + Expo
- TypeScript
- Expo Router
- React Query для загрузки и кеширования ленты
- MobX для локального состояния карточек
- Fetch API для HTTP-запросов

## Быстрый старт

```bash
npm install
cp .env.example .env
npm run start
```

После запуска откройте проект в Expo Go через QR-код из терминала.

## Переменные окружения

Создайте `.env` на основе `.env.example`:

```bash
EXPO_PUBLIC_API_BASE_URL=https://k8s.mectest.ru/test-app
EXPO_PUBLIC_BEARER_TOKEN=replace-with-issued-token
```

`EXPO_PUBLIC_API_BASE_URL` - базовый URL API.  
`EXPO_PUBLIC_BEARER_TOKEN` - bearer-токен для запросов к API.

Файл `.env` не должен попадать в репозиторий.

## Команды

```bash
npm run start
npm run android
npm run ios
npm run web
```

## Структура проекта

```text
src/
  app/              Expo Router routes and global providers
  screens/feed/     Feed screen, feed API request, query hook, screen states
  entities/post/    Post entity: card UI, MobX store, post domain types
  shared/           Shared API helpers, query client, theme, icons
  types/            Global TypeScript declarations
```

Основные слои:

- `app` содержит только роутинг и глобальные провайдеры.
- `screens/feed` собирает экран ленты и хранит логику загрузки публикаций.
- `entities/post` содержит все, что относится к сущности публикации.
- `shared` содержит переиспользуемые части, не привязанные к конкретному экрану.
- `types` содержит глобальные `.d.ts` декларации, например импорт SVG.

## Реализовано

- Лента публикаций с аватаром автора, именем, превью текста, обложкой, лайками и комментариями
- Курсорная пагинация при скролле вниз
- Pull-to-refresh
- Заглушка для закрытого поста
- Сообщение об ошибке API с кнопкой повторной загрузки
