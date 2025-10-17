import './style.css'

// Вот эту часть, если нет желания реализовывать, можно убрать
import { elementMethods } from './baseline.js';

// Этот код не меняем
import { renderWordList, renderAddForm } from './renderers.js';
import { WordList } from './wordlist.js';

// Эту часть можно делать через обычные querySelector-ы
const { first } = elementMethods();
const root = first("#root");

root.innerHTML =`
  <div id="app">
    <div class="words"></div>
    <div class="add-form"></div>
  </div>
`;

const app = root.first("#app");

// Код, начиная с этого места НЕ меняем
const wl = new WordList();

const onChangeWordList = () => {
  root.first('#app .words').innerHTML = renderWordList(wl);
  const wlEl = first(".word-list");
  wlEl.on('click', (e) => {
    const target = e.target;
    if (target.classList.contains('remove')) {
      const row = target.closest('tr');
      const word = row.querySelector('.word');
      if (word) {
        wl.removeWord(word.innerText);
      }
    }
  });
}

wl.onChange = onChangeWordList;

wl.addWord("повар", "такая профессия");
wl.addWord("чай", "вкусный, делает меня человеком");
wl.addWord("яблоки", "с ананасами");
wl.addWord("сосисочки", "я — Никита Литвинков!");

root.first('#app .add-form').innerHTML = renderAddForm();
const formEl = first('.add-form');
formEl.on('click', (e) => {
  const target = e.target;
  if (target.type === 'button') {
    const form = target.closest('form');
    const wordEl = form.querySelector('input[name="word"]');
    const descEl = form.querySelector('input[name="description"]');
    const word = wordEl.value;
    const description = descEl.value;
    wl.addWord(word, description);
    wordEl.value = descEl.value = "";
  }
});
