var users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "/images/img1.png"
    },
    {
        "name": "Jane Doe",
        "gender": "Female",
        "image": "/images/img2.png"
    }
];
var id = 0;
function toggle() {
    id = (id + 1) % 2;
    var temp = users[id];
    console.log(temp);
    document.getElementById("john-image").src = temp.image;
    document.getElementById("john-name").innerText = temp.name;
    document.getElementById("john-gender").innerText = temp.gender;
}
