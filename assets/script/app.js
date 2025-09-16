window.addEventListener("DOMContentLoaded", () => {


  const allFilterBtns = document.querySelectorAll(`[data-filter]`)

  // Return The note based on filtration
  const getCards = async (type) => {
    const objString = await fetch("../../data.json")
    const allData = await objString.json();
    let data;
    if (type == "all") {
      data = allData;
    } else if (type == "active") {
      data = allData.filter((ele) => ele.isActive == true)
    } else {
      data = allData.filter((ele) => ele.isActive == false)
    }
    renderCards(data)
  }

  getCards("all")

  const removeAllActive = () => {
    allFilterBtns.forEach((ele) => {
      ele.classList.remove("active")
    })
  }

  allFilterBtns.forEach((ele, idx) => {
    if (idx == 0) {
      ele.classList.toggle("active")
      getCards("all")
    }
    ele.addEventListener("click", function () {
      removeAllActive()
      this.classList.toggle("active")
      getCards(this.dataset.filter)
    })
  })

  const renderCards = function (cards) {
    let card;
    let cardList = document.querySelector("[data-card-list]");
    cardList.innerHTML = ``
    cards.forEach(element => {
      card = `
        <div class="card">
          <div class="header">
            <img src="${element.logo}" alt="${element.name}" />
            <div>
              <h3 class="title">${element.name}</h3>
              <p class="text">
                ${element.description}
              </p>
            </div>
          </div>
          <div class="footer">
            <button data-remove>
              Remove
              <div class="state-layer"></div>
            </button>
            <label class="switch">
              <input type="checkbox" ${element.isActive ? "checked" : ""} />
              <span class="slider"></span>
            </label>
          </div>
        </div> `
      cardList.innerHTML += card;
    });

  }

})