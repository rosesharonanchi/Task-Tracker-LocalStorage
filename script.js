const addItems = document.querySelector(".add-items");
const itemsList = document.querySelector(".plates");
const items = JSON.parse(localStorage.getItem("items")) || [];

const addTask = (e) => {
  e.preventDefault();
  let form = e.target;
  let text = form.querySelector("[name=item]").value;

  let item = { text, done: false };
   
  form.reset();
  items.push(item);
  console.log(items);
 
  localStorage.setItem("items", JSON.stringify(items))
  populateList();
};
addItems.addEventListener("submit", addTask);
console.log("yoo");

const toggleDone = (e) =>{
 if (!e.target.matches("input")) return; // skip this unless it's an input
 const el = e.target;
 const index = el.dataset.index;
 items[index].done = !items[index].done;
 localStorage.setItem("items", JSON.stringify(items));
 populateList();
}
itemsList.addEventListener('click', toggleDone)
function populateList() {
  itemsList.innerHTML = items.map((ele, i) => {
    return `
    <li>
          <input type="checkbox" data-index=${i} id="item${i}" ${ele.done ? "checked" : ""} />
          <label for="item${i}">${ele.text}</label>
        </li>
    `;
  }).join('');
}
 populateList();