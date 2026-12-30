const favouriteButtonEl = document.querySelector('#favourite-button')
const favouriteCountEl = document.querySelector('#favourite-count')
let favouriteCount = 0

favouriteButtonEl.addEventListener('click', () => {
    favouriteCount += 1
    favouriteCountEl.textContent = favouriteCount
})
