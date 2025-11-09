import games from "./games.json"
import  template  from "./templates-games.hbs"

const listRef = document.querySelector(".list")
listRef.innerHTML = template({games})