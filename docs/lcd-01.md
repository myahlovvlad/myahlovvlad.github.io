# LCD-bitmap IDE · протокол демонстрации

28 декабря 2026 · [код 1ebb0a322194c1bd742213be700730f796cca388](https://github.com/myahlovvlad/LCD-bitmap-IDE/tree/1ebb0a322194c1bd742213be700730f796cca388) · package.json 0.1.21. Основа сайта 49ff24243d3e9202b117593c7fc850bf27ffe1bc.

## Две ветви одного проекта

```mermaid
flowchart LR
  D[Universal LCD Demo] --> P[Модель проекта]
  L[Редактор LCD] -->|RUN 01| P
  F[Редактор FSM] -->|маршрут ERR| P
  P --> S[Экраны и шрифт]
  S --> B[Растр выделенного элемента]
  B -->|vertical LSB| C[run.h]
  P --> M[Состояния и переходы]
  K[Виртуальная кнопка] -->|событие| R[Runtime]
  M --> R
  S --> R
  R --> V[Текущий экран]
  R --> J[Журнал переходов]
  A[Клиент MCP] -.-> T[Сервер инструментов]
  T -.-> U[Диспетчер команд]
  U -.-> P
```

Пунктир обозначает отдельный путь автоматизации, изученный по коду. В записи Codex управлял интерфейсом через Playwright. MCP-клиент не подключался. Экспорт выделенного элемента не включает граф переходов.

## Реестр доказательств

Пути в таблице относятся к зафиксированной ревизии продукта. Время указано по [MP4](../assets/projects/lcd-bitmap-ide/run.mp4).

| Проверка | Ожидание | Наблюдение и источник |
|---|---|---|
| Исходное состояние | ERR недоступна в main-menu | 00:08, проверено disabled, src/entities/project/demo.ts |
| Изменение экрана | RUN 01 под меню | 00:23, src/renderer/components/LCDCanvasEditor.tsx |
| Изменение графа | 5 состояний, пятый маршрут из меню | 00:39, src/features/fsm/FsmWorkspace.tsx |
| ERR | Error | 00:48, transition-main-menu-error, main-menu → error |
| ESC | Main Menu Demo | 00:55, tr-error-main, error → main-menu |
| START | Measurement | 01:01, tr-main-measure, main-menu → measure |
| Экспорт | 33 × ceil(7/8) байт | 01:16, [run.h](../assets/projects/lcd-bitmap-ide/run.h), 33 литерала, src/renderer/utils/elementExport.ts |
| Модульные проверки | Нет падений | Vitest 129 файлов, 865 пройдено. tests/utils/elementExport.test.ts — 2, fsmBehavior.test.ts — 8, runtimeOrchestration.test.ts — 29, fsmScenarioRunner.test.ts — 14 |
| API для агентов | Найти обработчики и тесты | src/main/mcp/mcpServer.ts, tools/list и tools/call. tests/utils/mcpToolDefinitions.test.ts — 1, automationDispatcher.test.ts — 15. Проверка определений и команд не подтверждает подключение внешнего агента |

## Повторение

Windows, Node 26.13.1, npm 11.20.0. В чистом дереве продукта выполнить в PowerShell:

```powershell
$env:ELECTRON_SKIP_BINARY_DOWNLOAD='1'
npm.cmd ci --prefer-offline --no-audit --no-fund
node node_modules/vitest/vitest.mjs run --maxWorkers=3
npm.cmd run dev -- --port 5199
```

1. В чистом профиле Chromium 151.0.7922.34, 1600 × 900, открыть localhost на указанном порту, выбрать Open demo. Delivery → Runtime, проверить ERR.
2. Interface → LCD, Add text, поставить текст в точке (7, 47) экрана main-menu. Text EN = RUN 01. Оставить исходный шрифт.
3. Logic → FSM, Edit graph. В свойствах главного меню выбрать Target state = Error, Event = ERR, One-way, Add route.
4. Delivery → Runtime. После каждого нажатия ERR, ESC, START сверить название состояния и запись журнала с таблицей.
5. Interface → LCD, выделить метку, C header, Download selected elements. Сравнить размер и данные. Имя объекта зависит от времени создания.

Проверен браузерный renderer. Весь комплект Playwright, Electron, связь с аппаратурой, компиляция для контроллера и метрологические характеристики не проверялись. Результат относится к описанному прогону. Это не протокол квалификации.
