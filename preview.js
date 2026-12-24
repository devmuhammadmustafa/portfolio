const preview = document.querySelector(".screenshot")
const viewer = document.querySelector("#screen-viewer")
const imageArea = viewer.querySelector(".viewer-image")
const zoom = viewer.querySelector(".zoom")

preview.addEventListener("click", (event) => {
  if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return
  event.preventDefault()
  imageArea.classList.remove("actual")
  zoom.textContent = "Actual size"
  viewer.showModal()
})

zoom.addEventListener("click", () => {
  const expanded = imageArea.classList.toggle("actual")
  zoom.textContent = expanded ? "Fit image" : "Actual size"
  imageArea.scrollLeft = (imageArea.scrollWidth - imageArea.clientWidth) / 2
  imageArea.scrollTop = (imageArea.scrollHeight - imageArea.clientHeight) / 2
})

viewer.querySelector(".close").addEventListener("click", () => viewer.close())
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close()
})
