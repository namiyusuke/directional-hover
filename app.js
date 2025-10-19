function initDirectionalHover() {
  const map = {
    top: "translateY(-100%)",
    right: "translateX(100%)",
    bottom: "translateY(100%)",
    left: "translateX(-100%)",
  };
  const hoverList = document.querySelectorAll("[data-directional-hover]");

  hoverList.forEach((container) => {
    const hoverItems = container.querySelectorAll("[data-directional-hover-item]");
    const type = container.getAttribute("data-type");
    console.log(type);
    hoverItems.forEach((item, index) => {
      const hoverTile = item.querySelector("[data-directional-hover-tile]");
      item.addEventListener("mouseenter", (e) => {
        const direction = getDirection(e, item, type);
        console.log(direction);
        hoverTile.style.transition = "none";
        hoverTile.style.transform = map[direction];
        hoverTile.style.transition = "";
        hoverTile.style.transform = "translateX(0) translateY(0)";
        // item.setAttribute("data-status", `enter-${direction}`);
      });
      item.addEventListener("mouseleave", (e) => {
        const direction = getDirection(e, item, type);
        console.log(direction);
        hoverTile.style.transform = map[direction];
        hoverTile.style.transition = "";
        // item.setAttribute("data-status", `enter-${direction}`);
      });
      function getDirection(event, element, type) {
        const { left, top, width, height } = element.getBoundingClientRect();
        //要素内でマウスが位置する座標
        const x = event.clientX - left;
        const y = event.clientY - top;
        if (type === "x") {
          return x < width / 2 ? "left" : "right";
        }
        if (type === "y") {
          return y < height / 2 ? "top" : "bottom";
        }
      }
    });
  });
}
initDirectionalHover();
