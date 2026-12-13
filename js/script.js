{
  let tasks = [];
  let hideDoneTasks = false;

  const addNewTask = (newTaskElement) => {
    tasks = [
      ...tasks,
      { content: newTaskElement },
    ];
    render();
  };

  const removeTask = (index) => {
    tasks = tasks.filter((_, taskIndex) => taskIndex !== index);
    render();
  };

  const toggleTaskDone = (taskIndex) => {
    tasks = tasks.map((task, index) =>
      index === taskIndex ? { ...task, done: !task.done } : task
    );
    render();
  };

  const toggleHideDoneTasks = () => {
    hideDoneTasks = !hideDoneTasks;
    render();
  };

  const completionAllTasks = () => {
    tasks = tasks.map((task) => ({
      ...task,
      done: true,
    }));
    render();
  };


  const bindEvents = () => {
    const removeButtons = document.querySelectorAll(".js-remove");

    removeButtons.forEach((removeButton, index) => {
      removeButton.addEventListener("click", () => {
        removeTask(index);
      });
    });

    const toogleDoneButtons = document.querySelectorAll(".js-done");

    toogleDoneButtons.forEach((toogleDoneButton, index) => {
      toogleDoneButton.addEventListener("click", () => {
        toggleTaskDone(index);
      });
    });
  };




  const renderTasks = () => {
    let tasksListHTMLContent = "";

    for (const task of tasks) {
      tasksListHTMLContent += `
      <li class="task ${task.done && hideDoneTasks ? "tasks__item--hidden" : ""}" >
      <button class="done js-done">${task.done ? "✓" : ""}</button>
      <span class="taskText"  ${task.done ? "style=\"text-decoration: line-through\"" : ""}>${task.content}</span>
      <button class="remove js-remove">🗑️</button>
      </li>
      `;
    }

    document.querySelector(".js-tasksList").innerHTML = tasksListHTMLContent;
  };

  const renderButtons = () => {
    let tasksButtonsHTMLContent = "";
    tasksButtonsHTMLContent += `
    <h3 class=" section__header">Lista zadań</h3>
    <button class="section__button js-section__button--hideOrShowTasks" 
    ${tasks.length === 0 ? "style=\"display:none\"" : ""}>
    ${hideDoneTasks ? "Pokaż" : "Ukryj"} ukończone</button>
    <button class="section__button section__button--completeAllTasks js-section__button--completeAllTasks" 
    ${tasks.length === 0 ? "style=\"display:none\"" : ""}
    ${tasks.every(({done}) => done) ? " disabled" : ""}>Ukończ wszystkie</button>
    `;


    document.querySelector(".section__div").innerHTML = tasksButtonsHTMLContent;
  };

  const bindButtonsEvents = () => {

    const hideOrShowButtons = document.querySelectorAll(".js-section__button--hideOrShowTasks");

    hideOrShowButtons.forEach((button) => {
      button.addEventListener("click", toggleHideDoneTasks);
    });

    const completeAllTasks = document.querySelectorAll(".js-section__button--completeAllTasks");

    completeAllTasks.forEach((button) => {
      button.addEventListener("click", completionAllTasks);
    });
``

  };

  const render = () => {

    renderTasks();
    renderButtons();
    bindEvents();
    bindButtonsEvents();
  };

  const cleanInputValue = (newTaskElement) => {
    newTaskElement.value = '';
  };

  const onFormSubmit = (event) => {
    event.preventDefault();

    const newTaskElement = document.querySelector(".js-newTask");
    const newTaskContent = newTaskElement.value.trim();

    if (newTaskElement === "") {
      return;
    }

    addNewTask(newTaskContent);

    cleanInputValue(newTaskElement);
    newTaskElement.focus();
  }

  const init = () => {
    render();

    const form = document.querySelector(".js-form");

    form.addEventListener("submit", onFormSubmit);
  };

  init();

}