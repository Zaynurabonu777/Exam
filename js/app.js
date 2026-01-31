const elTemplateCard = document.getElementById("templateCard");
const elAddButton = document.getElementById("add");
const elContainer = document.getElementById("container");
const elForm = document.getElementById("form");
const elEditModal = document.getElementById("editModal");
const elToastSuccess = document.getElementById("toast-success");
const elToastDelete = document.getElementById("toast-danger");
const elToastWarning = document.getElementById("toast-warning");


//Loader
const elLoader = document.getElementById("loader");

function loader(isShow) {
  if (isShow) {
    elLoader.classList.remove("none");
  } else {
    elLoader.classList.add("none");
  }
}

loader(true);

fetch("https://json-api.uz/api/project/game-over/animals")
  .then(res => res.json())
  .then(res => {
    state = res.data;
    ui(state);
  })
  .catch(err => {
    console.error(err);
    
  })
  .finally(() => {
    loader(false);
  });



let editedElementId = null;

let state = null;

function ui(data) {
  elContainer.innerHTML = null;
  data.forEach((element) => {
    const clone = document.getElementById("cardTemp").cloneNode(true).content;

    clone.querySelector(".js-title").innerText = element.name
      ? element.name
      : "No name";
    clone.querySelector(".js-edit").id = element.id;
    clone.querySelector(".js-delete").id = element.id;

    elContainer.appendChild(clone);
  });
}

function stateChanger(value) {
  state = value;
  ui(state);
}

function isLogged() {
  if (localStorage.getItem("token")) {
    return true;
  } else {
    return false;
  }
}

// Get all
fetch("https://json-api.uz/api/project/game-over/animals")
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    stateChanger(res.data);
  })
  .finally();

function ui(data) {
  const elContainer = document.getElementById("container");
  elContainer.innerHTML = null;
  data.forEach((element) => {
    const clone = document.getElementById("cardTemp").cloneNode(true).content;

    clone.querySelector(".js-title").innerText = element.name
      ? element.name
      : "No name";
    clone.querySelector(".js-edit").id = element.id;
    clone.querySelector(".js-delete").id = element.id;

    elContainer.appendChild(clone);
  });
}

function stateChanger(value) {
  state = value;
  ui(state);
}

// Delete
function deleteAnimal(id) {
  fetch("https://json-api.uz/api/project/game-over/animals/" + id, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
  })
    .then((res) => {
      return res.text();
    })
    .then((res) => {
      const result = state.filter((el) => el.id != id);
      stateChanger(result);
      alert(res);
    });

}

// Edit
function edit(data) {
  fetch("https://json-api.uz/api/project/game-over/animals/" + data.id, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
    body: JSON.stringify(data),
  })
    .then((res) => {
      return res.json();
    })
    .then((res) => {
      const result = state.map((el) => {
        if (el.id == data.id) {
          return res;
        } else {
          return el;
        }
      });

      elEditModal.close();
      stateChanger(result);
    });
}

elContainer.addEventListener("click", (evt) => {
  if (evt.target.classList.contains("js-delete")) {
    if (isLogged()) {
      deleteAnimal(evt.target.id);
    } else {
      location.href = "log-in.html";
    }
  }
  if (evt.target.classList.contains("js-edit")) {
    if (isLogged()) {
      const foundElement = state.find((el) => el.id == evt.target.id);

      elForm.name.value = foundElement.name;
      elForm.category.value = foundElement.category;
      elForm.speed.value = foundElement.speed;
      elForm.soundText.value = foundElement.soundText;
      elForm.year.value = foundElement.year;
      elForm.weight.value = foundElement.weight;
      elForm.color.value = foundElement.color;
      elForm.habitat.value = foundElement.habitat;
      elForm.isWild.value = foundElement.isWild;

      editedElementId = evt.target.id;

      elEditModal.showModal();
    } else {
        location.href = "log-in.html";
    }
  }
});


elAddButton.addEventListener("click", (evt) => {
  if (isLogged() == false) {
    evt.preventDefault();
    location.href = "log-in.html";
  }
});


elForm.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const formData = new FormData(elForm);
  const result = {};

  formData.forEach((value,key) => {
    result[key] = value;
  });
  result.id = editedElementId;

  edit(result);
});



//soon...
document.addEventListener("click", (e) => {
  if (e.target.closest(".js-title")) { 
    const card = e.target.closest("li");
    const animalId = card.dataset.id;
    window.location.href = `soon.html?id=${animalId}`;
  }
});







// themeChanger
var themeToggleDarkIcon = document.getElementById("theme-toggle-dark-icon");
var themeToggleLightIcon = document.getElementById("theme-toggle-light-icon");

// Change the icons inside the button based on previous settings
if (
  localStorage.getItem("color-theme") === "dark" ||
  (!("color-theme" in localStorage) &&
    window.matchMedia("(prefers-color-scheme: dark)").matches)
) {
  themeToggleLightIcon.classList.remove("hidden");
} else {
  themeToggleDarkIcon.classList.remove("hidden");
}

var themeToggleBtn = document.getElementById("theme-toggle");

themeToggleBtn.addEventListener("click", function () {
  // toggle icons inside button
  themeToggleDarkIcon.classList.toggle("hidden");
  themeToggleLightIcon.classList.toggle("hidden");

  // if set via local storage previously
  if (localStorage.getItem("color-theme")) {
    if (localStorage.getItem("color-theme") === "light") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("color-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("color-theme", "light");
    }

    // if NOT set via local storage previously
  } else {
    if (document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("color-theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("color-theme", "dark");
    }
  }
});
