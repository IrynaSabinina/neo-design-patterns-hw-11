# neo-design-patterns-hw-11

Опис проєкту
Цей проєкт демонструє застосування патернів Chain of Responsibility та Mediator для обробки структурованих даних у форматі JSON.

Система:

Зчитує записи з records.json.

Пропускає їх через відповідний ланцюг обробки (access_log, transaction, system_error).

Використовує Mediator для централізованого збереження результатів.

Фіксує успішно оброблені та помилкові записи у різні файли.

## Структура проєкту

src/
├── data/
│ └── records.json # Вхідні записи
├── src/
│ ├── chain/
│ │ ├── AbstractHandler.ts
│ │ ├── handlers/
│ │ │ ├── TimestampParser.ts
│ │ │ ├── UserIdValidator.ts
│ │ │ ├── IpValidator.ts
│ │ │ ├── AmountParser.ts
│ │ │ ├── CurrencyNormalizer.ts
│ │ │ ├── LevelValidator.ts
│ │ │ └── MessageTrimmer.ts
│ │ └── chains/
│ │ ├── AccessLogChain.ts
│ │ ├── TransactionChain.ts
│ │ └── SystemErrorChain.ts
│ ├── mediator/
│ │ ├── ProcessingMediator.ts
│ │ └── writers/
│ │ ├── AccessLogWriter.ts
│ │ ├── TransactionWriter.ts
│ │ ├── ErrorLogWriter.ts
│ │ └── RejectedWriter.ts
│ ├── models/
│ │ └── DataRecord.ts
│ └── main.ts # Точка входу
├── output/ # Вихідні файли (створюється автоматично)
└── package.json

## Вхідні дані

Файл data/records.json містить масив об’єктів:

```
[
  {
    "type": "access_log",
    "timestamp": "2025-05-01T12:00:00Z",
    "userId": "user-123",
    "ip": "192.168.0.1"
  },
  {
    "type": "transaction",
    "amount": "1400.50",
    "currency": "usd",
    "timestamp": "2025-05-01T12:10:00Z"
  },
  {
    "type": "system_error",
    "timestamp": "2025-05-01T12:15:00Z",
    "level": "warning",
    "message": "Disk usage exceeded 90%"
  }
]
```

## Вихідні файли

- output/access_logs.json - Валідні записи access_log
- output/transactions.csv - Валідні записи transaction
- output/errors.jsonl - Валідні записи system_error
- output/rejected.jsonl - Записи, що не пройшли валідацію

## Запуск

1. Встановіть залежності:

```
npm install
```

2. Запустіть проєкт:

```
npx ts-node src/main.ts
```

Патерни
Chain of Responsibility
Ланцюг обробників для кожного типу запису:

access_log: TimestampParser → UserIdValidator → IpValidator

transaction: TimestampParser → AmountParser → CurrencyNormalizer

system_error: TimestampParser → LevelValidator → MessageTrimmer

Mediator
Централізовано зберігає результати у відповідні файли та веде облік помилок.

## Додатково

Папка output/ створюється автоматично, якщо її немає.

Всі writers (AccessLogWriter, TransactionWriter, ErrorLogWriter, RejectedWriter) використовують fs.mkdir для створення директорії.

У разі помилки валідації запису, він потрапляє у rejected.jsonl з описом помилки.
