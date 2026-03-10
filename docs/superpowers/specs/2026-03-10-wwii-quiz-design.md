# WWII Chronicles: Битва Умов — Design Spec

## Overview

Одностраничное приложение-квиз по истории Второй мировой войны. React + Vite + TypeScript. Тема "Military Archive" с размытым видео-фоном.

## Tech Stack

- **React 18** — функциональные компоненты, useState/useEffect
- **Vite** — сборка и dev-сервер
- **TypeScript** — типизация
- **Tailwind CSS** — стилизация
- **Framer Motion** — анимации переходов между экранами и вопросами
- **Lucide-React** — иконки (Star, ChevronRight, RotateCcw, Trophy, etc.)

## Architecture

Multi-file Vite проект:

```
wwii-quiz/
  index.html
  package.json
  vite.config.ts
  tailwind.config.js
  postcss.config.js
  tsconfig.json
  public/
    video/battle-bg.mp4       # зацикленное видео-фон (10-15 сек)
    images/battle-bg.jpg      # fallback для мобильных
  src/
    main.tsx                  # точка входа
    index.css                 # Tailwind directives + кастомные стили
    App.tsx                   # управление состоянием экранов
    data/questions.ts         # пул вопросов (15-20 шт)
    components/
      StartScreen.tsx         # стартовый экран
      QuizScreen.tsx          # экран вопроса с прогресс-баром
      ResultScreen.tsx        # экран результатов со званием
      ProgressBar.tsx         # компонент прогресс-бара
      AnswerButton.tsx        # кнопка варианта ответа
      IntelBox.tsx            # блок "Историческая справка"
      BackgroundVideo.tsx     # компонент видео-фона
```

## Screens

### 1. StartScreen

- Эмблема (звезда в круге, оливковый градиент)
- Заголовок "WWII Chronicles" + подзаголовок "Битва Умов"
- Описание: "Проверь свои знания о ключевых событиях Второй мировой войны. 10 вопросов, одна попытка на каждый."
- Кнопка "Начать операцию"
- Framer Motion: fade-in при загрузке

### 2. QuizScreen

- **ProgressBar** сверху: визуальная полоса (currentQuestion / totalQuestions)
- **Заголовок**: "Вопрос N / 10" слева, "Счёт: X" справа
- **Текст вопроса**
- **4 кнопки AnswerButton**:
  - До ответа: нейтральный стиль, hover-эффект
  - После ответа: все кнопки disabled, правильный = зелёный, выбранный неправильный = красный
- **IntelBox** (появляется после ответа): "Историческая справка" + 2-3 предложения факта
- Кнопка "Далее" для перехода к следующему вопросу
- Framer Motion: slide/fade при смене вопросов

### 3. ResultScreen

- Бейдж звания (золотой круг с иконкой)
- Звание текстом (зависит от баллов)
- Счёт: "X / 10 правильных"
- Описание звания
- Кнопка "Пройти снова" — сбрасывает состояние
- Framer Motion: scale-in анимация бейджа

## Rank System

| Баллы | Звание | Описание |
|-------|--------|----------|
| 0-3 | Рядовой | Нужно подтянуть матчасть! |
| 4-6 | Сержант | Неплохие знания! |
| 7-9 | Капитан | Отличный тактик! |
| 10 | Маршал Победы | Исторический гений! |

## Visual Design

### Palette

- Основной фон: `#1a1a1a`
- Оливковый/хаки: `#4b5320`
- Приглушённое золото: `#c8b888`
- Текст: `#e0d8c8`
- Вторичный текст: `#8a8060`

### Background

- `<video>` тег с зацикленным видео (autoplay, muted, loop)
- CSS: `filter: blur(8px) brightness(0.3) sepia(0.4)`
- Поверх: полупрозрачный градиентный оверлей
- Карточки: `backdrop-filter: blur()` для стеклянного эффекта
- Мобильные: `<img>` fallback вместо видео (экономия трафика)

### Animations (Framer Motion)

- Переход между экранами: fade + slide (duration: 0.4s)
- Появление вариантов ответа: stagger (задержка между элементами)
- IntelBox: expand/fade-in после ответа
- Бейдж результата: scale-in с пружинной анимацией

## Data Model

```typescript
interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // индекс правильного ответа
  intel: string; // историческая справка
}
```

## Game Flow

1. StartScreen → клик "Начать операцию"
2. Из пула 15-20 вопросов случайно выбираются 10, перемешиваются
3. QuizScreen показывает вопросы по одному
4. Игрок выбирает ответ → блокировка → подсветка → факт → кнопка "Далее"
5. После 10 вопросов → ResultScreen со званием
6. "Пройти снова" → новый случайный набор из пула

## App State (App.tsx)

```typescript
type GamePhase = 'start' | 'quiz' | 'result';

// useState:
// - phase: GamePhase
// - questions: Question[] (10 выбранных)
// - currentIndex: number
// - score: number
// - selectedAnswer: number | null
// - showIntel: boolean
```

## Content

15-20 вопросов, охватывающих:
- Ключевые битвы (Сталинград, Мидуэй, Нормандия, Курск, Эль-Аламейн)
- Военная техника (Т-34, Тигр, Спитфайр, B-29)
- Личности (Жуков, Эйзенхауэр, Роммель, Монтгомери)
- Кодовые названия операций (Барбаросса, Оверлорд, Цитадель)
- Даты ключевых событий

Язык интерфейса: полностью русский.

## Responsive

- Десктоп: центрированная карточка ~640px шириной
- Мобильные: полная ширина с padding, адаптивные кнопки
- Видео-фон → статичное изображение на экранах < 768px
