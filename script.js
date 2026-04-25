const content = {
    tab1: {
        text: "Description for the first project goes here. Short and professional.",
        img: "project1.png"
    },
    tab2: {
        text: "Description for the second project. Clean and concise.",
        img: "project2.png"
    }
};

function changeTab(id) {
    const item = content[id];
    document.getElementById('view-text').innerText = item.text;
    document.getElementById('view-img').src = item.img;
}