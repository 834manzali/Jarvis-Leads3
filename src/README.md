# Jarvis Leads 3

![GitHub repo size](https://img.shields.io/github/repo-size/834manzali/Jarvis-Leads3)
![GitHub last commit](https://img.shields.io/github/last-commit/834manzali/Jarvis-Leads3)
![GitHub issues](https://img.shields.io/github/issues/834manzali/Jarvis-Leads3)

Современное AI-приложение для генерации лидов с премиальным дизайном в стиле современных AI-сервисов.

## 🚀 Возможности

- **Современный AI-дизайн** с темной темой и оранжевыми градиентами
- **7-этапная форма лидогенерации** для максимально точного таргетинга  
- **Мобильная адаптивность** для всех устройств с safe area поддержкой
- **Интеграция с Telegram** для обработки заявок через `jarvisleads2_bot`
- **Специальные предложения** с таймером на 15 минут (50 лидов + звонки бесплатно)
- **Типографика Nunito** для современного вида
- **Поп-ап предложения** с уникальной акцией стоимостью 25750₽

## 🛠 Технологии

- **React 18** + TypeScript
- **Tailwind CSS v4** (alpha) с кастомными AI-градиентами
- **Motion/React** для плавных анимаций
- **Lucide React** для иконок
- **Radix UI** для UI компонентов
- **Vite** для сборки
- **Vercel** для деплоя

## 📦 Быстрый старт

### Локальная разработка
```bash
git clone https://github.com/834manzali/Jarvis-Leads3.git
cd Jarvis-Leads3
npm install
npm run dev
```

### Продакшн билд
```bash
npm run build
npm run preview
```

### Деплой на Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/834manzali/Jarvis-Leads3)

Или вручную:
1. Форкните этот репозиторий
2. Подключите к [Vercel](https://vercel.com)
3. Vercel автоматически определит настройки из `vercel.json`

## 📱 Мобильная оптимизация

Полная поддержка мобильных устройств:
- ✅ **iPhone safe area** с поддержкой Dynamic Island
- ✅ **Адаптивные сетки** для разных размеров экранов
- ✅ **Оптимизированная навигация** для сенсорных экранов
- ✅ **Быстрая загрузка** с lazy loading компонентов

## 🎨 Дизайн-система

```css
/* Основные цвета */
--primary: #f97316        /* Оранжевый акцент */
--background: #1a1a1a     /* Темный фон */
--card: rgba(30,30,30,0.8) /* Карточки с прозрачностью */

/* Типографика */
font-family: 'Nunito'     /* Основной шрифт */
border-radius: 1.5rem     /* Квадратные элементы */
```

## 📞 Интеграция и поддержка

- **Telegram Bot**: [`@jarvisleads2_bot`](https://t.me/jarvisleads2_bot) для обработки заявок
- **Поддержка**: [`@man_zali`](https://t.me/man_zali) для связи с менеджером
- **Email**: [support@jarvisleads.com](mailto:support@jarvisleads.com)

## 🔄 Форма лидогенерации

7 этапов сбора данных:
1. **Тип бизнеса** и ниша
2. **География** работы
3. **Целевая аудитория**
4. **Бюджет** на рекламу
5. **Текущие** источники лидов
6. **Цели** и метрики
7. **Контактные** данные

## 🎯 Специальные предложения

- **Акция**: 50 лидов + звонки бесплатно
- **Стоимость без акции**: 25,750₽
- **Таймер**: 15 минут на принятие решения
- **Поп-ап**: Появляется через 10 секунд

## 🚀 Производительность

- ⚡ **Время загрузки**: <2 секунды
- 📱 **Mobile-first**: Адаптивный дизайн
- 🔄 **Lazy loading**: Оптимизированная загрузка
- ⚙️ **TypeScript**: Строгая типизация

## 📈 Аналитика и метрики

Отслеживание ключевых показателей:
- Конверсия по этапам формы
- Время заполнения
- Устройства пользователей
- Источники трафика

## 🔧 Конфигурация

Основные настройки в `vercel.json`:
```json
{
  "framework": "vite",
  "buildCommand": "npm run vercel-build",
  "env": {
    "DISABLE_SUPABASE": "true",
    "FRONTEND_ONLY": "true"
  }
}
```

## 📄 Лицензия

MIT License © 2024 Jarvis Leads Team

## 🤝 Вклад в проект

1. Форкните проект
2. Создайте ветку для фичи (`git checkout -b feature/AmazingFeature`)
3. Коммитьте изменения (`git commit -m 'Add some AmazingFeature'`)
4. Пушьте в ветку (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

---

**Разработано с ❤️ командой Jarvis Leads**