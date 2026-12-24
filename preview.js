const previews = document.querySelectorAll(".screenshot")
const viewer = document.querySelector("#screen-viewer")
const title = viewer.querySelector("#screen-title")
const imageArea = viewer.querySelector(".viewer-image")
const zoom = viewer.querySelector(".zoom")
let focusRight = false

function openPreview(event) {
  if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return
  event.preventDefault()

  const preview = event.currentTarget
  const project = preview.closest(".feature")
  const image = preview.querySelector("img").cloneNode()
  image.loading = "eager"
  title.textContent = project.querySelector("h3").textContent.trim()
  focusRight = project.classList.contains("homefix")
  imageArea.replaceChildren(image)
  imageArea.classList.remove("actual")
  zoom.textContent = "Actual size"
  viewer.showModal()
}

for (const preview of previews) {
  preview.addEventListener("click", openPreview)
}

zoom.addEventListener("click", () => {
  const expanded = imageArea.classList.toggle("actual")
  zoom.textContent = expanded ? "Fit image" : "Actual size"
  if (focusRight) {
    imageArea.scrollLeft = imageArea.scrollWidth
    imageArea.scrollTop = imageArea.scrollHeight
  } else {
    imageArea.scrollLeft = (imageArea.scrollWidth - imageArea.clientWidth) / 2
    imageArea.scrollTop = (imageArea.scrollHeight - imageArea.clientHeight) / 2
  }
})

viewer.querySelector(".close").addEventListener("click", () => viewer.close())
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close()
})
