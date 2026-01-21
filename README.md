# Todo-приложение на React + TypeScript

## 📋 Техническое задание

### Цель работы

Самостоятельно реализовать Todo-приложение на **React + TypeScript**, применяя базовые возможности TypeScript и уже изученные React-хуки.
Вам предоставлена **готовая верстка** — ваша задача разбить её на компоненты, типизировать данные и реализовать логику приложения.

---

## Общие требования

* Использовать **функциональные компоненты**
* Использовать **TypeScript в строгом режиме**
* Использовать только **React + TypeScript** (без сторонних библиотек)
* Типизировать:
  * состояние компонентов
  * props
  * обработчики событий
* Типы и интерфейсы хранить **в тех же файлах**, где используются

---

## Функциональные требования

### 1. Работа с задачами

Реализовать следующие возможности:

* добавление новой задачи
* удаление задачи
* отметка задачи как выполненной / невыполненной

📌 Каждая задача должна содержать:

* текст
* признак выполнения
* уникальный идентификатор

> Определите подходящую структуру данных для хранения задачи.

---

### 2. Фильтрация задач

Приложение должно поддерживать фильтрацию:

* все задачи
* только активные
* только выполненные

Фильтр должен:

* храниться в состоянии
* влиять на отображаемый список задач

> Используйте union-тип для возможных значений фильтра.

---

### 3. Счётчик задач

Отображать количество **активных (невыполненных)** задач.

> Определите, нужно ли хранить это значение в состоянии или вычислять на основе списка задач.

---

### 4. Сохранение состояния

Список задач должен:

* сохраняться в `localStorage`
* восстанавливаться при перезагрузке страницы

Использовать:

* `useEffect`
* сериализацию / десериализацию данных

[Дока по работе с localStorage](https://doka.guide/js/local-storage/)

> Определите, в какой момент следует сохранять данные.

---

## Архитектурные требования

### Компоненты

Верстка должна быть разбита минимум на:

* корневой компонент приложения
* компонент ввода новой задачи
* компонент списка задач
* компонент отдельной задачи
* компонент фильтров и счётчика

> Определите ответственность каждого компонента и какие данные он получает через props.

---

### Работа с состоянием

* Список задач хранится в компоненте верхнего уровня
* Управление задачами (добавление, удаление, переключение) происходит через функции, передаваемые вниз
* Инпут добавления задачи должен быть **controlled**

---

## Типизация

### Обязательные требования:

* Типизировать:
  * props компонентов
  * состояние (`useState`)
  * параметры функций
  * события (`ChangeEvent`, `FormEvent`, и т.п.)
* Использовать:
  * `interface` или `type` для описания задачи
  * union-типы для фильтра

## 🧩 JSX-верстка (основа)

```tsx
<div className="app">
  <h1 className="title">Todo App</h1>

  <form className="todo-form">
    <input
      className="todo-input"
      placeholder="What needs to be done?"
    />
  </form>

  <ul className="todo-list">
    <li className="todo-item">
      <label>
        <input type="checkbox" />
        <span className="todo-text">Learn TypeScript</span>
      </label>
      <button className="delete-btn">✕</button>
    </li>
  </ul>

  <div className="footer">
    <span className="counter">2 items left</span>

    <div className="filters">
      <button className="filter active">All</button>
      <button className="filter">Active</button>
      <button className="filter">Completed</button>
    </div>
  </div>
</div>
```

---

# 🎨 style.css

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

#root {
  width: 100%;
  max-width: 600px;
}

.app-container {
  background: white;
  border-radius: 15px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  padding: 30px;
}

.app-title {
  text-align: center;
  color: #667eea;
  margin-bottom: 30px;
  font-size: 2.5rem;
}

.todo-form {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.todo-input {
  flex: 1;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.todo-input:focus {
  outline: none;
  border-color: #667eea;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-add {
  background: #667eea;
  color: white;
}

.btn-add:hover {
  background: #5568d3;
  transform: translateY(-2px);
}

.filter-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  justify-content: center;
}

.btn-filter {
  background: #f5f5f5;
  color: #333;
  padding: 8px 16px;
  font-size: 14px;
}

.btn-filter:hover {
  background: #e0e0e0;
}

.btn-filter.active {
  background: #667eea;
  color: white;
}

.todo-list {
  list-style: none;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 10px;
  transition: all 0.3s;
}

.todo-item:hover {
  background: #f0f0f0;
  transform: translateX(5px);
}

.todo-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.todo-text {
  flex: 1;
  font-size: 16px;
  color: #333;
}

.todo-text.completed {
  text-decoration: line-through;
  color: #999;
}

.btn-delete {
  background: #ff6b6b;
  color: white;
  padding: 8px 16px;
  font-size: 14px;
}

.btn-delete:hover {
  background: #ee5a52;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
  font-size: 18px;
}

```

# Ресурсы

- [TypeScript](https://doka.guide/tools/static-types/)

# Как сдавать

- Создайте форк репозитория в вашей организации с названием-этого-репозитория-вашафамилия
- Используя ветку wip сделайте задание
- Зафиксируйте изменения в вашем репозитории
- Когда документ будет готов - создайте пул реквест из ветки wip (вашей) на ветку main (тоже вашу) и укажите меня (ktkv419) как reviewer

Не мержите сами коммит, это сделаю я после проверки задания
