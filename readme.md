# Shutov Landing

* [Figma](https://www.figma.com/design/jbcTst2xdagbl37bhmhjYy/%D0%9B%D0%B5%D0%BD%D0%B4%D0%B8%D0%BD%D0%B3-%D0%B0%D0%BD%D0%B4%D1%80%D0%B5%D1%8E--Copy-?m=dev)

* [Handlebars](https://handlebarsjs.com/guide/)
* [Alpine.js](https://alpinejs.dev/)

Сборка фронта. SCSS. Handlebars. Alpine.js. 

## Начало работы

```bash

npm run dev

```

## Сборка

```bash

npm run prod

```

JS-файлы без хешей:

```bash

npm run prod:no-hash

```

## Features

### SVG Sprite

```bash
<svg>
     <use xlink:href="./assets/images/sprite.svg#имя_файла"></use>
</svg>
  ```

### AlpneJS

Body-scroll-lock если true-условие

```bash
x-trap.noscroll="foo"
  ```

Ловим Escape

```bash
@keyup.escape.window="foo"
  ```

  Клик на всем документе

```bash
@click.document="foo"
  ```
