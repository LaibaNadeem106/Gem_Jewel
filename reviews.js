document.addEventListener("DOMContentLoaded", () => {
  const reviewInput = document.getElementById("reviewText");
  const submitBtn = document.getElementById("submitReview");
  const reviewList = document.getElementById("reviewList");

  submitBtn.addEventListener("click", () => {
    const text = reviewInput.value.trim();
    if (text) {
      const newReview = document.createElement("p");
      newReview.textContent = text;
      reviewList.appendChild(newReview);
      reviewInput.value = "";
    }
  });
});
