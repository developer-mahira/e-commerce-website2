var MenuItems = document.getElementById("menuItems");

MenuItems.style.maxHeight = "0px";

function menutoggle() {
  if (MenuItems.style.maxHeight === "0px") {
    MenuItems.style.maxHeight = "300px"; // show
  } else {
    MenuItems.style.maxHeight = "0px"; // hide
  }
}
