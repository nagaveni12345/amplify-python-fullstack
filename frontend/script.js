async function getData() {

let response = await fetch("YOUR_BACKEND_API_URL")

let data = await response.json()

document.getElementById("result").innerText = data.message

}
