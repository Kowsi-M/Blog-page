const articles = [
  {
    title: "The Rise of Bill Gates",
    author: "Admin",
    date: "August 1, 2025",
    description: "Learn how Bill Gates transformed the tech world through Microsoft.",
    url: "https://en.wikipedia.org/wiki/Bill_Gates",
  
  },
  {
    title: "Bill Gates and Microsoft",
    author: "Developer Digest",
    date: "July 15, 2025",
    description: "How Gates built Microsoft into a tech empire and revolutionized personal computing with Windows and software development tools.",
    url: "https://www.microsoft.com/en-us/about",
   
  },
  {
    title: "Bill Gates’s Vision for the Future",
    author: "Future Trends Weekly",
    date: "July 10, 2025",
    description: "Bill Gates shares his predictions and ideas on how innovation, clean energy, and AI can shape the next generation.",
    url: "https://www.gatesnotes.com/",
    
  }
];

const articleContainer = document.getElementById("articleContainer");

articles.forEach(article => {
  const articleEl = document.createElement("article");
  articleEl.classList.add("article-tile");

  articleEl.innerHTML = `
    <img src="${article.image}" alt="${article.title}" />
    <h3>${article.title}</h3>
    <p class="meta">📅 ${article.date} &nbsp;|&nbsp; ✍️ ${article.author}</p>
    <p>${article.description}</p>
    <a href="${article.url}" target="_blank">Read More</a>
  `;

  articleContainer.appendChild(articleEl);
});
