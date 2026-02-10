function handleClick() {
    // Q2: heading change
    const heading = document.getElementById("myHeading");
    heading.style.color = "tomato";
    heading.textContent = "New Heading";

    // Q3: span aur image show karna
    const output = document.getElementById("q3Output");

    output.innerHTML = `
        <span>This is span text</span><br>
        <img src="https://thumbs.dreamstime.com/z/elon-musk-dogecoin-doge-cryptocurrency-shiba-inu-dog-face-coin-digital-currency-symbol-vector-illustration-portrait-245082356.jpg" alt="Image">
    `;
}

document.getElementById("btn").addEventListener("click", () => {

    const spanEle = document.createElement("span");
    spanEle.textContent = "This is span element";

    const image = document.createElement("img");
    image.setAttribute(
        "src",
        "https://www.krmangalam.edu.in/wp-content/uploads/2024/02/178bs_Best-Colleges-for-Master-in-Commerce-in-Gurgaon-768x431-1.webp"
    );
    image.setAttribute("alt", "K.R Mangalam");

    document.getElementById("content").append(spanEle);
    document.getElementById("content").append(image);

});