(() => {
  const params = new URLSearchParams(location.search);
  const query = (params.get("q") || "").trim().toLocaleLowerCase();
  const list = document.getElementById("blog-posts");
  if (!list) return;
  const rows = [...list.querySelectorAll(".post-row")];
  const category = document.getElementById("category-filter");
  const date = document.getElementById("date-filter");
  const label = document.getElementById("results-label");
  const clear = document.getElementById("clear-filters");
  if (category) category.value = params.get("category") || "";
  if (date) date.value = params.get("date") || "";
  const update = () => {
    let count = 0;
    rows.forEach(row => {
      const matches = (!category?.value || row.dataset.category === category.value) && (!date?.value || row.dataset.date === date.value) && (!query || (row.dataset.search || "").toLocaleLowerCase().includes(query));
      row.hidden = !matches;
      if (matches) count++;
    });
    if (label) label.textContent = query ? `「${params.get("q") || ""}」的搜尋結果：${count} 篇` : `共 ${count} 篇文章`;
  };
  category?.addEventListener("change", update);
  date?.addEventListener("change", update);
  clear?.addEventListener("click", () => { location.href = "blog.html"; });
  update();
})();
